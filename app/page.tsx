"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import IntroScreen from "@/components/screens/IntroScreen";
import QuestionScreen from "@/components/screens/QuestionScreen";
import TeaserScreen from "@/components/screens/TeaserScreen";
import EmailScreen from "@/components/screens/EmailScreen";
import ResultScreen from "@/components/screens/ResultScreen";
import { scoreQuiz, type BuilderType, type QuizContent } from "@/lib/types";
import { fetchQuizContent } from "@/lib/quiz-content";
import { supabase } from "@/lib/supabase";

type Screen = "intro" | "question" | "teaser" | "email" | "result";

export default function Home() {
  const [content, setContent] = useState<QuizContent | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [screen, setScreen] = useState<Screen>("intro");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<BuilderType[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState<BuilderType | null>(
    null
  );
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchQuizContent()
      .then(setContent)
      .catch((err) => setLoadError(err.message));
  }, []);

  const resultType =
    content && answers.length === content.questions.length
      ? scoreQuiz(answers)
      : null;

  function reset() {
    setScreen("intro");
    setQuestionIndex(0);
    setAnswers([]);
    setCurrentAnswer(null);
    setSubmitting(false);
  }

  function handleNext() {
    if (!content || !currentAnswer) return;
    const nextAnswers = [...answers, currentAnswer];
    setAnswers(nextAnswers);
    setCurrentAnswer(null);

    if (questionIndex + 1 < content.questions.length) {
      setQuestionIndex(questionIndex + 1);
    } else {
      setScreen("teaser");
    }
  }

  async function handleEmailSubmit(email: string) {
    if (!content || !resultType) return;
    setSubmitting(true);

    if (supabase) {
      const answerDetail = content.questions.map((q, i) => ({
        question: q.question,
        type: answers[i],
      }));
      await supabase.from("quiz_responses").insert({
        email,
        builder_type: resultType,
        answers: answerDetail,
      });
    } else {
      console.warn(
        "Supabase is not configured — set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
      );
    }

    setSubmitting(false);
    setScreen("result");
  }

  if (loadError) {
    return (
      <div className="flex flex-col flex-1 items-center justify-center px-6 text-center">
        <p className="text-[#1a1a1a]/70 text-sm font-medium max-w-sm">
          Couldn&apos;t load the quiz: {loadError}
        </p>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="flex flex-col flex-1 items-center justify-center">
        <p className="text-[#1a1a1a]/50 text-sm font-medium">Loading…</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 py-8">
      <Header onRestart={reset} />
      <main className="flex-1 flex flex-col justify-center px-4 py-6">
        {screen === "intro" && (
          <IntroScreen onStart={() => setScreen("question")} />
        )}

        {screen === "question" && (
          <QuestionScreen
            questions={content.questions}
            index={questionIndex}
            selected={currentAnswer}
            onSelect={setCurrentAnswer}
            onNext={handleNext}
          />
        )}

        {screen === "teaser" && resultType && (
          <TeaserScreen
            type={resultType}
            results={content.results}
            onUnlock={() => setScreen("email")}
          />
        )}

        {screen === "email" && resultType && (
          <EmailScreen
            type={resultType}
            submitting={submitting}
            onSubmit={handleEmailSubmit}
          />
        )}

        {screen === "result" && resultType && (
          <ResultScreen
            type={resultType}
            results={content.results}
            onRestart={reset}
          />
        )}
      </main>
    </div>
  );
}
