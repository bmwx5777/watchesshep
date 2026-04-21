export default function HeroSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
      <div className="flex flex-col justify-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-black/50">
          Luxury Watch Marketplace
        </p>

        <h1 className="max-w-2xl text-4xl font-semibold leading-tight md:text-6xl">
          Timeless watches.
          <br />
          Curated for confident buyers.
        </h1>

        <p className="mt-6 max-w-xl text-base leading-8 text-black/65 md:text-lg">
          Discover authentic luxury watches on Shepards — a refined destination
          focused on iconic brands, trusted listings, and a calm premium
          browsing experience.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#"
            className="rounded-full bg-black px-6 py-3 text-sm font-medium text-white hover:opacity-90"
          >
            Browse Watches
          </a>
          <a
            href="#"
            className="rounded-full border border-black/15 bg-white px-6 py-3 text-sm font-medium hover:bg-black hover:text-white"
          >
            Explore Brands
          </a>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
          <div className="mb-16 rounded-[1.5rem] bg-[#f1ede7] p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-black/45">
              Featured Watch
            </p>
            <h3 className="mt-3 text-2xl font-semibold">Rolex Submariner</h3>
            <p className="mt-2 text-sm text-black/60">
              Certified condition • Box & papers included
            </p>
          </div>
          <p className="text-sm text-black/50">Starting from</p>
          <p className="mt-1 text-2xl font-semibold">$12,500</p>
        </div>

        <div className="rounded-[2rem] bg-black p-6 text-white shadow-sm">
          <div className="mb-16 rounded-[1.5rem] bg-white/10 p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-white/60">
              Collector Pick
            </p>
            <h3 className="mt-3 text-2xl font-semibold">Omega Speedmaster</h3>
            <p className="mt-2 text-sm text-white/70">
              Iconic model • Verified premium listing
            </p>
          </div>
          <p className="text-sm text-white/60">Premium listing</p>
          <p className="mt-1 text-2xl font-semibold">$9,800</p>
        </div>

        <div className="rounded-[2rem] bg-[#efe7db] p-6 shadow-sm md:col-span-2">
          <p className="text-sm uppercase tracking-[0.25em] text-black/50">
            Coming Soon
          </p>
          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="text-3xl font-semibold">
                Handbags and jewelry will join Shepards later
              </h3>
              <p className="mt-3 max-w-2xl text-black/65">
                Shepards launches with a clear focus on luxury watches. Future
                categories like handbags and jewelry will follow in a curated,
                premium format.
              </p>
            </div>

            <a
              href="#"
              className="inline-flex rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90"
            >
              Join the Waitlist
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}