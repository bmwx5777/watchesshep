"use client";

import { useRef, useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const images = [
  "/watches/1.jpg",
  "/watches/2.jpg",
  "/watches/3.jpg",
  "/watches/4.jpg",
  "/watches/5.jpg",
  "/watches/6.jpg",
  "/watches/7.jpg",
];


const relatedWatches = [
  {
    image: "/watches/1.jpg",
    brand: "Rolex",
    model: "Rolex Yacht-Master 42",
    subtitle: "Like new 2019 Yacht-Master 42 White Gold",
    price: "$28,995",
    shipping: "+ $449 for shipping",
    country: "US",
    certified: true,
  },
  {
    image: "/watches/2.jpg",
    brand: "Rolex",
    model: "Rolex Yacht-Master 42",
    subtitle: "Unworn 2025 / 226659-0002",
    price: "$39,209",
    shipping: "+ $499 for shipping",
    country: "US",
    certified: false,
  },
  {
    image: "/watches/3.jpg",
    brand: "Rolex",
    model: "Rolex Yacht-Master 42",
    subtitle: "In Stock 2023 Yacht-Master Black Dial",
    price: "$31,995",
    shipping: "+ $175 for shipping",
    country: "US",
    certified: false,
  },
  {
    image: "/watches/4.jpg",
    brand: "Rolex",
    model: "Rolex Yacht-Master 42",
    subtitle: "Black Dial Solid 18kt White Gold",
    price: "$29,895",
    shipping: "+ $150 for shipping",
    country: "US",
    certified: true,
  },
];

const recommendedWatches = [
  {
    image: "/watches/5.jpg",
    brand: "Ulysse Nardin",
    model: "Ulysse Nardin Freak",
    subtitle: "Rose Gold Limited Edition",
    price: "$99,999",
    shipping: "+ $299 for shipping",
    country: "US",
    certified: false,
  },
  {
    image: "/watches/6.jpg",
    brand: "TAG Heuer",
    model: "Carrera Heuer-02T",
    subtitle: "Calibre Heuer02T COSC Full Set",
    price: "$10,495",
    shipping: "+ $250 for shipping",
    country: "US",
    certified: false,
  },
  {
    image: "/watches/7.jpg",
    brand: "Ulysse Nardin",
    model: "Freak One Ops",
    subtitle: "Titanium 44mm",
    price: "$55,000",
    shipping: "+ $99 for shipping",
    country: "US",
    certified: false,
  },
  {
    image: "/watches/5.jpg",
    brand: "Ulysse Nardin",
    model: "Hourstriker",
    subtitle: "Platinum Limited Edition",
    price: "$150,000",
    shipping: "+ $185 for shipping",
    country: "US",
    certified: false,
  },
];

const faqItems = [
  {
    question: "I have found a watch I would like to buy. How should I proceed?",
    answer:
      "Review the listing details carefully, compare the condition and scope of delivery, and contact the seller directly through Shepards to confirm availability, shipping, and any final questions before proceeding.",
  },
  {
    question: "I would like to negotiate a price with the seller. What should I do?",
    answer:
      "Use the Make an Offer flow or contact the seller directly with a clear and respectful proposal. Serious buyers usually receive faster responses when their request is specific and well-informed.",
  },
  {
    question: "How do I know if the watch is authentic?",
    answer:
      "Shepards is designed around transparent seller presentation, detailed listings, and trusted dealer profiles. Buyers should always review condition notes, set completeness, and seller credibility before purchase.",
  },
  {
    question: "Does the watch include box and papers?",
    answer:
      "That depends on the specific listing. Always review the scope of delivery in the details section, where the seller states whether original box, papers, or accessories are included.",
  },
  {
    question: "How is shipping handled?",
    answer:
      "Most premium listings are shipped insured and tracked. Delivery timing depends on seller location, export requirements, and destination country.",
  },
];

const detailTabs = [
  { id: "basic", label: "Basic Info" },
  { id: "condition", label: "Condition" },
  { id: "delivery", label: "Scope of Delivery" },
  { id: "case", label: "Case" },
  { id: "bracelet", label: "Bracelet" },
] as const;

const detailContent = {
  basic: [
    ["Brand", "TAG Heuer"],
    ["Model", "Carrera Heuer-02T"],
    ["Reference", "CAR5A8Y.FC6377"],
    ["Year of production", "2018"],
    ["Movement", "Automatic"],
    ["Location", "United States"],
  ],
  condition: [
    ["Condition", "Used (Very good)"],
    ["Visual impression", "Strong overall presentation"],
    ["Wear", "Minor visible signs of use"],
    ["Authenticity", "Seller presented as authentic"],
    ["Presentation", "Premium listing standard"],
  ],
  delivery: [
    ["Scope of delivery", "Original box, original papers"],
    ["Shipping", "Insured shipping"],
    ["Availability", "Item is in stock"],
    ["Seller type", "Professional dealer"],
    ["Region", "United States"],
  ],
  case: [
    ["Case material", "Titanium"],
    ["Dial", "Skeleton dial"],
    ["Crystal", "Sapphire crystal"],
    ["Style", "Contemporary sports-luxury"],
    ["Visual identity", "Architectural open-work display"],
  ],
  bracelet: [
    ["Bracelet / Strap", "Black strap"],
    ["Style", "Sport strap"],
    ["Color", "Black"],
    ["Comfort", "Balanced for daily wear"],
    ["Look", "Modern performance profile"],
  ],
} as const;

const detailDescriptions = {
  basic:
    "A clear technical overview of the watch, including brand, model, reference, movement, and production year.",
  condition:
    "This listing is presented in very good condition with strong overall appearance and a premium seller presentation.",
  delivery:
    "The watch is offered as a complete premium listing with original box and papers, along with insured shipping preparation.",
  case:
    "The case and dial architecture define the visual identity of this watch, combining a bold skeletonized display with a contemporary case profile.",
  bracelet:
    "The black strap complements the watch’s modern sports-luxury look and supports strong wrist presence.",
} as const;

function RelatedWatchCard({
  image,
  brand,
  model,
  subtitle,
  price,
  shipping,
  country,
  certified,
}: {
  image: string;
  brand: string;
  model: string;
  subtitle: string;
  price: string;
  shipping: string;
  country: string;
  certified: boolean;
}) {
  return (
    <div className="group">
      <div className="relative overflow-hidden rounded-[1.6rem] bg-white shadow-sm ring-1 ring-black/5">
        <img
          src={image}
          alt={model}
          className="h-72 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />

        <button
          type="button"
          className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 shadow-sm transition hover:scale-[1.03]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-5 w-5"
          >
            <path d="m12 21-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.18L12 21Z" />
          </svg>
        </button>
      </div>

      <div className="px-1 pt-4">
        <p className="text-lg font-semibold">{model}</p>
        <p className="mt-1 line-clamp-2 text-sm leading-6 text-black/65">
          {subtitle}
        </p>

        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-2xl font-semibold">{price}</p>
            <p className="mt-1 text-sm text-black/55">{shipping}</p>
          </div>

          <div className="pt-1 text-right">
            <div className="inline-flex items-center gap-1 text-sm text-black/75">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-4 w-4"
              >
                <path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10z" />
                <circle cx="12" cy="11" r="2.5" />
              </svg>
              {country}
            </div>
          </div>
        </div>

        {certified && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#f3ede4] px-3 py-2 text-xs font-medium text-black/70">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-4 w-4"
            >
              <path d="M12 3l7 4v5c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V7l7-4z" />
              <path d="m9.5 12 1.7 1.7 3.8-4.2" />
            </svg>
            Certified included
          </div>
        )}
      </div>
    </div>
  );
}

