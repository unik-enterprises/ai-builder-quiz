import Card from "@/components/Card";
import Button from "@/components/Button";
import ProgressDots from "@/components/ProgressDots";
import type { BuilderType, QuizQuestion } from "@/lib/types";

export default function QuestionScreen({
  questions,
  index,
  selected,
  onSelect,
  onNext,
}: {
  questions: QuizQuestion[];
  index: number;
  selected: BuilderType | null;
  onSelect: (type: BuilderType) => void;
  onNext: () => void;
}) {
  const q = questions[index];

  return (
    <Card>
      <ProgressDots total={questions.length} current={index} />
      <h2 className="text-white font-extrabold text-[22px] leading-[1.25] uppercase tracking-[-0.01em] mb-6">
        {q.question}
      </h2>
      <div className="flex flex-col gap-3 mb-8">
        {q.options.map((opt) => {
          const isSelected = selected === opt.type;
          return (
            <button
              key={opt.label}
              onClick={() => onSelect(opt.type)}
              className={`text-left rounded-2xl border px-4 py-3.5 text-[13.5px] font-medium leading-[1.4] transition-colors ${
                isSelected
                  ? "bg-accent/20 border-accent text-white"
                  : "bg-white/[0.06] border-white/15 text-white/85 hover:bg-white/10"
              }`}
            >
              <span className="font-bold mr-2 text-white/50">
                {opt.label}
              </span>
              {opt.text}
            </button>
          );
        })}
      </div>
      <div className="mt-auto">
        <Button onClick={onNext} disabled={!selected}>
          Next
        </Button>
      </div>
    </Card>
  );
}
