import WatchCard from "@/components/watch/WatchCard";

export default function FeaturedWatches() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-black/45">
            Featured Watches
          </p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
            Handpicked timepieces
          </h2>
        </div>

        <a
          href="#"
          className="text-sm font-medium text-black/60 transition hover:text-black"
        >
          View all watches
        </a>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
  <WatchCard
    brand="Rolex"
    model="Rolex Datejust"
    description="Stainless steel • Certified condition • Box & papers"
    price="$11,900"
  />

  <WatchCard
    brand="Omega"
    model="Speedmaster Moonwatch"
    description="Iconic chronograph • Excellent condition • Verified seller"
    price="$8,700"
  />

  <WatchCard
    brand="Cartier"
    model="Cartier Santos"
    description="Timeless design • Refined case • Premium presentation"
    price="$6,400"
  />
</div>
    </section>
  );
}