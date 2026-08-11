export default function ProgressDots({
  total,
  current,
}: {
  total: number;
  current: number; // 0-indexed
}) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex gap-2">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={`h-2 w-2 rounded-full transition-colors ${
              i <= current ? "bg-accent" : "bg-white/20"
            }`}
          />
        ))}
      </div>
      <span className="text-[11px] font-bold uppercase tracking-widest text-white/40">
        {current + 1} / {total}
      </span>
    </div>
  );
}
