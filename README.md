# What's Your AI Builder Type?

A 5-question quiz that scores respondents into one of four builder types
(Visionary, Tinkerer, Systemizer, Connector), gates the full result behind
an email capture, and is fully backed by Supabase — both the quiz content
(questions, options, result copy) and the captured responses live in the
database.

## Getting started

```bash
npm install
cp .env.local.example .env.local
```

Fill in `.env.local` with your Supabase project URL and anon/publishable
key (Project Settings → API in the Supabase dashboard). A `.env.local` is
already populated for the `unik-enterprises` Supabase project this was
built against.

### Schema

Four tables in `public`:

- `builder_types` — one row per result type: `key`, `name`, `tagline`,
  `description`, `action_plan` (text array), `sort_order`
- `questions` — `id`, `sort_order`, `question`
- `options` — `id`, `question_id` (FK), `label`, `text`, `type_key` (FK to
  `builder_types`), `sort_order`
- `quiz_responses` — `id`, `email`, `builder_type` (FK), `answers` (jsonb —
  the full per-question answer trail), `created_at`

RLS is on for all four tables:

- `builder_types` / `questions` / `options` — public `select` for `anon`,
  since the quiz content is fetched client-side before the email gate
- `quiz_responses` — `anon` can `insert` only, no `select` — the browser
  can submit a response but never read others back. View submissions from
  the Supabase Table Editor or SQL editor.

To edit quiz copy, update the rows in `builder_types`/`questions`/`options`
directly (SQL editor or Table Editor) — no code changes or redeploy
needed, the app fetches content on load.

Then run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

- `lib/types.ts` — `BuilderType`, content interfaces, and `scoreQuiz` (the
  tiebreak scoring logic — content-agnostic)
- `lib/quiz-content.ts` — fetches questions/options/result copy from
  Supabase into typed `QuizContent`; also holds the static title/subtitle
  copy (app-level chrome, not quiz content)
- `lib/supabase.ts` — Supabase client
- `components/screens/` — one component per quiz screen (Intro, Question,
  Teaser, Email, Result), content passed down as props from `app/page.tsx`
- `app/page.tsx` — client-side state machine: loads quiz content once on
  mount, then drives the screens and writes the response on email submit

## Notes

- If Supabase env vars aren't set, `fetchQuizContent()` throws and the app
  shows a load-error state instead of rendering the quiz — Supabase is a
  hard dependency now that content lives there, not an optional add-on.
- PDF download is a simulated action (matches the prototype), not a real
  file generation step.
