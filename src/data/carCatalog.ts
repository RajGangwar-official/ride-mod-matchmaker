export interface CarModItem {
  id: string;
  name: string;
  category: string;
  impact: string;
  price: number;
  group: "performance" | "aesthetic";
}

export interface CarModGuide {
  carName: string;
  platformNote: string;
  stockOutput: string;
  moddedPotential: string;
  performance: CarModItem[];
  aesthetics: CarModItem[];
}

export interface CuratedCarEntry extends CarModGuide {
  aliases: string[];
}

export const FEATURED_CARS = [
  "Toyota Supra MK4",
  "Nissan GT-R R35",
  "BMW M3 E46",
  "Ford Mustang GT",
] as const;

export const CURATED_CARS: CuratedCarEntry[] = [
  {
    carName: "Toyota Supra MK4",
    aliases: ["supra", "mk4", "2jz", "a80"],
    platformNote: "A80 3.0L 2JZ-GTE Inline-6 Twin-Turbo · RWD",
    stockOutput: "320 hp",
    moddedPotential: "750+ hp",
    performance: [
      { id: "sup-t1", name: "Precision 6466 Gen 2 Single Turbo Kit", category: "Turbo Upgrade", impact: "+320 hp · T4 twin-scroll manifold & wastegate", price: 4850, group: "performance" },
      { id: "sup-t2", name: "HKS Front-Mount Intercooler Kit", category: "Turbo Upgrade", impact: "Drops intake temps under 25+ psi boost", price: 1450, group: "performance" },
      { id: "sup-b1", name: "Brembo GT 6-Piston Front Big Brake Kit", category: "Braking", impact: "380mm slotted 2-piece rotors, zero track fade", price: 4100, group: "performance" },
      { id: "sup-b2", name: "Endless MX72 Pads & Braided Steel Lines", category: "Braking", impact: "Sharper pedal bite for street & canyon runs", price: 580, group: "performance" },
      { id: "sup-e1", name: "Tomei Expreme Ti Titanium Cat-Back Exhaust", category: "Exhaust & Intake", impact: "-18 lbs weight · iconic raw 2JZ scream", price: 1380, group: "performance" },
      { id: "sup-s1", name: "Ohlins Road & Track DFV Coilovers", category: "Suspension", impact: "Dual-flow damping for crisp turn-in & comfort", price: 2950, group: "performance" },
      { id: "sup-d1", name: "Haltech Elite 2500 Standalone ECU + Flex Fuel", category: "ECU & Drivetrain", impact: "E85 tuning, anti-lag & traction control", price: 2650, group: "performance" },
      { id: "sup-d2", name: "OS Giken Twin-Plate Clutch Kit", category: "ECU & Drivetrain", impact: "Holds up to 850 ft-lbs of torque", price: 2150, group: "performance" },
    ],
    aesthetics: [
      { id: "sup-a1", name: "TRD Style Carbon Fiber Rear Wing", category: "Body Kit & Aero", impact: "Classic motorsport profile with exposed weave", price: 1290, group: "aesthetic" },
      { id: "sup-a2", name: "Ridox Carbon Front Lip & Side Skirts", category: "Body Kit & Aero", impact: "Lowers visual stance with sharp ground effects", price: 1850, group: "aesthetic" },
      { id: "sup-a3", name: "Volk Racing TE37 SL 18\" Forged Wheels", category: "Wheels & Stance", impact: "Deep concave 6-spoke JDM icon in bronze or black", price: 3900, group: "aesthetic" },
      { id: "sup-a4", name: "LED Halo Retrofitted Headlights & Clear Tails", category: "Lighting & Trim", impact: "Modern crisp light signature at night", price: 1150, group: "aesthetic" },
      { id: "sup-a5", name: "Inozetek Gloss Crimson Red Full Vinyl Wrap", category: "Wraps & Paint", impact: "Paint-like wet depth with UV protection", price: 3800, group: "aesthetic" },
    ],
  },
  {
    carName: "Nissan GT-R R35",
    aliases: ["gtr", "gt-r", "r35", "godzilla", "nissan gtr"],
    platformNote: "R35 3.8L VR38DETT Twin-Turbo V6 · AWD",
    stockOutput: "565 hp",
    moddedPotential: "1,000+ hp",
    performance: [
      { id: "gtr-t1", name: "AMS Alpha 9 Ball-Bearing Twin Turbo Kit", category: "Turbo Upgrade", impact: "+350 hp · billet compressor wheels on pump/E85", price: 9400, group: "performance" },
      { id: "gtr-t2", name: "ETS Race Front-Mount Intercooler", category: "Turbo Upgrade", impact: "Supports up to 1,200 hp without heat soak", price: 2190, group: "performance" },
      { id: "gtr-b1", name: "AP Racing Radi-CAL 6-Piston Brake Kit", category: "Braking", impact: "390mm J-hook rotors built for 180+ mph stops", price: 6200, group: "performance" },
      { id: "gtr-e1", name: "Akrapovic Evolution Titanium Exhaust System", category: "Exhaust & Intake", impact: "-37 lbs weight · deep exotic V6 tone", price: 6850, group: "performance" },
      { id: "gtr-s1", name: "KW Variant 3 Adjustable Coilovers", category: "Suspension", impact: "Independent rebound & compression tuning", price: 3450, group: "performance" },
      { id: "gtr-d1", name: "COBB Accessport + Speed Density E85 Tune", category: "ECU & Drivetrain", impact: "+120 hp on stock turbos with launch control", price: 1890, group: "performance" },
      { id: "gtr-d2", name: "ShepTrans Stage 2.5 GR6 Transmission Build", category: "ECU & Drivetrain", impact: "Upgraded clutch packs for 900+ ft-lbs launches", price: 7500, group: "performance" },
    ],
    aesthetics: [
      { id: "gtr-a1", name: "Nismo Carbon Fiber Rear Diffuser & Front Lip", category: "Body Kit & Aero", impact: "Factory-clean aggression with red accent pinstripe", price: 3400, group: "aesthetic" },
      { id: "gtr-a2", name: "Voltex Type 5 Dry Carbon GT Wing", category: "Body Kit & Aero", impact: "Functional downforce and unmistakable silhouette", price: 2950, group: "aesthetic" },
      { id: "gtr-a3", name: "BBS RI-D 20\" Forged Duralumin Wheels", category: "Wheels & Stance", impact: "Featherweight Y-spoke motorsport finish", price: 8200, group: "aesthetic" },
      { id: "gtr-a4", name: "Carbon Fiber Vented Hood & Fender Garnish", category: "Body Kit & Aero", impact: "Extracts engine bay heat with exposed weave", price: 2650, group: "aesthetic" },
      { id: "gtr-a5", name: "XPEL Stealth Satin Paint Protection Film", category: "Wraps & Paint", impact: "Transforms factory paint into menacing satin finish", price: 5400, group: "aesthetic" },
    ],
  },
  {
    carName: "BMW M3 E46",
    aliases: ["e46", "m3", "bmw m3", "s54"],
    platformNote: "E46 3.2L S54 Naturally Aspirated Inline-6 · RWD",
    stockOutput: "333 hp",
    moddedPotential: "580+ hp",
    performance: [
      { id: "m3-t1", name: "ESS VT2-550 Intercooled Supercharger Kit", category: "Turbo / Forced Induction", impact: "+215 hp · linear boost while keeping 8,000 RPM scream", price: 8900, group: "performance" },
      { id: "m3-t2", name: "Garrett G35-900 Top-Mount Turbo Conversion", category: "Turbo Upgrade", impact: "600+ whp potential with forged internals", price: 7200, group: "performance" },
      { id: "m3-b1", name: "StopTech Trophy 6-Piston Front & 4-Piston Rear", category: "Braking", impact: "Anodized race calipers & floating rotors", price: 5400, group: "performance" },
      { id: "m3-e1", name: "Karbonius CSL Carbon Airbox + Alpha-N Tune", category: "Exhaust & Intake", impact: "Legendary metallic CSL induction roar", price: 3650, group: "performance" },
      { id: "m3-e2", name: "Supersprint Stepped Headers & Section 2 Pipe", category: "Exhaust & Intake", impact: "+22 hp and crisp motorsport rasp", price: 2800, group: "performance" },
      { id: "m3-s1", name: "KW Clubsport 2-Way Coilovers + Camber Plates", category: "Suspension", impact: "Razor-sharp front grip & Nürburgring valving", price: 3350, group: "performance" },
      { id: "m3-d1", name: "Rear Subframe Reinforcement & Solid Bushings", category: "ECU & Drivetrain", impact: "Essential E46 chassis upgrade for high power", price: 1450, group: "performance" },
    ],
    aesthetics: [
      { id: "m3-a1", name: "CSL Style Carbon Fiber Trunk Lid & Diffuser", category: "Body Kit & Aero", impact: "Integrated ducktail sweep that defines the E46", price: 1780, group: "aesthetic" },
      { id: "m3-a2", name: "Vorsteiner Carbon Front Bumper Splitters", category: "Body Kit & Aero", impact: "Sharpens the front fascia without overdoing it", price: 690, group: "aesthetic" },
      { id: "m3-a3", name: "Apex ARC-8 18x9.5\" Flow-Formed Wheels", category: "Wheels & Stance", impact: "Flush square motorsport fitment in hyper silver", price: 1720, group: "aesthetic" },
      { id: "m3-a4", name: "Euro Clear LED Taillights & Angel Eye Upgrade", category: "Lighting & Trim", impact: "Crisp OEM+ night presence", price: 740, group: "aesthetic" },
      { id: "m3-a5", name: "Alcantara Steering Wheel & Carbon Interior Trim", category: "Interior Styling", impact: "Tactile red 12-o'clock stripe motorsport cockpit", price: 980, group: "aesthetic" },
    ],
  },
  {
    carName: "Ford Mustang GT",
    aliases: ["mustang", "mustang gt", "s550", "s650", "coyote"],
    platformNote: "5.0L Coyote V8 · RWD",
    stockOutput: "460 hp",
    moddedPotential: "850+ hp",
    performance: [
      { id: "mus-t1", name: "Hellion Sleeper Twin Turbo Kit (Precision 62mm)", category: "Turbo Upgrade", impact: "+350 hp · hidden low-mount twin turbos", price: 8250, group: "performance" },
      { id: "mus-t2", name: "Whipple Stage 2 3.0L Supercharger Kit", category: "Turbo / Forced Induction", impact: "750+ hp instant low-end V8 torque", price: 9100, group: "performance" },
      { id: "mus-b1", name: "Brembo 6-Piston GT350 Big Brake Conversion", category: "Braking", impact: "15.5\" rotors with massive track stopping power", price: 3150, group: "performance" },
      { id: "mus-e1", name: "Corsa Xtreme 3\" Cat-Back & Long-Tube Headers", category: "Exhaust & Intake", impact: "Zero drone at cruise, thunderous WOT bark", price: 3290, group: "performance" },
      { id: "mus-s1", name: "Steeda Pro-Action Coilovers & IRS Stop-the-Hop Kit", category: "Suspension", impact: "Eliminates wheel hop on hard launches", price: 2450, group: "performance" },
      { id: "mus-d1", name: "Lund Racing Custom E85 Tune + Injector Dynamics", category: "ECU & Drivetrain", impact: "+45 hp NA or supports 900+ hp boosted", price: 1850, group: "performance" },
    ],
    aesthetics: [
      { id: "mus-a1", name: "GT500 Style Front Bumper & Vented Hood", category: "Body Kit & Aero", impact: "Aggressive wider grille and functional heat extraction", price: 2400, group: "aesthetic" },
      { id: "mus-a2", name: "Anderson Composites Carbon Fiber Rear Spoiler", category: "Body Kit & Aero", impact: "Track-pack wing profile in glossy dry carbon", price: 1120, group: "aesthetic" },
      { id: "mus-a3", name: "Project 6GR Ten 20\" Staggered Concave Wheels", category: "Wheels & Stance", impact: "305-wide rear stance in satin graphite", price: 2350, group: "aesthetic" },
      { id: "mus-a4", name: "Smoked Sequential LED Taillights & Sidemarkers", category: "Lighting & Trim", impact: "Stealth dark look with sharp crimson light bars", price: 640, group: "aesthetic" },
      { id: "mus-a5", name: "3M Gloss Black Roof & Mirror Cap Wrap", category: "Wraps & Paint", impact: "Two-tone contrast that lowers the roofline visually", price: 750, group: "aesthetic" },
    ],
  },
  {
    carName: "Honda Civic Type R",
    aliases: ["civic", "type r", "fk8", "fl5", "k20"],
    platformNote: "2.0L K20C1 VTEC Turbo Inline-4 · FWD",
    stockOutput: "315 hp",
    moddedPotential: "500+ hp",
    performance: [
      { id: "ctr-t1", name: "PRL Motorsports P600 Drop-In Turbocharger", category: "Turbo Upgrade", impact: "+145 hp · fast spool ball-bearing upgrade", price: 3200, group: "performance" },
      { id: "ctr-t2", name: "PRL High-Volume Intercooler & Charge Pipes", category: "Turbo Upgrade", impact: "Consistent boost lap after lap", price: 1190, group: "performance" },
      { id: "ctr-b1", name: "Girodisc 2-Piece Floating Front Rotors & Pads", category: "Braking", impact: "Lighter unsprung mass & stronger bite on Brembos", price: 1380, group: "performance" },
      { id: "ctr-e1", name: "AWE Touring Triple-Tip Exhaust + High-Volume Intake", category: "Exhaust & Intake", impact: "Deep refined note with louder turbo flutter", price: 1940, group: "performance" },
      { id: "ctr-s1", name: "Swift Spec-R Lowering Springs & Rear Sway Bar", category: "Suspension", impact: "Keeps active dampers while sharpening rotation", price: 780, group: "performance" },
      { id: "ctr-d1", name: "Hondata FlashPro + Custom Flex Fuel Tune", category: "ECU & Drivetrain", impact: "+70 hp & +85 ft-lbs torque on E30", price: 1250, group: "performance" },
    ],
    aesthetics: [
      { id: "ctr-a1", name: "Varis Carbon Fiber Front Lip & Side Underboards", category: "Body Kit & Aero", impact: "Time-attack inspired aero lines", price: 2250, group: "aesthetic" },
      { id: "ctr-a2", name: "Mugen Carbon Wing Endplates & Gurney Flap", category: "Body Kit & Aero", impact: "Refines the factory wing with motorsport detail", price: 690, group: "aesthetic" },
      { id: "ctr-a3", name: "Titan 7 T-S5 18x9.5\" Forged Wheels", category: "Wheels & Stance", impact: "Meaty tire sidewall & flush fender fitment", price: 2580, group: "aesthetic" },
      { id: "ctr-a4", name: "Smoked LED Sequential Side Markers & Fog Kit", category: "Lighting & Trim", impact: "Clean dark accenting along the front fenders", price: 320, group: "aesthetic" },
      { id: "ctr-a5", name: "Red Carbon Engine Cover & Alcantara Shift Boot", category: "Interior Styling", impact: "Matches Type R red cabin theme", price: 540, group: "aesthetic" },
    ],
  },
  {
    carName: "Porsche 911 Carrera",
    aliases: ["911", "porsche", "carrera", "992", "991", "gt3"],
    platformNote: "3.0L Twin-Turbo Flat-6 · Rear-Engine",
    stockOutput: "379 hp",
    moddedPotential: "650+ hp",
    performance: [
      { id: "p911-t1", name: "Pure Turbos Stage 2 Hybrid Twin Turbos", category: "Turbo Upgrade", impact: "+210 hp · OEM housing bolt-on upgrade", price: 5600, group: "performance" },
      { id: "p911-t2", name: "CSF High-Performance Intercooler Core Set", category: "Turbo Upgrade", impact: "40% more core volume for relentless pulls", price: 3295, group: "performance" },
      { id: "p911-b1", name: "Surface Transforms Carbon-Ceramic Brake Kit", category: "Braking", impact: "-40 lbs unsprung weight & endless track stamina", price: 12800, group: "performance" },
      { id: "p911-e1", name: "Soul Performance Valved Exhaust & Sport Cats", category: "Exhaust & Intake", impact: "Unleashes howling flat-6 tone at the push of a button", price: 5950, group: "performance" },
      { id: "p911-s1", name: "DSC Sport V3 Controller & Bilstein Damptronic", category: "Suspension", impact: "Real-time G-force active damping calibration", price: 4650, group: "performance" },
      { id: "p911-d1", name: "M-Engineering Stage 2 ECU & PDK Calibration", category: "ECU & Drivetrain", impact: "+140 hp & lightning-fast PDK shift maps", price: 3495, group: "performance" },
    ],
    aesthetics: [
      { id: "p911-a1", name: "Techart Carbon Fiber Aerokit Wing & Front Lip", category: "Body Kit & Aero", impact: "GT-inspired stance with OEM-grade carbon fitment", price: 6800, group: "aesthetic" },
      { id: "p911-a2", name: "HRE P101SC 20/21\" Monoblok Forged Wheels", category: "Wheels & Stance", impact: "Sculpted ultra-light spokes in satin bronze", price: 11400, group: "aesthetic" },
      { id: "p911-a3", name: "Clear Exclusive Design LED Rear Light Bar", category: "Lighting & Trim", impact: "Ultra-clean monochrome tail lighting", price: 1250, group: "aesthetic" },
      { id: "p911-a4", name: "Carbon Fiber Mirror Caps & Side Intakes", category: "Lighting & Trim", impact: "Subtle motorsport weave along the profile", price: 1850, group: "aesthetic" },
      { id: "p911-a5", name: "Full Body Ceramic Coat & Paint Correction", category: "Wraps & Paint", impact: "Mirror-gloss depth and hydrophobic protection", price: 2400, group: "aesthetic" },
    ],
  },
];