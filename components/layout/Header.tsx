"use client";

import { useEffect, useRef, useState } from "react";

type MenuType = "watches" | null;

export default function Header() {
  const [activeMenu, setActiveMenu] = useState<MenuType>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsSearchOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function toggleMenu(menu: MenuType) {
    setActiveMenu((current) => (current === menu ? null : menu));
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[90] border-b border-black/10 bg-[#f8f5f0]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5">
          <a
            href="#"
            className="shrink-0 text-2xl font-semibold tracking-[0.35em]"
          >
            SHEPARDS
          </a>

          <div className="relative hidden flex-1 md:flex" ref={searchRef}>
            <div className="w-full">
              <div className="flex w-full items-center rounded-full border border-black/10 bg-white px-5 py-3 shadow-sm">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="mr-3 h-5 w-5 text-black/40"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>

                <input
                  type="text"
                  placeholder="Search Rolex, Omega, Cartier..."
                  onFocus={() => setIsSearchOpen(true)}
                  className="w-full bg-transparent text-base outline-none placeholder:text-black/40"
                />
              </div>

              {isSearchOpen && (
                <div className="absolute left-0 right-0 top-[calc(100%+16px)] z-[80] rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
                  <div className="grid gap-6 md:grid-cols-3">
                    <div>
                      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-black/45">
                        Recent Searches
                      </p>

                      <div className="space-y-3 text-[15px] text-black/75">
                        <button
                          type="button"
                          className="block text-left transition hover:text-black"
                        >
                          Rolex Datejust
                        </button>
                        <button
                          type="button"
                          className="block text-left transition hover:text-black"
                        >
                          Omega Speedmaster
                        </button>
                        <button
                          type="button"
                          className="block text-left transition hover:text-black"
                        >
                          Cartier Santos
                        </button>
                      </div>
                    </div>

                    <div>
                      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-black/45">
                        Popular Brands
                      </p>

                      <div className="space-y-3 text-[15px] text-black/75">
                        <button
                          type="button"
                          className="block text-left transition hover:text-black"
                        >
                          Rolex
                        </button>
                        <button
                          type="button"
                          className="block text-left transition hover:text-black"
                        >
                          Omega
                        </button>
                        <button
                          type="button"
                          className="block text-left transition hover:text-black"
                        >
                          Patek Philippe
                        </button>
                        <button
                          type="button"
                          className="block text-left transition hover:text-black"
                        >
                          Cartier
                        </button>
                      </div>
                    </div>

                    <div>
                      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-black/45">
                        Quick Access
                      </p>

                      <div className="space-y-3 text-[15px] text-black/75">
                        <button
                          type="button"
                          className="block text-left transition hover:text-black"
                        >
                          Watches
                        </button>
                        <button
                          type="button"
                          className="block text-left transition hover:text-black"
                        >
                          New Arrivals
                        </button>
                        <button
                          type="button"
                          className="block text-left transition hover:text-black"
                        >
                          Brands
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-medium transition hover:bg-black hover:text-white"
            >
              Login
            </a>

            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              Create Account
            </a>
          </div>
        </div>

        <div className="relative z-10 border-t border-black/10">
          <div className="mx-auto flex max-w-7xl items-center gap-10 px-6 py-4 text-[15px] font-medium">
            <button
              type="button"
              onClick={() => toggleMenu("watches")}
              className={`relative pb-1 transition ${
                activeMenu === "watches"
                  ? "text-black"
                  : "text-black/65 hover:text-black"
              }`}
            >
              Buy Watches
              <span
                className={`absolute bottom-0 left-0 h-[1.5px] bg-black transition-all duration-300 ${
                  activeMenu === "watches" ? "w-full" : "w-0"
                }`}
              />
            </button>

            <a
              href="#"
              className="relative pb-1 text-black/65 transition hover:text-black"
            >
              Popular Categories
            </a>

            <a
              href="#"
              className="relative pb-1 text-black/65 transition hover:text-black"
            >
              New Arrivals
            </a>

            <a
              href="#"
              className="relative pb-1 text-black/65 transition hover:text-black"
            >
              Magazine
            </a>

            <a
              href="#"
              className="relative pb-1 text-black/65 transition hover:text-black"
            >
              FAQ
            </a>
          </div>
        </div>

        {activeMenu && (
          <div className="absolute left-0 right-0 top-full z-[100] border-t border-black/10 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
            <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 md:grid-cols-4">
              <div>
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-black/45">
                  Top Brands
                </p>
                <div className="space-y-3 text-[15px] text-black/75">
                  <a href="#" className="block hover:text-black">
                    Rolex
                  </a>
                  <a href="#" className="block hover:text-black">
                    Patek Philippe
                  </a>
                  <a href="#" className="block hover:text-black">
                    Audemars Piguet
                  </a>
                  <a href="#" className="block hover:text-black">
                    Omega
                  </a>
                  <a href="#" className="block hover:text-black">
                    Cartier
                  </a>
                </div>
              </div>

              <div>
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-black/45">
                  Popular Models
                </p>
                <div className="space-y-3 text-[15px] text-black/75">
                  <a href="#" className="block hover:text-black">
                    Rolex Submariner
                  </a>
                  <a href="#" className="block hover:text-black">
                    Rolex Datejust
                  </a>
                  <a href="#" className="block hover:text-black">
                    Omega Speedmaster
                  </a>
                  <a href="#" className="block hover:text-black">
                    Royal Oak
                  </a>
                  <a href="#" className="block hover:text-black">
                    Nautilus
                  </a>
                </div>
              </div>

              <div>
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-black/45">
                  Styles
                </p>
                <div className="space-y-3 text-[15px] text-black/75">
                  <a href="#" className="block hover:text-black">
                    Dress Watches
                  </a>
                  <a href="#" className="block hover:text-black">
                    Sports Watches
                  </a>
                  <a href="#" className="block hover:text-black">
                    Vintage Watches
                  </a>
                  <a href="#" className="block hover:text-black">
                    Gold Watches
                  </a>
                  <a href="#" className="block hover:text-black">
                    Collector Pieces
                  </a>
                </div>
              </div>

              <div className="rounded-[1.75rem] bg-[#f4eee4] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-black/45">
                  Featured Watch
                </p>
                <h3 className="mt-3 text-2xl font-semibold leading-snug">
                  Explore premium watches with clarity and trust
                </h3>
                <p className="mt-4 text-[15px] leading-7 text-black/65">
                  Browse iconic models, refined presentations, and premium
                  listings designed for confident watch buyers.
                </p>
                <a
                  href="#"
                  className="mt-6 inline-flex rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90"
                >
                  Explore Watches
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      <div className="h-[120px] md:h-[132px]" />
    </>
  );
}