export default function WatchDetailPage() {
  const [currentImage, setCurrentImage] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const [lensPosition, setLensPosition] = useState({ x: 50, y: 50 });
  const [isLoadingMoreReviews, setIsLoadingMoreReviews] = useState(false);
  const [activeDetailTab, setActiveDetailTab] = useState<
    "basic" | "condition" | "delivery" | "case" | "bracelet"
  >("basic");

  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const [thumbStart, setThumbStart] = useState(0);
  const [lightboxThumbStart, setLightboxThumbStart] = useState(0);

  const [isLightboxZoomed, setIsLightboxZoomed] = useState(false);
  const [lightboxZoomPosition, setLightboxZoomPosition] = useState({
    x: 50,
    y: 50,
  });
  const [lightboxLensPosition, setLightboxLensPosition] = useState({
    x: 50,
    y: 50,
  });

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [chatMessage, setChatMessage] = useState("");

  const imageRef = useRef<HTMLDivElement | null>(null);
  const lightboxImageRef = useRef<HTMLDivElement | null>(null);

  const [showMoreSellerReviews, setShowMoreSellerReviews] = useState(false);

  const sellerReviewHighlights = [
    {
      initials: "JN",
      rating: "5.0",
      name: "Jeff N.",
      meta: "US, February 20, 2026",
      text: "Excellent communication, quick shipping, and the watch arrived exactly as presented. A smooth and highly professional buying experience.",
    },
    {
      initials: "DM",
      rating: "5.0",
      name: "Dan M.",
      meta: "US, February 25, 2026",
      text: "Dealer was responsive and transparent throughout. Shipping was fast and the overall presentation felt premium from start to finish.",
    },
    {
      initials: "PS",
      rating: "5.0",
      name: "Peter S.",
      meta: "US, January 27, 2026",
      text: "Great experience overall — fast communication, reliable shipping, and the watch matched the listing perfectly.",
    },
    {
      initials: "AM",
      rating: "4.9",
      name: "Alex M.",
      meta: "US, January 12, 2026",
      text: "Very professional seller. Questions were answered quickly and the packaging and delivery standard felt premium.",
    },
  ];

  function handleToggleSellerReviews() {
    if (showMoreSellerReviews) {
      setShowMoreSellerReviews(false);
      return;
    }

    setIsLoadingMoreReviews(true);

    setTimeout(() => {
      setShowMoreSellerReviews(true);
      setIsLoadingMoreReviews(false);
    }, 650);
  }

  function goPrev() {
    setCurrentImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }

  function goNext() {
    setCurrentImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }

  function goThumbPrev() {
    setThumbStart((prev) => Math.max(prev - 1, 0));
  }

  function goThumbNext() {
    setThumbStart((prev) => Math.min(prev + 1, Math.max(images.length - 5, 0)));
  }

  function goLightboxThumbPrev() {
    setLightboxThumbStart((prev) => Math.max(prev - 1, 0));
  }

  function goLightboxThumbNext() {
    setLightboxThumbStart((prev) =>
      Math.min(prev + 1, Math.max(images.length - 6, 0))
    );
  }

  function handleZoomMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!imageRef.current) return;

    const rect = imageRef.current.getBoundingClientRect();

    const percentX = ((e.clientX - rect.left) / rect.width) * 100;
    const percentY = ((e.clientY - rect.top) / rect.height) * 100;

    const pixelX = e.clientX - rect.left;
    const pixelY = e.clientY - rect.top;

    setZoomPosition({ x: percentX, y: percentY });
    setLensPosition({ x: pixelX, y: pixelY });
  }

  function handleLightboxZoomMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!lightboxImageRef.current) return;

    const rect = lightboxImageRef.current.getBoundingClientRect();

    const percentX = ((e.clientX - rect.left) / rect.width) * 100;
    const percentY = ((e.clientY - rect.top) / rect.height) * 100;

    const pixelX = e.clientX - rect.left;
    const pixelY = e.clientY - rect.top;

    setLightboxZoomPosition({ x: percentX, y: percentY });
    setLightboxLensPosition({ x: pixelX, y: pixelY });
  }

  return (
    <main className="min-h-screen bg-[#f8f5f0] text-[#111111]">
      <Header />

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <div
              ref={imageRef}
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleZoomMove}
              className="relative overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-black/5"
            >
              <img
                src={images[currentImage]}
                alt="Watch image"
                onClick={() => setIsLightboxOpen(true)}
                className={`h-[560px] w-full cursor-zoom-in object-cover transition duration-200 ${isZoomed ? "scale-[1.05]" : "scale-100"
                  }`}
                style={{
                  transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                }}
              />

              {isZoomed && (
                <div
                  className="pointer-events-none absolute h-[340px] w-[340px] overflow-hidden rounded-[2rem] border border-white/50 bg-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-[2px]"
                  style={{
                    left: lensPosition.x,
                    top: lensPosition.y,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <img
                    src={images[currentImage]}
                    alt="Zoomed watch"
                    className="h-full w-full object-cover scale-[2.4]"
                    style={{
                      transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                    }}
                  />
                </div>
              )}

              <button
                type="button"
                onClick={goPrev}
                className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-2xl border border-black/10 bg-white/95 shadow-[0_10px_30px_rgba(0,0,0,0.14)] transition hover:scale-[1.02]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <button
                type="button"
                onClick={goNext}
                className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-2xl border border-black/10 bg-white/95 shadow-[0_10px_30px_rgba(0,0,0,0.14)] transition hover:scale-[1.02]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>

              <div className="absolute right-4 top-4 flex flex-col gap-3 rounded-[1.5rem] bg-white/85 p-2 shadow-[0_12px_30px_rgba(0,0,0,0.12)] backdrop-blur">
                <button
                  type="button"
                  onClick={() => setIsChatOpen((prev) => !prev)}
                  className={`flex h-11 w-11 items-center justify-center rounded-full border border-black/10 transition ${isChatOpen
                    ? "bg-black text-white"
                    : "bg-white hover:bg-[#f6f1e8]"
                    }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                  >
                    <path d="M8 10h8" />
                    <path d="M8 14h5" />
                    <path d="M21 12c0 4.418-4.03 8-9 8a9.73 9.73 0 0 1-4-.83L3 21l1.38-3.45C3.5 16.1 3 14.6 3 13c0-4.418 4.03-8 9-8s9 3.582 9 8Z" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={() => setIsWishlisted((prev) => !prev)}
                  className={`flex h-11 w-11 items-center justify-center rounded-full border border-black/10 transition ${isWishlisted
                    ? "bg-[#fff1f1] text-red-500"
                    : "bg-white hover:bg-[#f6f1e8]"
                    }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill={isWishlisted ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                  >
                    <path d="m12 21-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.18L12 21Z" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={() => setIsShareOpen(true)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white transition hover:bg-[#f6f1e8]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                  >
                    <circle cx="18" cy="5" r="3" />
                    <circle cx="6" cy="12" r="3" />
                    <circle cx="18" cy="19" r="3" />
                    <path d="M8.6 13.5 15.4 17.5" />
                    <path d="M15.4 6.5 8.6 10.5" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (thumbStart === 0) return;
                  goThumbPrev();
                }}
                aria-disabled={thumbStart === 0}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm transition ${thumbStart === 0 ? "cursor-not-allowed opacity-40" : ""
                  }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <div className="grid flex-1 grid-cols-5 gap-3">
                {images.slice(thumbStart, thumbStart + 5).map((image, localIndex) => {
                  const realIndex = thumbStart + localIndex;

                  return (
                    <button
                      key={image}
                      type="button"
                      onClick={() => setCurrentImage(realIndex)}
                      className={`overflow-hidden rounded-[1.25rem] transition ${currentImage === realIndex
                        ? "ring-2 ring-black/70"
                        : "opacity-80 hover:opacity-100"
                        }`}
                    >
                      <img
                        src={image}
                        alt={`Thumbnail ${realIndex + 1}`}
                        className="h-24 w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (thumbStart >= images.length - 5) return;
                  goThumbNext();
                }}
                aria-disabled={thumbStart >= images.length - 5}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-black/10 bg-white shadow-sm transition ${thumbStart >= images.length - 5
                  ? "cursor-not-allowed opacity-40"
                  : ""
                  }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
                    Seller
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold">NY Watch Market</h2>
                  <p className="mt-2 text-sm text-black/60">Professional dealer</p>
                </div>

                <div className="rounded-full bg-[#f3ede4] px-3 py-1 text-xs font-medium">
                  US
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-[1.25rem] bg-[#faf7f2] p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-black/40">
                    Availability
                  </p>
                  <p className="mt-2 text-sm font-medium">Item is in stock</p>
                </div>

                <div className="rounded-[1.25rem] bg-[#faf7f2] p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-black/40">
                    Delivery
                  </p>
                  <p className="mt-2 text-sm font-medium">3–8 business days</p>
                </div>

                <div className="rounded-[1.25rem] bg-[#faf7f2] p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-black/40">
                    Rating
                  </p>
                  <p className="mt-2 text-sm font-medium">4.7 · 108 reviews</p>
                </div>

                <div className="rounded-[1.25rem] bg-[#faf7f2] p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-black/40">
                    Region
                  </p>
                  <p className="mt-2 text-sm font-medium">United States</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="mb-2 flex flex-wrap items-center gap-2 text-sm text-black/45">
              <a href="/watches" className="hover:text-black">
                Watches
              </a>
              <span>›</span>
              <a href="/watches" className="hover:text-black">
                TAG Heuer watches
              </a>
              <span>›</span>
              <a href="/watches" className="hover:text-black">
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
                TAG Heuer
              </p>

              <h1 className="mt-3 text-4xl font-semibold leading-tight md:text-[3.25rem]">
                TAG Heuer Carrera
                <br />
                Heuer-02T
              </h1>

              <p className="mt-4 text-xl text-black/75">
                Calibre Heuer02T COSC Full Set
              </p>

              <div className="mt-6 flex flex-wrap gap-x-4 gap-y-3 text-sm text-black/65">
                <div className="inline-flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-4 w-4"
                  >
                    <path d="M7 3h10" />
                    <path d="M9 3v4" />
                    <path d="M15 3v4" />
                    <rect x="6" y="7" width="12" height="14" rx="4" />
                  </svg>
                  Used (Very good)
                </div>

                <div className="inline-flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-4 w-4"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  Year 2018
                </div>

                <div className="inline-flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-4 w-4"
                  >
                    <path d="M5 7h14" />
                    <path d="M7 12h10" />
                    <path d="M9 17h6" />
                  </svg>
                  Original box & papers
                </div>
              </div>

              <div className="mt-8 rounded-[1.75rem] bg-[#f7f2ea] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
                  Asking Price
                </p>

                <div className="mt-3 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-4xl font-semibold">$10,495</p>
                    <p className="mt-2 text-sm text-black/60">
                      + $250 insured shipping to Romania
                    </p>
                  </div>

                  <div className="rounded-full bg-black px-3 py-1 text-xs font-medium text-white">
                    US
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-2 rounded-[1rem] border border-black/10 bg-white px-3 py-2">
                    <img src="/payments/visa.svg" alt="Visa" className="h-5 w-auto" />
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-[1rem] border border-black/10 bg-white px-3 py-2">
                    <img src="/payments/mastercard.svg" alt="Mastercard" className="h-5 w-auto" />
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-[1rem] border border-black/10 bg-white px-3 py-2">
                    <img src="/payments/btc.svg" alt="Bitcoin" className="h-5 w-auto" />
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3 text-xs text-black/55">
                  <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-4 w-4"
                    >
                      <path d="M3 7h18" />
                      <path d="M6 12h12" />
                      <path d="M9 17h6" />
                    </svg>
                    insured delivery
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-4 w-4"
                    >
                      <path d="M12 3l7 4v5c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V7l7-4z" />
                      <path d="m9.5 12 1.7 1.7 3.8-4.2" />
                    </svg>
                    verified presentation
                  </div>
                </div>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 rounded-[1.2rem] bg-black px-7 py-4 text-sm font-medium tracking-[0.08em] text-white shadow-[0_12px_30px_rgba(0,0,0,0.14)] transition hover:-translate-y-[1px] hover:shadow-[0_16px_38px_rgba(0,0,0,0.18)]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-4 w-4"
                  >
                    <path d="M8 10h8" />
                    <path d="M8 14h5" />
                    <path d="M21 12c0 4.418-4.03 8-9 8a9.73 9.73 0 0 1-4-.83L3 21l1.38-3.45C3.5 16.1 3 14.6 3 13c0-4.418 4.03-8 9-8s9 3.582 9 8Z" />
                  </svg>
                  Inquire Now
                </a>

                <a
                  href="#"
                  className="inline-flex items-center justify-center gap-2 rounded-[1.2rem] border border-black/10 bg-white px-7 py-4 text-sm font-medium tracking-[0.08em] text-black shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] transition hover:-translate-y-[1px] hover:border-black/20 hover:bg-[#f5efe6]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-4 w-4"
                  >
                    <path d="M12 5v14" />
                    <path d="M5 12h14" />
                  </svg>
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
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-[2.25rem] bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-10">
          <div className="mb-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-black/45">
                Watch Details
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight md:text-5xl">
                Technical details &
                <br />
                presentation
              </h2>
            </div>

            <p className="max-w-2xl text-sm leading-8 text-black/60 md:text-[15px]">
              A refined overview of condition, specifications, scope of delivery, and
              seller presentation — designed to help buyers evaluate the piece with
              clarity and confidence.
            </p>
          </div>

          <div className="mb-10 flex flex-wrap gap-3 border-b border-black/10 pb-5">
            {detailTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveDetailTab(tab.id)}
                className={`rounded-full px-4 py-2.5 text-sm font-medium transition ${activeDetailTab === tab.id
                  ? "bg-black text-white shadow-sm"
                  : "bg-transparent text-black/55 hover:bg-[#f5efe6] hover:text-black"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid gap-10 xl:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-8">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-2xl font-semibold">Specifications</h3>
                  <span className="rounded-full bg-[#efe7db] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-black/60">
                    {detailTabs.find((tab) => tab.id === activeDetailTab)?.label}
                  </span>
                </div>

                <div className="mt-6 overflow-hidden rounded-[1.75rem] border border-black/8 bg-[#fcfaf7]">
                  <div className="divide-y divide-black/10">
                    {detailContent[activeDetailTab].map(([label, value]) => (
                      <div
                        key={label}
                        className="grid gap-3 px-5 py-4 transition hover:bg-white sm:grid-cols-[220px_1fr] sm:px-6"
                      >
                        <p className="text-sm font-medium text-black/45">{label}</p>
                        <p className="text-sm font-medium text-black/85">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold">Quick Highlights</h3>

                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-[1.5rem] bg-[#faf7f2] p-5 transition hover:-translate-y-[1px] hover:shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/40">
                      Condition
                    </p>
                    <p className="mt-3 text-lg font-semibold">Very good</p>
                    <p className="mt-2 text-sm leading-6 text-black/60">
                      Strong visual presentation with refined overall appearance.
                    </p>
                  </div>

                  <div className="rounded-[1.5rem] bg-[#faf7f2] p-5 transition hover:-translate-y-[1px] hover:shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/40">
                      Included
                    </p>
                    <p className="mt-3 text-lg font-semibold">Full set</p>
                    <p className="mt-2 text-sm leading-6 text-black/60">
                      Original box and papers included with the listing.
                    </p>
                  </div>

                  <div className="rounded-[1.5rem] bg-[#faf7f2] p-5 transition hover:-translate-y-[1px] hover:shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/40">
                      Delivery
                    </p>
                    <p className="mt-3 text-lg font-semibold">Insured shipping</p>
                    <p className="mt-2 text-sm leading-6 text-black/60">
                      Professionally prepared with tracked premium delivery.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-2xl font-semibold">Description</h3>
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-black/40">
                    Editorial overview
                  </span>
                </div>

                <div className="mt-6 rounded-[1.75rem] bg-[#faf7f2] p-6 md:p-7">
                  <p className="text-sm leading-8 text-black/68 md:text-[15px]">
                    {detailDescriptions[activeDetailTab]}
                  </p>

                  <div className="mt-6 space-y-5 text-sm leading-8 text-black/68 md:text-[15px]">
                    <p>
                      This TAG Heuer Carrera Heuer-02T combines technical watchmaking,
                      a bold skeletonized design, and a contemporary sports-luxury
                      aesthetic that stands out immediately on the wrist.
                    </p>

                    <p>
                      The piece is presented in very good condition and comes with
                      original box and papers. Its architectural dial layout, dark case
                      presence, and high-performance visual language make it especially
                      appealing to buyers looking for a modern collector statement.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold">Included in this listing</h3>

                <div className="mt-5 rounded-[1.75rem] border border-black/8 p-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[
                      "Original presentation box",
                      "Original papers",
                      "Seller-backed presentation",
                      "Insured shipping preparation",
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#efe7db]">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            className="h-3.5 w-3.5"
                          >
                            <path d="m5 12 4 4L19 6" />
                          </svg>
                        </div>
                        <p className="text-sm leading-6 text-black/75">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-[1.9rem] bg-[#efe7db] p-6 md:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-black/45">
                  Buying Guidance
                </p>
                <h3 className="mt-3 text-2xl font-semibold leading-snug">
                  Evaluate the piece through condition, set completeness, and seller presentation
                </h3>
                <p className="mt-4 text-sm leading-7 text-black/65">
                  For serious buyers, the strongest indicators are clear condition
                  presentation, complete accessories, and a dealer profile that feels
                  transparent and consistent.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {isChatOpen && (
        <div className="fixed bottom-6 right-6 z-[115] w-full max-w-sm rounded-[1.75rem] border border-black/10 bg-[#f8f5f0] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.18)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
                Shepards Chat
              </p>
              <h3 className="mt-2 text-xl font-semibold">Message the seller</h3>
            </div>

            <button
              type="button"
              onClick={() => setIsChatOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white transition hover:bg-[#f1eadf]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-4 w-4"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>

          <p className="mt-3 text-sm leading-6 text-black/60">
            Ask about condition, box & papers, shipping or request more photos.
          </p>

          <div className="mt-5 rounded-[1.25rem] border border-black/10 bg-white p-3">
            <textarea
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              placeholder="Write your message..."
              className="h-28 w-full resize-none bg-transparent text-sm outline-none placeholder:text-black/35"
            />
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setChatMessage("")}
              className="inline-flex items-center justify-center rounded-[1rem] border border-black/10 bg-white px-4 py-3 text-sm font-medium transition hover:bg-[#f1eadf]"
            >
              Clear
            </button>

            <button
              type="button"
              className="inline-flex flex-1 items-center justify-center rounded-[1rem] bg-black px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              Send Message
            </button>
          </div>
        </div>
      )}

      {isShareOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/35 px-4 backdrop-blur-[2px]">
          <div className="w-full max-w-xl rounded-[2rem] bg-[#f8f5f0] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.25)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-3xl font-semibold">Share this listing</h2>
                <p className="mt-2 text-sm text-black/55">
                  Send this watch to someone or copy the listing link.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsShareOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white transition hover:bg-[#f1eadf]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">
              <button
                type="button"
                className="rounded-[1.1rem] bg-[#3b5998] px-4 py-4 text-sm font-medium text-white transition hover:opacity-90"
              >
                Facebook
              </button>

              <button
                type="button"
                className="rounded-[1.1rem] bg-black px-4 py-4 text-sm font-medium text-white transition hover:opacity-90"
              >
                X
              </button>

              <button
                type="button"
                className="rounded-[1.1rem] border border-black/10 bg-white px-4 py-4 text-sm font-medium text-black transition hover:bg-[#f1eadf]"
              >
                Email
              </button>
            </div>

            <div className="mt-8">
              <p className="mb-3 text-sm font-medium text-black/75">
                Short URL for this listing
              </p>

              <div className="rounded-[1.15rem] border border-black/10 bg-white px-4 py-4 text-sm text-black/55">
                https://shepards.com/watches/tag-heuer-carrera-heuer02t
              </div>
            </div>

            <button
              type="button"
              className="mt-6 inline-flex w-full items-center justify-center rounded-[1.15rem] bg-black px-6 py-4 text-sm font-medium tracking-[0.04em] text-white shadow-[0_10px_30px_rgba(0,0,0,0.14)] transition hover:opacity-90"
            >
              Copy link
            </button>
          </div>
        </div>
      )}

      {isLightboxOpen && (
        <div className="fixed inset-0 z-[130] bg-black/70 backdrop-blur-[2px]">
          <div className="mx-auto flex h-full max-w-[1280px] flex-col px-6 py-5">
            <div className="mb-4 flex justify-end">
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium shadow-sm transition hover:bg-[#f3ede4]"
              >
                Close
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            <div
              ref={lightboxImageRef}
              onMouseEnter={() => setIsLightboxZoomed(true)}
              onMouseLeave={() => setIsLightboxZoomed(false)}
              onMouseMove={handleLightboxZoomMove}
              className="relative flex-1 overflow-hidden rounded-[2rem] bg-white/10"
            >
              <img
                src={images[currentImage]}
                alt="Expanded watch image"
                className={`h-full w-full object-contain transition duration-200 ${isLightboxZoomed ? "scale-[1.03]" : "scale-100"
                  }`}
                style={{
                  transformOrigin: `${lightboxZoomPosition.x}% ${lightboxZoomPosition.y}%`,
                }}
              />

              {isLightboxZoomed && (
                <div
                  className="pointer-events-none absolute h-[380px] w-[380px] overflow-hidden rounded-[2rem] border border-white/40 bg-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.22)] backdrop-blur-[2px]"
                  style={{
                    left: lightboxLensPosition.x,
                    top: lightboxLensPosition.y,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <img
                    src={images[currentImage]}
                    alt="Lightbox zoomed watch"
                    className="h-full w-full object-contain scale-[2.5]"
                    style={{
                      transformOrigin: `${lightboxZoomPosition.x}% ${lightboxZoomPosition.y}%`,
                    }}
                  />
                </div>
              )}

              <button
                type="button"
                onClick={goPrev}
                className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-2xl border border-black/10 bg-white/95 shadow-[0_10px_30px_rgba(0,0,0,0.14)] transition hover:scale-[1.02]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <button
                type="button"
                onClick={goNext}
                className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-2xl border border-black/10 bg-white/95 shadow-[0_10px_30px_rgba(0,0,0,0.14)] transition hover:scale-[1.02]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (lightboxThumbStart === 0) return;
                  goLightboxThumbPrev();
                }}
                aria-disabled={lightboxThumbStart === 0}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/90 shadow-sm transition ${lightboxThumbStart === 0 ? "cursor-not-allowed opacity-40" : ""
                  }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <div className="grid flex-1 grid-cols-6 gap-3">
                {images
                  .slice(lightboxThumbStart, lightboxThumbStart + 6)
                  .map((image, localIndex) => {
                    const realIndex = lightboxThumbStart + localIndex;

                    return (
                      <button
                        key={image}
                        type="button"
                        onClick={() => setCurrentImage(realIndex)}
                        className={`overflow-hidden rounded-[1rem] transition ${currentImage === realIndex
                          ? "ring-2 ring-white"
                          : "opacity-80 hover:opacity-100"
                          }`}
                      >
                        <img
                          src={image}
                          alt={`Lightbox thumbnail ${realIndex + 1}`}
                          className="h-28 w-full object-cover"
                        />
                      </button>
                    );
                  })}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (lightboxThumbStart >= images.length - 6) return;
                  goLightboxThumbNext();
                }}
                aria-disabled={lightboxThumbStart >= images.length - 6}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/90 shadow-sm transition ${lightboxThumbStart >= images.length - 6
                  ? "cursor-not-allowed opacity-40"
                  : ""
                  }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div>
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-black/45">
                Curated Selection
              </p>
              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
                You may also be interested in these watches
              </h2>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {relatedWatches.map((watch) => (
              <RelatedWatchCard key={`${watch.model}-${watch.price}`} {...watch} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div>
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-black/45">
                Recommendations
              </p>
              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
                Our Recommendations for You
              </h2>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {recommendedWatches.map((watch) => (
              <RelatedWatchCard key={`${watch.model}-${watch.price}`} {...watch} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-[2.25rem] bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-10">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-black/45">
                Seller
              </p>
              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
                Trusted dealer presentation
              </h2>
            </div>

            <p className="max-w-2xl text-sm leading-7 text-black/60">
              A clear seller profile helps buyers evaluate responsiveness, shipping
              quality, and long-term trust with more confidence.
            </p>
          </div>

          <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[2rem] bg-[#faf7f2] p-6">
              <div className="flex items-start gap-4">
                <div className="relative h-20 w-20 overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-black/8 shadow-sm">
                  <img
                    src="/seller/avatar.png"
                    alt="NY Watch Market"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-2xl font-semibold">NY Watch Market</h3>
                  <p className="mt-2 text-sm text-black/60">
                    Professional dealer · On Shepards since 2026
                  </p>

                  <div className="mt-4 inline-flex items-center gap-2 text-sm text-black/70">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-4 w-4"
                    >
                      <path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10z" />
                      <circle cx="12" cy="11" r="2.5" />
                    </svg>
                    New York, United States
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-[1.4rem] bg-white p-5 ring-1 ring-black/5">
                  <p className="text-xs uppercase tracking-[0.18em] text-black/40">
                    Watches sold
                  </p>
                  <p className="mt-3 text-3xl font-semibold">268</p>
                </div>

                <div className="rounded-[1.4rem] bg-white p-5 ring-1 ring-black/5">
                  <p className="text-xs uppercase tracking-[0.18em] text-black/40">
                    Active listings
                  </p>
                  <p className="mt-3 text-3xl font-semibold">71</p>
                </div>
              </div>

              <div className="mt-6 rounded-[1.5rem] bg-white p-6 ring-1 ring-black/5 shadow-sm">
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-black/40">
                      Seller rating
                    </p>

                    <div className="mt-3 flex items-end gap-3">
                      <div className="inline-flex items-center gap-2 text-3xl font-semibold">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="h-6 w-6"
                        >
                          <path d="m12 17.3-6.18 3.25 1.18-6.88L2 8.95l6.91-1 3.09-6.26 3.09 6.26 6.91 1-5 4.72 1.18 6.88z" />
                        </svg>
                        4.8
                      </div>

                      <p className="pb-1 text-sm text-black/55">167 verified reviews</p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      <span className="rounded-full bg-[#efe7db] px-3 py-1 text-xs font-medium text-black/65">
                        Verified buyers
                      </span>
                      <span className="rounded-full bg-[#efe7db] px-3 py-1 text-xs font-medium text-black/65">
                        Strong communication
                      </span>
                      <span className="rounded-full bg-[#efe7db] px-3 py-1 text-xs font-medium text-black/65">
                        Fast shipping
                      </span>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 md:w-[360px]">
                    <div className="rounded-[1.2rem] bg-[#faf7f2] p-4">
                      <p className="text-[10px] uppercase tracking-[0.12em] text-black/40">
                        Shipping
                      </p>
                      <p className="mt-2 text-lg font-semibold">4.9</p>
                    </div>

                    <div className="rounded-[1.2rem] bg-[#faf7f2] p-4">
                      <p className="text-[10px] uppercase tracking-[0.12em] text-black/40">
                        Description
                      </p>
                      <p className="mt-2 text-lg font-semibold">4.9</p>
                    </div>

                    <div className="rounded-[1.2rem] bg-[#faf7f2] p-4 sm:col-span-2">
                      <p className="text-[10px] uppercase tracking-[0.12em] text-black/40">
                        Communication
                      </p>
                      <p className="mt-2 text-lg font-semibold">4.8</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  {[
                    { label: "5 stars", count: 158, width: "88%" },
                    { label: "4 stars", count: 5, width: "18%" },
                    { label: "3 stars", count: 2, width: "10%" },
                    { label: "2 stars", count: 0, width: "2%" },
                    { label: "1 star", count: 2, width: "8%" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="font-medium">{item.label}</span>
                        <span className="text-black/50">{item.count}</span>
                      </div>

                      <div className="h-2.5 rounded-full bg-black/8">
                        <div
                          className="h-2.5 rounded-full bg-black transition-all duration-500"
                          style={{ width: item.width }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-black/10 pt-5">
                  <p className="text-sm leading-7 text-black/60">
                    163 buyers recommend this seller based on communication, shipping quality,
                    and item presentation.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-[2rem] border border-black/10 p-6">
                <h3 className="text-2xl font-semibold">Badges & seller signals</h3>
                <p className="mt-2 text-sm leading-7 text-black/60">
                  Assessments based on seller presentation, responsiveness, and
                  overall buyer experience.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.4rem] bg-[#faf7f2] p-5">
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white ring-1 ring-black/8">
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
                        <p className="font-semibold">Trusted Seller</p>
                        <p className="mt-1 text-sm leading-6 text-black/60">
                          Clear profile, premium presentation, and trusted listing
                          standards.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[1.4rem] bg-[#faf7f2] p-5">
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white ring-1 ring-black/8">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          className="h-5 w-5"
                        >
                          <path d="M3 7h18" />
                          <path d="M6 12h12" />
                          <path d="M9 17h6" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold">Fast Shipping</p>
                        <p className="mt-1 text-sm leading-6 text-black/60">
                          Usually ships in-stock items quickly with insured delivery.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[1.4rem] bg-[#faf7f2] p-5">
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white ring-1 ring-black/8">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          className="h-5 w-5"
                        >
                          <path d="M8 10h8" />
                          <path d="M8 14h5" />
                          <path d="M21 12c0 4.418-4.03 8-9 8a9.73 9.73 0 0 1-4-.83L3 21l1.38-3.45C3.5 16.1 3 14.6 3 13c0-4.418 4.03-8 9-8s9 3.582 9 8Z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold">Response Time</p>
                        <p className="mt-1 text-sm leading-6 text-black/60">
                          Usually replies within 3 hours to buyer inquiries.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[1.4rem] bg-[#faf7f2] p-5">
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white ring-1 ring-black/8">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          className="h-5 w-5"
                        >
                          <circle cx="12" cy="12" r="9" />
                          <path d="M12 7v5l3 2" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold">Punctuality</p>
                        <p className="mt-1 text-sm leading-6 text-black/60">
                          Ships 86% of listed items on time or earlier.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] bg-[#efe7db] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-black/45">
                  Review highlights
                </p>

                <div className="mt-5 grid gap-4">
                  {(showMoreSellerReviews
                    ? sellerReviewHighlights
                    : sellerReviewHighlights.slice(0, 2)
                  ).map((review) => (
                    <div key={`${review.name}-${review.meta}`} className="rounded-[1.4rem] bg-white/75 p-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                          {review.initials}
                        </div>
                        <div>
                          <p className="font-semibold">
                            {review.rating} · {review.name}
                          </p>
                          <p className="text-sm text-black/55">{review.meta}</p>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-7 text-black/70">{review.text}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={handleToggleSellerReviews}
                    disabled={isLoadingMoreReviews}
                    className="inline-flex min-w-[180px] items-center justify-center gap-2 rounded-[1rem] border border-black/10 bg-white px-5 py-3 text-sm font-medium transition hover:bg-[#f5efe6] disabled:opacity-70"
                  >
                    {isLoadingMoreReviews ? (
                      <>
                        <span className="relative flex h-4 w-4 items-center justify-center">
                          <span className="absolute h-4 w-4 rounded-full border border-black/20" />
                          <span className="absolute h-4 w-4 rounded-full border-2 border-transparent border-t-black animate-spin" />
                          <span className="absolute h-2 w-[1px] origin-bottom -translate-y-[2px] bg-black animate-spin" />
                        </span>
                        Loading...
                      </>
                    ) : (
                      <>{showMoreSellerReviews ? "Show less" : "Show more reviews"}</>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-[2.25rem] bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-10">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-black/45">
                Questions
              </p>
              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
                Do you have any questions?
              </h2>
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-2 text-sm font-medium text-black/65 transition hover:text-black"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-4 w-4"
              >
                <path d="M8 10h8" />
                <path d="M8 14h5" />
                <path d="M21 12c0 4.418-4.03 8-9 8a9.73 9.73 0 0 1-4-.83L3 21l1.38-3.45C3.5 16.1 3 14.6 3 13c0-4.418 4.03-8 9-8s9 3.582 9 8Z" />
              </svg>
              Contact seller
            </a>
          </div>

          <div className="space-y-3">
            {faqItems.map((item, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-[1.5rem] border border-black/10 bg-[#faf7f2]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-base font-medium md:text-lg">
                      {item.question}
                    </span>

                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full bg-white ring-1 ring-black/8 transition ${isOpen ? "rotate-180" : ""
                        }`}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-5 w-5"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-black/10 px-6 py-5">
                      <p className="max-w-4xl text-sm leading-7 text-black/65 md:text-[15px]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <a
              href="#"
              className="inline-flex rounded-[1.1rem] border border-black/10 bg-white px-6 py-3 text-sm font-medium transition hover:bg-[#f5efe6]"
            >
              More questions and answers
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}