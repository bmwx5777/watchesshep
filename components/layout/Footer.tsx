export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div>
          <p className="text-2xl font-semibold tracking-[0.35em]">SHEPARDS</p>
          <p className="mt-4 max-w-xs text-sm leading-7 text-black/60">
            A premium marketplace for luxury watches with a calm, trusted, and
            refined browsing experience.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-black/45">
            Shop
          </p>
          <div className="mt-4 space-y-3 text-sm text-black/70">
            <a href="#" className="block hover:text-black">
              Watches
            </a>
            <a href="#" className="block hover:text-black">
              Brands
            </a>
            <a href="#" className="block hover:text-black">
              New Arrivals
            </a>
            <a href="#" className="block hover:text-black">
              Collections
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-black/45">
            Support
          </p>
          <div className="mt-4 space-y-3 text-sm text-black/70">
            <a href="#" className="block hover:text-black">
              Help Center
            </a>
            <a href="#" className="block hover:text-black">
              Contact Us
            </a>
            <a href="#" className="block hover:text-black">
              Buyer Guide
            </a>
            <a href="#" className="block hover:text-black">
              Shipping & Returns
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-black/45">
            Company
          </p>
          <div className="mt-4 space-y-3 text-sm text-black/70">
            <a href="#" className="block hover:text-black">
              About Shepards
            </a>
            <a href="#" className="block hover:text-black">
              Privacy Policy
            </a>
            <a href="#" className="block hover:text-black">
              Terms of Service
            </a>
            <a href="#" className="block hover:text-black">
              Careers
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-black/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-5 text-sm text-black/50 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Shepards. All rights reserved.</p>
          <p>Luxury watch marketplace experience designed with clarity and trust.</p>
        </div>
      </div>
    </footer>
  );
}