export default function TrustSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-10">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-black/45">
            Why Shepards
          </p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
            A calmer, more trusted way to buy luxury watches
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-[1.5rem] bg-[#f8f5f0] p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">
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
            <h3 className="text-xl font-semibold">Authenticity First</h3>
            <p className="mt-3 text-sm leading-7 text-black/65">
              Every watch listing is presented with clarity, condition details,
              and a premium standard that supports confident buying.
            </p>
          </div>

          <div className="rounded-[1.5rem] bg-[#f8f5f0] p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M20 21a8 8 0 0 0-16 0" />
                <path d="M17 11.5 19 13.5 22 10.5" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold">Trusted Sellers</h3>
            <p className="mt-3 text-sm leading-7 text-black/65">
              Shepards is built for quality over noise, helping buyers discover
              premium timepieces from sellers they can feel good about.
            </p>
          </div>

          <div className="rounded-[1.5rem] bg-[#f8f5f0] p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5"
              >
                <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold">Premium Support</h3>
            <p className="mt-3 text-sm leading-7 text-black/65">
              Clear guidance, simple navigation, and calm premium support help
              make every step easier for serious watch buyers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}