import { useRef, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { LoaderCircle, Search, Sparkles } from "lucide-react";
import { z } from "zod";

import backdropImage from "@/assets/redline-backdrop.jpg";
import { ModSection } from "@/components/ModSection";
import { Button } from "@/components/ui/button";
import { FEATURED_CARS, formatInr } from "@/data/carMods";
import { aiGuideSchema, carQuerySchema, sumAiModPrices, type AiModGuide } from "@/lib/ai-mod-guide";

const streamMessageSchema = z.object({
  status: z.string().optional(),
  error: z.string().optional(),
  guide: aiGuideSchema.optional(),
});

type ModView = "all" | "performance" | "aesthetic";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Redline Spec — Car Modification & Price Finder" },
      {
        name: "description",
        content:
          "Find AI-powered car-specific performance and aesthetic upgrades with estimated prices in Indian Rupees.",
      },
      { property: "og:title", content: "Redline Spec — Car Modification & Price Finder" },
      {
        property: "og:description",
        content:
          "Find AI-powered car-specific performance and aesthetic upgrades with estimated prices in Indian Rupees.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [query, setQuery] = useState<string>(FEATURED_CARS[0]);
  const [guide, setGuide] = useState<AiModGuide | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const pending = useRef(false);
  const [error, setError] = useState<string>("");
  const [view, setView] = useState<ModView>("all");

  const allModsTotal = guide ? sumAiModPrices(guide) : 0;

  async function generateGuide(car: string) {
    if (pending.current) return;
    const input = carQuerySchema.safeParse({ car });
    if (!input.success) {
      setError("Enter a car name between 2 and 120 characters, including year and variant if known.");
      return;
    }
    pending.current = true;
    setLoading(true);
    setError("");
    setStatus(`Finding compatible modifications for ${input.data.car}…`);
    try {
      const response = await fetch("/api/mod-guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input.data),
      });
      if (!response.ok || !response.body) {
        const failure = streamMessageSchema.safeParse(await response.json().catch(() => null));
        throw new Error(failure.success ? failure.data.error ?? "AI is unavailable. Please try again later." : "AI is unavailable. Please try again later.");
      }
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let receivedGuide = false;
      let failureMessage = "";
      const consume = (line: string) => {
        if (!line.trim()) return;
        const message = streamMessageSchema.parse(JSON.parse(line));
        if (message.status) setStatus(message.status);
        if (message.error) failureMessage = message.error;
        if (message.guide) {
          receivedGuide = true;
          setGuide(message.guide);
          setView("all");
        }
      };
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) consume(line);
      }
      consume(buffer + decoder.decode());
      if (failureMessage) throw new Error(failureMessage);
      if (!receivedGuide) throw new Error("AI did not finish the guide. Your car name has been kept.");
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not generate recommendations. Please try again later.");
    } finally {
      pending.current = false;
      setLoading(false);
      setStatus("");
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void generateGuide(query);
  }

  function selectCar(carName: string) {
    setQuery(carName);
    void generateGuide(carName);
  }

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div className="redline-backdrop" aria-hidden="true">
        <img
          src={backdropImage}
          alt=""
          width={1920}
          height={1088}
          className="redline-backdrop-photo"
        />
        <div className="redline-glow-orb redline-glow-orb-primary" />
        <div className="redline-glow-orb redline-glow-orb-left" />
        <div className="redline-glow-orb redline-glow-orb-right" />
      </div>

      <main className="relative z-10 mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
        <header className="space-y-6">
          <p className="font-mono text-xs font-semibold tracking-[0.26em] text-primary uppercase">
            Redline Spec
          </p>
          <div className="max-w-3xl space-y-3">
            <h1 className="text-5xl leading-[0.98] font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Your Car. Its Mods. Priced.
            </h1>
            <p className="text-base text-muted-foreground sm:text-lg">
              Car-specific performance and aesthetic upgrades, with estimated prices in ₹.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="redline-glass rounded-2xl p-3 sm:p-4" noValidate>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="car-name-input" className="sr-only">
                Car name
              </label>
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  id="car-name-input"
                  type="text"
                  maxLength={120}
                  disabled={loading}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Car, year & variant (e.g. 2023 Swift 1.2 petrol)"
                  className="h-12 w-full rounded-xl border border-input bg-background/60 pr-4 pl-12 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/40 focus:outline-none"
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="redline-cta h-12 shrink-0 cursor-pointer rounded-xl px-6 font-display text-sm font-semibold tracking-wider uppercase"
              >
                {loading ? <LoaderCircle className="motion-safe:animate-spin" aria-hidden="true" /> : <Sparkles aria-hidden="true" />}
                {loading ? "Finding Mods" : "Show AI Mods"}
              </Button>
            </div>

            {error ? (
              <p role="alert" className="mt-2.5 px-1 text-sm text-primary">
                {error}
              </p>
            ) : null}

            <div className="mt-3 flex flex-wrap items-center gap-2 px-1">
              <span className="text-xs text-muted-foreground">Try:</span>
              {FEATURED_CARS.map((car) => (
                <Button
                  key={car}
                  type="button"
                  variant="outline"
                  disabled={loading}
                  onClick={() => selectCar(car)}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    guide?.carName === car
                      ? "border-primary bg-primary/20 text-foreground"
                      : "border-border bg-secondary/60 text-muted-foreground hover:border-primary/60 hover:text-foreground"
                  }`}
                >
                  {car}
                </Button>
              ))}
            </div>
          </form>
          {loading ? <p role="status" className="flex items-center gap-2 text-sm text-muted-foreground"><LoaderCircle className="size-4 motion-safe:animate-spin text-primary" aria-hidden="true" />{status}</p> : null}
        </header>

        {guide ? <>
        <section className="redline-glass mt-10 rounded-2xl p-6 sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <p className="font-mono text-xs tracking-wider text-primary uppercase">AI recommendations{loading ? " · Previous result" : ""}</p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {guide.carName}
              </h2>
              <p className="text-sm text-muted-foreground">{guide.platformNote}</p>
            </div>

            <dl className="grid grid-cols-1 gap-4 border-t border-border pt-4 min-[420px]:grid-cols-3 sm:pt-0">
              <div>
                <dt className="text-xs text-muted-foreground">Stock</dt>
                <dd className="font-mono text-sm font-semibold text-foreground">{guide.stockOutput}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Potential</dt>
                <dd className="font-mono text-sm font-semibold text-primary">{guide.moddedPotential}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">All Items Est.</dt>
                <dd className="font-mono text-sm font-semibold text-foreground">
                  {formatInr(allModsTotal)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-5 space-y-2 text-sm leading-relaxed text-muted-foreground">
            <p>AI estimates, not live quotes. Confirm fitment and road legality with a qualified installer before buying.</p>
            {guide.notes.map((note, index) => <p key={index}>{note}</p>)}
          </div>

          <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5" role="tablist" aria-label="Modification category">
            {(
              [
                { id: "all", label: `All Mods (${guide.performance.length + guide.aesthetics.length})` },
                { id: "performance", label: `Performance (${guide.performance.length})` },
                { id: "aesthetic", label: `Aesthetics (${guide.aesthetics.length})` },
              ] as const
            ).map((tab) => (
              <Button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={view === tab.id}
                onClick={() => setView(tab.id)}
                className={`cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                  view === tab.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </Button>
            ))}
          </div>
        </section>

        <div className="mt-10 space-y-12 pb-16">
          {view !== "aesthetic" ? (
            <ModSection
              title="Performance Modifications"
              subtitle={`Performance recommendations for ${guide.carName}.`}
              mods={guide.performance}
              currency="INR"
            />
          ) : null}

          {view !== "performance" ? (
            <ModSection
              title="Aesthetic Modifications"
              subtitle={`Appearance upgrades for ${guide.carName}.`}
              mods={guide.aesthetics}
              currency="INR"
            />
          ) : null}
        </div>
        </> : null}
      </main>
    </div>
  );
}
