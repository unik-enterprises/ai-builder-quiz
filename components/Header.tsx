import { QUIZ_TITLE } from "@/lib/quiz-content";

export default function Header({ onRestart }: { onRestart: () => void }) {
  return (
    <header className="flex items-center justify-between px-5 py-4 max-w-md mx-auto w-full">
      <span className="font-extrabold text-sm uppercase tracking-wide text-[#1a1a1a]">
        {QUIZ_TITLE}
      </span>
      <button
        onClick={onRestart}
        className="text-xs font-bold uppercase tracking-wider text-black/60 hover:text-black/80 transition-colors rounded-full border border-black/15 px-3 py-1.5"
      >
        Restart
      </button>
    </header>
  );
}
