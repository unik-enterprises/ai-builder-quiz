import { supabase } from "@/lib/supabase";
import type { BuilderType, QuizContent, QuizQuestion, ResultContent } from "@/lib/types";

export const QUIZ_TITLE = "What's Your AI Builder Type?";
export const QUIZ_SUBTITLE =
  "5 questions. 2 minutes. Zero fluff — find out how you actually build, not how you think you're supposed to.";

interface BuilderTypeRow {
  key: BuilderType;
  name: string;
  tagline: string;
  description: string;
  action_plan: string[];
  sort_order: number;
}

interface OptionRow {
  label: string;
  text: string;
  type_key: BuilderType;
  sort_order: number;
}

interface QuestionRow {
  id: string;
  question: string;
  sort_order: number;
  options: OptionRow[];
}

/** Loads questions/options/result copy from Supabase — the DB is the single source of truth for quiz content. */
export async function fetchQuizContent(): Promise<QuizContent> {
  if (!supabase) {
    throw new Error(
      "Supabase is not configured — set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
    );
  }

  const [typesRes, questionsRes] = await Promise.all([
    supabase
      .from("builder_types")
      .select("key, name, tagline, description, action_plan, sort_order")
      .order("sort_order"),
    supabase
      .from("questions")
      .select("id, question, sort_order, options(label, text, type_key, sort_order)")
      .order("sort_order"),
  ]);

  if (typesRes.error) throw typesRes.error;
  if (questionsRes.error) throw questionsRes.error;

  const typeRows = typesRes.data as BuilderTypeRow[];
  const questionRows = questionsRes.data as QuestionRow[];

  const results = typeRows.reduce((acc, row) => {
    acc[row.key] = {
      type: row.key,
      name: row.name,
      tagline: row.tagline,
      description: row.description,
      actionPlan: row.action_plan,
    };
    return acc;
  }, {} as Record<BuilderType, ResultContent>);

  const questions: QuizQuestion[] = questionRows.map((row) => ({
    id: row.id,
    question: row.question,
    options: [...row.options]
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((opt) => ({ label: opt.label, text: opt.text, type: opt.type_key })),
  }));

  return { questions, results };
}
