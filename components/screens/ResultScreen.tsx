"use client";

import { useState } from "react";
import Card from "@/components/Card";
import Button from "@/components/Button";
import type { BuilderType, ResultContent } from "@/lib/types";

export default function ResultScreen({
  type,
  results,
  onRestart,
}: {
  type: BuilderType;
  results: Record<BuilderType, ResultContent>;
  onRestart: () => void;
}) {
  const [downloading, setDownloading] = useState(false);
  const result = results[type];

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => setDownloading(false), 2500);
  };

  return (
    <Card>
      <span className="text-[11px] font-bold uppercase tracking-widest text-accent-2 mb-3">
        Your result
      </span>
      <h1 className="text-white font-extrabold text-[28px] leading-[1.1] uppercase tracking-[-0.01em] mb-3">
        {result.name}
      </h1>
      <p className="text-white/80 text-[14px] leading-[1.5] font-medium mb-6">
        {result.tagline}
      </p>
      <p className="text-white/75 text-[13.5px] leading-[1.5] font-medium mb-8">
        {result.description}
      </p>

      <div className="mb-8">
        <h3 className="text-[11px] font-bold uppercase tracking-widest text-white/50 mb-3">
          Your action plan
        </h3>
        <ul className="flex flex-col gap-3">
          {result.actionPlan.map((step, i) => (
            <li
              key={i}
              className="flex gap-3 text-white/85 text-[13.5px] leading-[1.5] font-medium"
            >
              <span className="shrink-0 h-5 w-5 rounded-full bg-accent/20 text-accent text-[11px] font-bold flex items-center justify-center mt-0.5">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ul>
      </div>

      {downloading && (
        <p className="text-white/60 text-[12.5px] font-medium mb-3 text-center">
          Your PDF result is downloading…
        </p>
      )}

      <div className="mt-auto flex flex-col gap-3">
        <Button onClick={handleDownload} disabled={downloading}>
          Download PDF
        </Button>
        <Button variant="ghost" onClick={onRestart}>
          Restart
        </Button>
      </div>
    </Card>
  );
}
