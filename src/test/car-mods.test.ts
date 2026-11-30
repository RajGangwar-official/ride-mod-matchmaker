import { describe, expect, it } from "vitest";

import { formatInr, getCarModGuide, toInrPrice } from "@/data/carMods";

describe("Car modification lookup", () => {
  it("matches a curated car by partial alias and includes turbo, braking, aesthetic mods with prices", () => {
    const guide = getCarModGuide("supra");

    expect(guide.carName).toBe("Toyota Supra MK4");
    expect(guide.performance.some((mod) => /turbo/i.test(mod.category))).toBe(true);
    expect(guide.performance.some((mod) => /braking/i.test(mod.category))).toBe(true);
    expect(guide.aesthetics.length).toBeGreaterThanOrEqual(4);
    expect([...guide.performance, ...guide.aesthetics].every((mod) => mod.price > 0)).toBe(true);
  });

  it("builds a complete priced modification guide for any unlisted custom car name", () => {
    const guide = getCarModGuide("1999 Nissan Silvia S15");

    expect(guide.carName).toBe("1999 Nissan Silvia S15");
    expect(guide.performance.some((mod) => /turbo/i.test(mod.category))).toBe(true);
    expect(guide.performance.some((mod) => /braking/i.test(mod.category))).toBe(true);
    expect(guide.aesthetics.length).toBeGreaterThanOrEqual(5);
    expect([...guide.performance, ...guide.aesthetics].every((mod) => mod.price > 0)).toBe(true);
  });

  it("converts and formats modification prices in Indian Rupees with Indian numbering", () => {
    expect(toInrPrice(4850)).toBe(407500);
    expect(formatInr(toInrPrice(4850))).toBe("₹4,07,500");
  });
});