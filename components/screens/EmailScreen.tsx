"use client";

import { useState } from "react";
import Card from "@/components/Card";
import Button from "@/components/Button";
import type { BuilderType } from "@/lib/types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EmailScreen({
  type,
  onSubmit,
  submitting,
}: {
  type: BuilderType;
  onSubmit: (email: string) => Promise<void> | void;
  submitting: boolean;
}) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError("That doesn't look like a valid email address.");
      return;
    }
    setError(null);
    onSubmit(email.trim());
  };

  return (
    <Card>
      <div className="flex flex-col flex-1 justify-center">
        <h1 className="text-white font-extrabold text-[24px] leading-[1.2] uppercase tracking-[-0.01em] mb-3">
          You&apos;re a {type}. Here&apos;s what that actually means.
        </h1>
        <p className="text-white/80 text-[14px] leading-[1.5] font-medium mb-8">
          Unlock your full breakdown — strengths, blind spots, and a 3-step
          action plan built for how you actually work.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className="w-full rounded-full bg-white/10 border border-white/20 px-5 py-4 text-[14px] font-medium text-white placeholder:text-white/40 outline-none focus:border-accent transition-colors"
          />
          {error && (
            <p className="text-accent text-[12.5px] font-medium px-1">
              {error}
            </p>
          )}
          <Button type="submit" disabled={submitting}>
            {submitting ? "Unlocking…" : "Unlock My Full Result"}
          </Button>
        </form>
      </div>
    </Card>
  );
}
