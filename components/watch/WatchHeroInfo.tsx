type WatchHeroInfoProps = {
  brand: string;
  model: string;
  subtitle: string;
  price: string;
  shipping: string;
};

export default function WatchHeroInfo({
  brand,
  model,
  subtitle,
  price,
  shipping,
}: WatchHeroInfoProps) {
  return (
    <div className="space-y-6">
      <div className="mb-2 flex flex-wrap items-center gap-2 text-sm text-black/45">
        <a href="#" className="hover:text-black">
          Watches
        </a>
        <span>›</span>
        <a href="#" className="hover:text-black">
          {brand} watches
        </a>
        <span>›</span>
        <a href="#" className="hover:text-black">
          Carrera
        </a>
        <span>›</span>
        <span className="text-black/70">Heuer-02T</span>
      </div>

      <div className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-black/5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-[#efe7db] px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-black/70">
            Certified Listing
          </span>
          <span className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-black/60">
            Very Good
          </span>
          <span className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-black/60">
            Full Set
          </span>
        </div>

        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.32em] text-black/45">
          {brand}
        </p>

        <h1 className="mt-3 text-4xl font-semibold leading-tight md:text-[3.25rem]">
          {model}
        </h1>

        <p className="mt-4 text-xl text-black/75">{subtitle}</p>

        <div className="mt-6 flex flex-wrap gap-x-4 gap-y-3 text-sm text-black/65">
          <div className="inline-flex items-center gap-2">Used (Very good)</div>
          <div className="inline-flex items-center gap-2">Year 2018</div>
          <div className="inline-flex items-center gap-2">
            Original box & papers
          </div>
        </div>

        <div className="mt-8 rounded-[1.75rem] bg-[#f7f2ea] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
            Asking Price
          </p>

          <div className="mt-3 flex items-end justify-between gap-4">
            <div>
              <p className="text-4xl font-semibold">{price}</p>
              <p className="mt-2 text-sm text-black/60">{shipping}</p>
            </div>

            <div className="rounded-full bg-black px-3 py-1 text-xs font-medium text-white">
              US
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3 text-xs text-black/55">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-2">
              insured delivery
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-2">
              verified presentation
            </div>
          </div>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 rounded-[1.2rem] bg-black px-7 py-4 text-sm font-medium tracking-[0.08em] text-white shadow-[0_12px_30px_rgba(0,0,0,0.14)] transition hover:-translate-y-[1px] hover:shadow-[0_16px_38px_rgba(0,0,0,0.18)]"
          >
            Inquire Now
          </a>

          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 rounded-[1.2rem] border border-black/10 bg-white px-7 py-4 text-sm font-medium tracking-[0.08em] text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] transition hover:-translate-y-[1px] hover:border-black/20 hover:bg-[#f5efe6]"
          >
            Make an Offer
          </a>
        </div>
      </div>

      <div className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-full bg-[#f3ede4]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
            >
              <path d="M12 3l7 4v5c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V7l7-4z" />
              <path d="m9.5 12 1.7 1.7 3.8-4.2" />
            </svg>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-lg font-semibold">Buyer Protection</h2>
              <span className="rounded-full bg-[#efe7db] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-black/60">
                Trusted Purchase Flow
              </span>
            </div>

            <p className="mt-3 text-sm leading-7 text-black/65">
              Your purchase is supported by transparent listing details, trusted
              seller presentation, and a calm premium buying experience.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[1.25rem] bg-[#faf7f2] px-4 py-3 text-sm text-black/65">
                Clear presentation
              </div>
              <div className="rounded-[1.25rem] bg-[#faf7f2] px-4 py-3 text-sm text-black/65">
                Premium seller profile
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}