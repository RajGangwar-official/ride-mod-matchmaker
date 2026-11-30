import { CURATED_CARS, type CarModGuide, type CarModItem } from "./carCatalog";

export type { CarModGuide, CarModItem };
export { FEATURED_CARS } from "./carCatalog";

function formatCarTitle(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .map((word) => {
      if (/^[A-Z0-9-]{2,5}$/.test(word)) return word;
      const lower = word.toLowerCase();
      if (["gt", "gtr", "gt-r", "rs", "sti", "wrx", "amg", "bmw", "vw", "gti", "evo", "rx7", "rx-7", "nsx", "s15", "z06", "zl1", "svj", "r8", "m2", "m3", "m4", "m5"].includes(lower)) {
        return word.toUpperCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

function detectArchetype(normalized: string): "ev" | "muscle" | "exotic" | "tuner" {
  if (/(tesla|taycan|rivian|lucid|ioniq|ev6|polestar|model 3|model s|model y|electric|\bev\b)/.test(normalized)) {
    return "ev";
  }
  if (/(camaro|challenger|charger|corvette|hellcat|viper|shelby|trans am|firebird|chevelle|gto|v8)/.test(normalized)) {
    return "muscle";
  }
  if (/(ferrari|lamborghini|mclaren|aston|bugatti|pagani|maserati|audi r8|amg gt|huracan|aventador|720s)/.test(normalized)) {
    return "exotic";
  }
  return "tuner";
}

function buildCustomCarGuide(rawName: string): CarModGuide {
  const carName = formatCarTitle(rawName);
  const archetype = detectArchetype(rawName.toLowerCase());
  const slug = rawName.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 16) || "car";

  if (archetype === "ev") {
    return {
      carName,
      platformNote: "Electric Performance Platform · Instant Torque",
      stockOutput: "Factory EV Output",
      moddedPotential: "+Track Grip & Aero",
      performance: [
        { id: `${slug}-p1`, name: "Powertrain Thermal & Inverter Cooling Upgrade", category: "Powertrain", impact: "Prevents power derating during repeated hard pulls", price: 2400, group: "performance" },
        { id: `${slug}-p2`, name: "Brembo GT 6-Piston Carbon-Ceramic Ready Brake Kit", category: "Braking", impact: "Massive thermal headroom for heavy EV deceleration", price: 4800, group: "performance" },
        { id: `${slug}-p3`, name: "Stainless Braided Brake Lines & Track Pads", category: "Braking", impact: "Firm, consistent pedal feel beyond regen braking", price: 540, group: "performance" },
        { id: `${slug}-p4`, name: "Ohlins DFV Adjustable Coilover Suspension", category: "Suspension", impact: "Eliminates body roll and sharpens corner entry", price: 3150, group: "performance" },
        { id: `${slug}-p5`, name: "Adjustable Sway Bars & Billet Camber Arms", category: "Suspension", impact: "Dialed-in alignment for sticky 200TW tires", price: 1180, group: "performance" },
        { id: `${slug}-p6`, name: "Michelin Pilot Sport Cup 2 Tire Set", category: "Grip & Drivetrain", impact: "Maximizes instant-torque launch and cornering G's", price: 1950, group: "performance" },
      ],
      aesthetics: [
        { id: `${slug}-a1`, name: "Dry Carbon Front Splitter, Side Skirts & Diffuser", category: "Body Kit & Aero", impact: "Sharp motorsport silhouette with cleaner airflow", price: 3200, group: "aesthetic" },
        { id: `${slug}-a2`, name: "Low-Profile Carbon Fiber Trunk Ducktail", category: "Body Kit & Aero", impact: "Adds rear visual punch without hurting range", price: 780, group: "aesthetic" },
        { id: `${slug}-a3`, name: "20\" Forged Monoblock Aero Wheels", category: "Wheels & Stance", impact: "Cuts rotational weight with deep concave spokes", price: 4200, group: "aesthetic" },
        { id: `${slug}-a4`, name: "Chrome Delete & Smoked Taillight Tint", category: "Lighting & Trim", impact: "Stealth blacked-out trim and crisp crimson glow", price: 650, group: "aesthetic" },
        { id: `${slug}-a5`, name: "Satin Crimson Metallic Full Vinyl Wrap", category: "Wraps & Paint", impact: "Head-turning custom finish with paint protection", price: 4100, group: "aesthetic" },
      ],
    };
  }

  const multiplier = archetype === "exotic" ? 1.65 : archetype === "muscle" ? 1.15 : 1;
  const price = (base: number) => Math.round((base * multiplier) / 50) * 50;

  const turboMod: CarModItem =
    archetype === "muscle"
      ? { id: `${slug}-t1`, name: "Twin-Turbo Kit or 3.0L Whipple Supercharger", category: "Turbo / Forced Induction", impact: "+280 to +400 hp with brutal V8 pull", price: price(7600), group: "performance" }
      : archetype === "exotic"
        ? { id: `${slug}-t1`, name: "Stage 2 Ball-Bearing Twin Turbo Upgrade", category: "Turbo Upgrade", impact: "+250 to +450 hp with titanium charge piping", price: price(9500), group: "performance" }
        : { id: `${slug}-t1`, name: "Garrett G-Series Ball-Bearing Turbocharger Kit", category: "Turbo Upgrade", impact: "+140 to +240 hp with rapid boost response", price: price(4400), group: "performance" };

  return {
    carName,
    platformNote:
      archetype === "exotic"
        ? "Exotic Performance Platform · Custom Build Spec"
        : archetype === "muscle"
          ? "High-Displacement Muscle Platform · Custom Build Spec"
          : "Enthusiast Street & Track Platform · Custom Build Spec",
    stockOutput: "Factory Spec",
    moddedPotential: archetype === "exotic" ? "+250–450 hp" : archetype === "muscle" ? "+250–400 hp" : "+120–260 hp",
    performance: [
      turboMod,
      { id: `${slug}-t2`, name: "High-Flow Front-Mount Intercooler & Blow-Off Valve", category: "Turbo Upgrade", impact: "Keeps intake air cool under high boost", price: price(1350), group: "performance" },
      { id: `${slug}-b1`, name: "Brembo GT 6-Piston Slotted Big Brake Kit", category: "Braking", impact: "Two-piece floating rotors for zero brake fade", price: price(3900), group: "performance" },
      { id: `${slug}-b2`, name: "High-Temp Track Brake Pads & Steel Braided Lines", category: "Braking", impact: "Immediate pedal bite and firmer modulation", price: price(550), group: "performance" },
      { id: `${slug}-e1`, name: "Valved Stainless / Titanium Cat-Back Exhaust & Downpipe", category: "Exhaust & Intake", impact: "Frees flow and delivers an aggressive exhaust note", price: price(2250), group: "performance" },
      { id: `${slug}-e2`, name: "Carbon Cold Air Intake System", category: "Exhaust & Intake", impact: "Crisper throttle response & louder induction sound", price: price(650), group: "performance" },
      { id: `${slug}-s1`, name: "Adjustable 2-Way Coilover Suspension & Sway Bars", category: "Suspension", impact: "Flatter cornering and dialed-in ride height", price: price(2750), group: "performance" },
      { id: `${slug}-d1`, name: "Custom Dyno ECU Tune + Flex Fuel (E85) Kit", category: "ECU & Drivetrain", impact: "Optimizes boost, timing & fuel for maximum safe power", price: price(1650), group: "performance" },
    ],
    aesthetics: [
      { id: `${slug}-a1`, name: "Carbon Fiber Front Lip, Side Skirts & Rear Diffuser", category: "Body Kit & Aero", impact: "Gives a lower, wider, track-ready silhouette", price: price(2150), group: "aesthetic" },
      { id: `${slug}-a2`, name: "Carbon Fiber Rear Wing or Ducktail Spoiler", category: "Body Kit & Aero", impact: "Finishes the rear profile with motorsport presence", price: price(1250), group: "aesthetic" },
      { id: `${slug}-a3`, name: "Lightweight Forged Deep-Concave Wheels (Set of 4)", category: "Wheels & Stance", impact: "Flush fender fitment and reduced unsprung weight", price: price(3400), group: "aesthetic" },
      { id: `${slug}-a4`, name: "Custom LED Headlights & Smoked Sequential Taillights", category: "Lighting & Trim", impact: "Modern sharp light signature day and night", price: price(1050), group: "aesthetic" },
      { id: `${slug}-a5`, name: "Full Color-Change Gloss or Satin Vinyl Wrap", category: "Wraps & Paint", impact: "Complete visual transformation with paint protection", price: price(3600), group: "aesthetic" },
      { id: `${slug}-a6`, name: "Alcantara Flat-Bottom Steering Wheel & Carbon Trim", category: "Interior Styling", impact: "Upgrades the cockpit with red stitching & grip", price: price(900), group: "aesthetic" },
    ],
  };
}

export function getCarModGuide(rawQuery: string): CarModGuide {
  const normalized = rawQuery.trim().toLowerCase();
  const match = CURATED_CARS.find(
    (car) =>
      car.carName.toLowerCase() === normalized ||
      car.aliases.some((alias) => normalized.includes(alias)),
  );
  if (match) {
    return match;
  }
  return buildCustomCarGuide(rawQuery);
}

const USD_TO_INR = 84;

export function toInrPrice(usdAmount: number): number {
  return Math.round((usdAmount * USD_TO_INR) / 500) * 500;
}

export function formatInr(inrAmount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(inrAmount);
}