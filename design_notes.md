# Design Notes: "What's Your AI Builder Type?"

Source: extracted from the Claude Design prototype (`AI Builder Type Quiz Prototype - Standalone.html`).

---

## Color Palette

- **Primary (card background):** `oklch(25% .08 280)` — deep indigo/navy, used as the main quiz card background
- **Secondary / Accent (CTA, selected states, active progress dots):** `oklch(65% .22 25)` — warm coral-red, used for buttons, selected answer cards, active dots, focus/error borders
- **Accent 2 (decorative highlight):** `oklch(85% .18 95)` — warm gold/yellow, used for the "2-min quiz" label and decorative shapes
- **Page background (outside the card):** `#f0eee9` — warm off-white
- **Text on dark:** `#fff` (primary) / `rgba(255,255,255,.75–.85)` (secondary/body) / `rgba(255,255,255,.4–.5)` (muted/labels)
- **Text on light (header bar):** `#1a1a1a` (title) / `rgba(0,0,0,.6)` (Restart button)
- **Unselected answer card:** `rgba(255,255,255,.06)` fill, `rgba(255,255,255,.15)` border

Note: colors are defined in `oklch()` — if you need hex equivalents for a build tool that doesn't support oklch, convert `oklch(25% .08 280)`, `oklch(65% .22 25)`, and `oklch(85% .18 95)` before handoff.

---

## Typography

**Font:** Poppins throughout (fallback: system-ui, sans-serif) — no secondary typeface.

**Heading feel:** Bold, chunky, uppercase. Main title uses weight 800 at 30px with tight letter-spacing (-.01em) and uppercase transform — confident and punchy, not delicate.

**Body feel:** Medium weight (500), smaller (13.5–14px), relaxed line-height (1.4–1.5), lower-opacity white — quiet and readable against the dark card, doesn't compete with the bold headline.

**Labels/buttons:** Bold (600–800), small (11–13px), wide letter-spacing (.03–.12em), uppercase — used for eyebrow text, button labels, and progress indicators to give a "tag" feel.

---

## Screen List

1. **Intro** — Eyebrow label ("2-min quiz"), bold uppercase headline ("Find Your AI Builder Type"), one-line subtext, "Let's go →" CTA button. Decorative coral and gold circular shapes in the corners.
2. **Question** — Progress dots (filled up to current question) + "X / 5" counter, question text, 4 answer options as selectable cards (radio-style), "Next" button (disabled/greyed until an answer is selected).
3. **Teaser** — Computed result type's name and one-liner shown, but the full breakdown is locked — "Unlock" action leads to the email screen.
4. **Email** — Email input field with validation (shows an error message if the email format is invalid), submit action that reveals the full result on success.
5. **Result** — Full breakdown for the computed type: name, one-liner, strengths list, blind spot, a "Download PDF" action (shows a temporary "Your PDF result is downloading…" message), and a "Restart" option to retake the quiz.

A persistent header bar sits above the card on every screen: quiz title on the left, "Restart" button on the right.
