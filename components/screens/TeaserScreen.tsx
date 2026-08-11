import Card from "@/components/Card";
import Button from "@/components/Button";
import type { BuilderType, ResultContent } from "@/lib/types";

export default function TeaserScreen({
  type,
  results,
  onUnlock,
}: {
  type: BuilderType;
  results: Record<BuilderType, ResultContent>;
  onUnlock: () => void;
}) {
  const result = results[type];

  return (
    <Card>
      <div className="flex flex-col flex-1 justify-center">
        <span className="text-[11px] font-bold uppercase tracking-widest text-accent-2 mb-3">
          You&apos;re a...
        </span>
        <h1 className="text-white font-extrabold text-[30px] leading-[1.1] uppercase tracking-[-0.01em] mb-4">
          {result.name}
        </h1>
        <p className="text-white/80 text-[14px] leading-[1.5] font-medium mb-8">
          {result.tagline}
        </p>

        <div className="relative rounded-2xl bg-white/[0.06] border border-white/15 p-5 mb-8 overflow-hidden">
          <p className="text-white/60 text-[13.5px] leading-[1.5] font-medium blur-sm select-none">
            {result.description}
          </p>
          <div className="absolute inset-0 flex items-center justify-center bg-card/40">
            <span className="text-[11px] font-bold uppercase tracking-widest text-white/70">
              Full breakdown locked
            </span>
          </div>
        </div>

        <Button onClick={onUnlock}>Unlock My Full Result</Button>
      </div>
    </Card>
  );
}
