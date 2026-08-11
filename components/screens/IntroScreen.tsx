import Card from "@/components/Card";
import Button from "@/components/Button";
import { QUIZ_TITLE, QUIZ_SUBTITLE } from "@/lib/quiz-content";

export default function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <Card>
      <div className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-accent opacity-90" />
      <div className="pointer-events-none absolute -bottom-16 -left-12 w-44 h-44 rounded-full bg-accent-2 opacity-80" />

      <div className="relative z-10 flex flex-col flex-1 justify-center">
        <span className="inline-block self-start rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-accent-2 mb-6">
          2-min quiz
        </span>
        <h1 className="text-white font-extrabold text-[30px] leading-[1.1] uppercase tracking-[-0.01em] mb-4">
          {QUIZ_TITLE}
        </h1>
        <p className="text-white/80 text-[14px] leading-[1.5] font-medium mb-10">
          {QUIZ_SUBTITLE}
        </p>
        <Button onClick={onStart}>Let&apos;s go →</Button>
      </div>
    </Card>
  );
}
