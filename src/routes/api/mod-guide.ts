import { createFileRoute } from "@tanstack/react-router";
import { aiGuideSchema, buildCarPrompt, carQuerySchema } from "@/lib/ai-mod-guide";
import { z } from "zod";

export const Route = createFileRoute("/api/mod-guide")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        // Public car recommendations contain no private data. Only accept first-party browser requests.
        const origin = request.headers.get("origin");
        if (!origin || origin !== new URL(request.url).origin) {
          return Response.json({ error: "Please search from the car finder." }, { status: 403 });
        }
        const input = carQuerySchema.safeParse(await request.json().catch(() => null));
        if (!input.success) {
          return Response.json({ error: "Enter a car name between 2 and 120 characters." }, { status: 400 });
        }
        const encoder = new TextEncoder();
        let connected = true;
        const body = new ReadableStream<Uint8Array>({
          async start(controller) {
            const send = (value: unknown) => {
              if (connected) controller.enqueue(encoder.encode(`${JSON.stringify(value)}\n`));
            };
            send({ status: "Identifying engine, chassis and compatible upgrades…" });
            const { streamResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
            try {
              const stream = await streamResponse({
                model: "openai/gpt-6.1-terra",
                input: buildCarPrompt(input.data.car),
                reasoning: { effort: "low" },
                text: { format: { type: "json_schema", name: "car_mod_guide", strict: true, schema: z.toJSONSchema(aiGuideSchema) } },
              });
              let text = "";
              let completed = false;
              let refused = false;
              for await (const event of stream) {
                if (event.type === "response.output_text.delta") {
                  text += event.delta;
                  send({ status: "Preparing car-specific upgrades and INR estimates…" });
                }
                if (event.type === "response.refusal.delta") refused = true;
                if (event.type === "response.completed") completed = true;
              }
              if (refused) {
                send({ error: "AI could not provide recommendations for that request. Try a specific car name." });
              } else if (!completed) {
                send({ error: "AI did not finish the recommendations. Your car name has been kept." });
              } else {
                send({ guide: aiGuideSchema.parse(JSON.parse(text)) });
              }
            } catch (error) {
              if (error instanceof GatewayError) {
                console.error("Car recommendation AI error", { code: error.code, httpStatus: error.httpStatus, outcome: error.outcome, recovery: error.recovery, remote: error.remote, ids: error.ids });
                send({ error: error.code === "payment_required"
                  ? "AI credits are exhausted. The app owner needs to add credits before searching again."
                  : error.code === "rate_limited"
                    ? "AI is busy. Please wait before searching again."
                    : error.code === "permission_denied"
                      ? "This AI model is blocked by workspace settings. The app owner needs to restore access."
                      : "AI recommendations could not be completed. Your car name has been kept; no generic kit was substituted." });
              } else {
                console.error("Invalid car recommendation response", error);
                send({ error: "AI returned an incomplete guide. Your car name has been kept; no generic kit was substituted." });
              }
            } finally {
              if (connected) controller.close();
            }
          },
          cancel() { connected = false; },
        });
        return new Response(body, { headers: { "Content-Type": "application/x-ndjson", "Cache-Control": "no-store" } });
      },
    },
  },
});