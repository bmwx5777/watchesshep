import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const watches = [
  {
    slug: "rolex-datejust",
    brand: "Rolex",
    model: "Rolex Datejust",
    description: "Stainless steel • Certified condition • Box & papers",
    price: "$11,900",
  },
  {
    slug: "omega-speedmaster-moonwatch",
    brand: "Omega",
    model: "Speedmaster Moonwatch",
    description: "Iconic chronograph • Excellent condition • Verified seller",
    price: "$8,700",
  },
  {
    slug: "cartier-santos",
    brand: "Cartier",
    model: "Cartier Santos",
    description: "Timeless design • Refined case • Premium presentation",
    price: "$6,400",
  },
];

export default function WatchesPage() {
  return (
    <main className="min-h-screen bg-[#f8f5f0] text-[#111111]">
      <Header />

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-black/45">
            Buy Watches
          </p>
          <h1 className="mt-3 text-4xl font-semibold md:text-5xl">
            Luxury watches
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-black/65">
            Explore curated timepieces from trusted dealers and verified sellers.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
            <h2 className="text-lg font-semibold">Filters</h2>

            <div className="mt-6 space-y-6">
              <div>
                <p className="text-sm font-medium text-black/80">Brand</p>
                <div className="mt-3 space-y-2 text-sm text-black/65">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Rolex
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Omega
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Cartier
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Patek Philippe
                  </label>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-black/80">Price</p>
                <div className="mt-3 space-y-2 text-sm text-black/65">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Under €5,000
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Under €10,000
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Under €20,000
                  </label>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-black/80">Condition</p>
                <div className="mt-3 space-y-2 text-sm text-black/65">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    New
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Pre-Owned
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Certified Pre-Owned
                  </label>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-black/80">Location</p>
                <div className="mt-3 space-y-2 text-sm text-black/65">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Germany
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    Switzerland
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    UAE
                  </label>
                </div>
              </div>
            </div>
          </aside>

          <div>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-black/60">{watches.length} watches found</p>

              <select className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm outline-none">
                <option>Newest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              <div className="overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-black/5">
                <div className="h-72 bg-[#eee8de]" />
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-black/45">
                    {watches[0].brand}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold">
                    {watches[0].model}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-black/65">
                    {watches[0].description}
                  </p>
                  <div className="mt-6 flex items-center justify-between">
                    <p className="text-xl font-semibold">{watches[0].price}</p>
                    <a
                      href={`/watches/${watches[0].slug}`}
                      className="rounded-full border border-black/10 px-4 py-2 text-sm font-medium transition hover:bg-black hover:text-white"
                    >
                      View Watch
                    </a>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-black/5">
                <div className="h-72 bg-[#f2ece2]" />
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-black/45">
                    {watches[1].brand}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold">
                    {watches[1].model}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-black/65">
                    {watches[1].description}
                  </p>
                  <div className="mt-6 flex items-center justify-between">
                    <p className="text-xl font-semibold">{watches[1].price}</p>
                    <a
                      href={`/watches/${watches[1].slug}`}
                      className="rounded-full border border-black/10 px-4 py-2 text-sm font-medium transition hover:bg-black hover:text-white"
                    >
                      View Watch
                    </a>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-black/5">
                <div className="h-72 bg-[#ede4d6]" />
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-black/45">
                    Cartier
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold">
                    Cartier Santos
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-black/65">
                    Timeless design • Refined case • Premium presentation
                  </p>
                  <div className="mt-6 flex items-center justify-between">
                    <p className="text-xl font-semibold">$6,400</p>
                    <a
                      href="/watches/cartier-santos"
                      className="rounded-full border border-black/10 px-4 py-2 text-sm font-medium transition hover:bg-black hover:text-white"
                    >
                      View Watch
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}