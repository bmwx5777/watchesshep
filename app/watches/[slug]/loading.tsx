export default function Loading() {
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#f8f5f0]">
      <div className="flex flex-col items-center">
        <div className="relative flex h-28 w-28 items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-black/10" />
          <div className="absolute inset-2 rounded-full border border-black/8" />

          <div className="absolute h-24 w-24 rounded-full border-2 border-transparent border-t-black animate-spin" />

          <div className="absolute h-10 w-[2px] origin-bottom -translate-y-3 rounded-full bg-black animate-[spin_2.4s_linear_infinite]" />
          <div className="absolute h-7 w-[2px] origin-bottom -translate-y-1 rounded-full bg-black/55 animate-[spin_1.6s_linear_infinite]" />
          
          <div className="h-3 w-3 rounded-full bg-black" />
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.35em] text-black/45">
          Shepards
        </p>
        <p className="mt-2 text-sm text-black/55">Loading watch details...</p>
      </div>
    </div>
  );
}