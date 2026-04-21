type WatchCardProps = {
  brand: string;
  model: string;
  description: string;
  price: string;
};

export default function WatchCard({
  brand,
  model,
  description,
  price,
}: WatchCardProps) {
  return (
    <div className="overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-black/5">
      <div className="h-72 bg-[#eee8de]" />
      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-black/45">
          {brand}
        </p>

        <h3 className="mt-3 text-2xl font-semibold">{model}</h3>

        <p className="mt-2 text-sm leading-6 text-black/65">{description}</p>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-xl font-semibold">{price}</p>

          <a
            href="#"
            className="rounded-full border border-black/10 px-4 py-2 text-sm font-medium transition hover:bg-black hover:text-white"
          >
            View Watch
          </a>
        </div>
      </div>
    </div>
  );
}