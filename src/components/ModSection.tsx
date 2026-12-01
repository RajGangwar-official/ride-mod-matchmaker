import { formatInr, toInrPrice, type CarModItem } from "@/data/carMods";

interface ModSectionProps {
  title: string;
  subtitle: string;
  mods: CarModItem[];
  currency?: "USD" | "INR";
}

export function ModSection({ title, subtitle, mods, currency = "USD" }: ModSectionProps) {
  const priceInr = (price: number) => currency === "INR" ? price : toInrPrice(price);
  const totalEstimate = mods.reduce((sum, item) => sum + priceInr(item.price), 0);

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
          {mods.length} mods · All items est.{" "}
          <span className="font-semibold text-foreground">{formatInr(totalEstimate)}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {mods.map((mod) => (
          <article key={mod.id} className="redline-mod-card flex flex-col justify-between gap-4 rounded-xl p-5">
            <div className="space-y-2">
              <span className="inline-block font-mono text-xs font-medium tracking-wider text-primary uppercase">
                {mod.category}
              </span>
              <h3 className="text-lg leading-snug font-semibold text-foreground">{mod.name}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{mod.impact}</p>
            </div>

            <div className="flex items-baseline justify-between border-t border-border pt-3">
              <span className="text-xs tracking-wider text-muted-foreground uppercase">Est. Price</span>
              <span className="font-mono text-xl font-semibold text-foreground">
                {formatInr(priceInr(mod.price))}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}