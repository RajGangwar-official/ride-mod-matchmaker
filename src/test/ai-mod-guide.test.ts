import { describe, expect, it } from "vitest";
import { aiGuideSchema, buildCarPrompt, carQuerySchema, sumAiModPrices } from "@/lib/ai-mod-guide";

describe("AI car recommendations", () => {
  it("sends each actual car name rather than a generic archetype", () => {
    const swift = buildCarPrompt("2023 Maruti Suzuki Swift 1.2 petrol");
    const tesla = buildCarPrompt("Tesla Model 3 Long Range");
    expect(swift).toContain('"2023 Maruti Suzuki Swift 1.2 petrol"');
    expect(tesla).toContain('"Tesla Model 3 Long Range"');
    expect(swift).not.toBe(tesla);
  });

  it("totals native INR estimates without currency conversion", () => {
    const guide = aiGuideSchema.parse({
      carName: "Maruti Swift", platformNote: "1.2 petrol", stockOutput: "89 hp", moddedPotential: "Grip focused",
      performance: [{ id: "pads", name: "Brake pads", category: "Braking", impact: "Improved bite", price: 7500, group: "performance" }],
      aesthetics: [{ id: "lip", name: "Front lip", category: "Body", impact: "Appearance", price: 12500, group: "aesthetic" }],
      notes: [],
    });
    expect(sumAiModPrices(guide)).toBe(20000);
  });

  it("rejects missing car names before making an AI request", () => {
    expect(carQuerySchema.safeParse({ car: "  " }).success).toBe(false);
    expect(carQuerySchema.parse({ car: "  Honda City  " }).car).toBe("Honda City");
  });
});