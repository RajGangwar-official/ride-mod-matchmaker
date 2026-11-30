import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";

import backdropImage from "@/assets/redline-backdrop.jpg";
import { ModSection } from "@/components/ModSection";
import { FEATURED_CARS, formatInr, getCarModGuide, toInrPrice } from "@/data/carMods";

type ModView = "all" | "performance" | "aesthetic";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Redline Spec — Car Modification & Price Finder" },
      {
        name: "description",
        content:
          "Enter any car name to view performance upgrades, aesthetic mods, and pricing for your build.",
      },
      { property: "og:title", content: "Redline Spec — Car Modification & Price Finder" },
      {
        property: "og:description",
        content:
          "Enter any car name to view performance upgrades, aesthetic mods, and pricing for your build.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [query, setQuery] = useState<string>(FEATURED_CARS[0]);
  const [activeCar, setActiveCar] = useState<string>(FEATURED_CARS[0]);
  const [error, setError] = useState<string>("");
  const [view, setView] = useState<ModView>("all");

  const guide = getCarModGuide(activeCar);
  const allModsTotal =
    guide.performance.reduce((sum, item) => sum + toInrPrice(item.price), 0) +
    guide.aesthetics.reduce((sum, item) => sum + toInrPrice(item.price), 0);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setError("Enter a car name first, like Toyota Supra MK4 or Porsche 911.");
      return;
    }
    setError("");
    setActiveCar(trimmed);
  }

  function selectCar(carName: string) {
    setQuery(carName);
    setError("");
    setActiveCar(carName);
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
              Every Mod For Your Car, Priced.
            </h1>
            <p className="text-base text-muted-foreground sm:text-lg">
              Enter any car to see turbo upgrades, big brakes, suspension, tuning, and aesthetic mods with pricing.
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
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Enter a car name (e.g. Nissan GT-R R35, Honda Civic Type R)"
                  className="h-12 w-full rounded-xl border border-input bg-background/60 pr-4 pl-12 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/40 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="redline-cta h-12 shrink-0 cursor-pointer rounded-xl px-6 font-display text-sm font-semibold tracking-wider uppercase"
              >
                Show Mods
              </button>
            </div>

            {error ? (
              <p role="alert" className="mt-2.5 px-1 text-sm text-primary">
                {error}
              </p>
            ) : null}

            <div className="mt-3 flex flex-wrap items-center gap-2 px-1">
              <span className="text-xs text-muted-foreground">Try:</span>
              {FEATURED_CARS.map((car) => (
                <button
                  key={car}
                  type="button"
                  onClick={() => selectCar(car)}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    guide.carName === car
                      ? "border-primary bg-primary/20 text-foreground"
                      : "border-border bg-secondary/60 text-muted-foreground hover:border-primary/60 hover:text-foreground"
                  }`}
                >
                  {car}
                </button>
              ))}
            </div>
          </form>
        </header>

        <section className="redline-glass mt-10 rounded-2xl p-6 sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <p className="font-mono text-xs tracking-wider text-primary uppercase">Selected Build</p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {guide.carName}
              </h2>
              <p className="text-sm text-muted-foreground">{guide.platformNote}</p>
            </div>

            <dl className="grid grid-cols-3 gap-4 border-t border-border pt-4 sm:border-t-0 sm:pt-0">
              <div>
                <dt className="text-xs text-muted-foreground">Stock</dt>
                <dd className="font-mono text-sm font-semibold text-foreground">{guide.stockOutput}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Potential</dt>
                <dd className="font-mono text-sm font-semibold text-primary">{guide.moddedPotential}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Full Build</dt>
                <dd className="font-mono text-sm font-semibold text-foreground">
                  {formatInr(allModsTotal)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5" role="tablist" aria-label="Modification category">
            {(
              [
                { id: "all", label: `All Mods (${guide.performance.length + guide.aesthetics.length})` },
                { id: "performance", label: `Performance (${guide.performance.length})` },
                { id: "aesthetic", label: `Aesthetics (${guide.aesthetics.length})` },
              ] as const
            ).map((tab) => (
              <button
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
              </button>
            ))}
          </div>
        </section>

        <div className="mt-10 space-y-12 pb-16">
          {view !== "aesthetic" ? (
            <ModSection
              title="Performance Modifications"
              subtitle="Turbo & forced induction, braking systems, exhaust, suspension, and ECU tuning."
              mods={guide.performance}
            />
          ) : null}

          {view !== "performance" ? (
            <ModSection
              title="Aesthetic Modifications"
              subtitle="Body kits, aero, forged wheels, lighting, and wraps to sharpen the car's stance."
              mods={guide.aesthetics}
            />
          ) : null}
        </div>
      </main>
    </div>
  );
}
