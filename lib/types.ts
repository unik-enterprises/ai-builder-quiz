export type BuilderType = "Visionary" | "Tinkerer" | "Systemizer" | "Connector";

export const TYPE_ORDER: BuilderType[] = [
  "Visionary",
  "Tinkerer",
  "Systemizer",
  "Connector",
];

export interface QuizOption {
  label: string; // A, B, C, D
  text: string;
  type: BuilderType;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
}

export interface ResultContent {
  type: BuilderType;
  name: string;
  tagline: string;
  description: string;
  actionPlan: string[];
}

export interface QuizContent {
  questions: QuizQuestion[];
  results: Record<BuilderType, ResultContent>;
}

/**
 * Highest tally wins. Ties break in favor of whichever tied type was
 * picked earliest (lowest question index).
 */
export function scoreQuiz(answers: BuilderType[]): BuilderType {
  const counts: Record<BuilderType, number> = {
    Visionary: 0,
    Tinkerer: 0,
    Systemizer: 0,
    Connector: 0,
  };
  const firstSeenAt: Record<BuilderType, number> = {
    Visionary: Infinity,
    Tinkerer: Infinity,
    Systemizer: Infinity,
    Connector: Infinity,
  };

  answers.forEach((type, index) => {
    counts[type] += 1;
    if (firstSeenAt[type] === Infinity) firstSeenAt[type] = index;
  });

  return TYPE_ORDER.reduce((best, candidate) => {
    if (counts[candidate] > counts[best]) return candidate;
    if (
      counts[candidate] === counts[best] &&
      firstSeenAt[candidate] < firstSeenAt[best]
    ) {
      return candidate;
    }
    return best;
  }, TYPE_ORDER[0]);
}
