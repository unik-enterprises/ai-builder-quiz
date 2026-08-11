# Build Brief: "What's Your AI Builder Type?" Quiz

**App Name:** What's Your AI Builder Type?

**Problem:** People interested in building with AI don't have a quick, personalized way to see how they naturally work and what tools/approach fit them — making it hard for us to capture and segment leads based on their builder style.

**User:** A solo founder or side-project builder who follows AI/build-in-public content, has 2-3 minutes to spare, and is curious enough to click a quiz link from social or a landing page, but won't fill out a long form just to get on an email list.

**Core Flow:**
1. User lands on intro screen (title, one-line framing, "Start" button)
2. User answers 5 multiple-choice questions, one per screen, with a progress indicator
3. Answers are scored — each option maps points to one of 4 builder types (Visionary, Tinkerer, Systemizer, Connector); highest-scoring type wins, with a defined tiebreak rule
4. User sees a result teaser screen (type name + one-liner, full breakdown blurred/locked)
5. User enters email to unlock
6. Email + resulting type are saved to a real, persistent store (e.g., ESP, Airtable, or spreadsheet via API)
7. User sees the full result screen (type breakdown: strengths, blind spot, next-step CTA)
8. User has the option to download their result as a PDF

**Success Looks Like:**
- A user can complete the quiz start-to-finish on mobile without confusion or dead ends
- Every possible answer combination resolves to a valid, defined result (no blank/broken states)
- Submitted emails are retrievable by Ana afterward, tagged with the builder type they got
- Quiz completion rate and email-capture rate are visible (even just as raw counts)

**V1 Scope (must-have only):**
- Intro screen, 5 questions, progress indicator
- Scoring logic for 4 types with a defined tiebreak rule
- Result teaser (locked) → email capture → full result (unlocked)
- Email + type persisted to a real backend (Sheet/Airtable/ESP API — not just in-browser state)
- Mobile-responsive layout
- Hardcoded questions/results (editable in code/JSON, no CMS needed)

**Out of Scope:**
- Social sharing / shareable result cards
- Account creation or saved quiz history
- CMS or admin panel for editing questions
- Animated transitions beyond basic screen changes
- A/B testing infrastructure
- Analytics dashboard (beyond raw completion/capture counts)
- Payment or upsell flow
