import { brands } from "@/data/catalog";

export default function Brands() {
  const loop = [...brands, ...brands];

  return (
    <div className="overflow-hidden border-y border-border bg-background-alt py-5">
      <div className="ticker-track flex w-max gap-16">
        {loop.map((brand, i) => (
          <span
            key={`${brand}-${i}`}
            className="font-display whitespace-nowrap text-lg font-semibold uppercase tracking-wide text-foreground-muted"
          >
            {brand}
          </span>
        ))}
      </div>
    </div>
  );
}
