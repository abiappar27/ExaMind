# 🧠 ExaMind — AI that finds what you think you know, but don't

> Built for Redrob × Hack2Skill — Track 1: AI Systems & Workflow Innovation

---

## What is ExaMind?

ExaMind detects **false confidence** — students re-read notes, feel ready, then fail
because they *recognised* concepts without *understanding* them.

The loop:
1. **Extract** atomic concepts from your notes (AI-generated, varies by content)
2. **Rate** your own confidence per concept
3. **Probe** only high-confidence concepts with fresh adversarial questions every session
4. **Reveal** blind spots on an interactive heat map — with full explanations for every wrong answer
5. **Drill** exactly those gaps with new questions, again with full explanations
6. **Explain** — bonus standalone tool: paste any concept, get an explanation + example in English, Tamil, Hindi, Telugu, Kannada, or Malayalam

---

## What's new in this version

- **Real AI generation** for every question — no repeated/hardcoded questions. Each session uses a random seed so two attempts on the same notes produce different questions, from different angles (numeric scenario, analogy, what-if, comparison, spot-the-error).
- **Full explanations on every wrong or blank answer** — if you answer incorrectly or write "I don't know", you always get the complete correct explanation immediately.
- **Multi-language concept explainer** (`/explain` page) — paste any concept or text, pick a language, get a clear explanation with a real-world example.
- **Fully stateless backend** — no server-side session store (the previous in-memory store broke on every dev-server hot reload). All state lives in the browser via `sessionStorage`, and every API call carries the data it needs in the request body.

---

## Tech Stack

| Layer       | Tech                        |
|-------------|------------------------------|
| Framework   | Next.js 14 (App Router)     |
| AI Engine   | Claude Sonnet (Anthropic API) |
| Styling     | Tailwind CSS                |
| Viz         | D3.js (force-directed bubble heat map) |
| Language    | TypeScript                  |
| State       | sessionStorage (client-side only) |

---

## Project Structure

```
examind/
├── src/
│   ├── app/
│   │   ├── page.tsx                      # Landing page
│   │   ├── upload/page.tsx               # Step 1: paste/upload notes
│   │   ├── rate/page.tsx                 # Step 2: confidence rating
│   │   ├── probe/page.tsx                # Step 3: adversarial Q&A
│   │   ├── explain/page.tsx              # Bonus: standalone concept explainer
│   │   ├── results/
│   │   │   ├── heatmap/page.tsx          # Step 4: blind spot map + explanations
│   │   │   ├── drill/page.tsx            # Step 5: targeted drill
│   │   │   └── final/page.tsx            # Step 6: score + full review
│   │   ├── api/
│   │   │   ├── extract/route.ts          # POST: notes → concepts (Claude)
│   │   │   ├── probe-questions/route.ts  # POST: high-confidence concepts → fresh questions
│   │   │   ├── evaluate-probe/route.ts   # POST: answers → verdict + blind spots
│   │   │   ├── drill-questions/route.ts  # POST: blind spots → fresh drill questions
│   │   │   ├── evaluate-drill/route.ts   # POST: drill answers → score
│   │   │   └── explain/route.ts          # POST: concept + language → explanation + example
│   │   └── globals.css
│   ├── components/
│   │   ├── StepNav.tsx
│   │   ├── Button.tsx
│   │   ├── BlindSpotHeatMap.tsx          # D3 force-directed bubble map
│   │   └── ExplainWidget.tsx             # Reusable concept explainer widget
│   ├── lib/
│   │   ├── anthropic.ts                  # Claude client + robust JSON parsing
│   │   ├── prompts.ts                    # All AI prompts (tune here)
│   │   └── blindspot.ts                  # Pure scoring logic, no AI needed
│   └── types/
│       └── index.ts
├── .env.local                            # API key goes here
├── tailwind.config.js
├── next.config.js
└── package.json
```

---

## Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Add your Anthropic API key
Edit `.env.local`:
```
ANTHROPIC_API_KEY=sk-ant-your-key-here
```
Get a key at: https://console.anthropic.com — make sure your account has credits
under **Plans & Billing**, or every request will fail with a 400 "credit balance too low" error.

### 3. Run dev server
```bash
npm run dev
```

Open http://localhost:3000

---

## How question variety works

Every call to `/api/probe-questions` and `/api/drill-questions` sends Claude a random
seed (`Math.floor(Math.random() * 100000)`) along with explicit instructions to vary
question structure, numbers, and angle. The prompt forbids reusing question templates
and requires a `perspective` tag on every question (e.g. "numeric scenario", "what-if
hypothetical", "spot-the-error") so two sessions on the same notes will not produce
the same questions.

## How explanations work

Every evaluation prompt (`EVALUATE_PROBE_SYSTEM`, `EVALUATE_DRILL_SYSTEM`) requires
Claude to always return a `correctExplanation` field — regardless of whether the
student's answer was right, wrong, or blank ("I don't know"). The UI always renders
this field when the verdict isn't "correct", so the student is never left without
the right answer.

## Known limitations

- No persistent database — refreshing mid-session loses progress (state is `sessionStorage`-only, by design for a hackathon MVP)
- No authentication — anyone with the URL can use it
- No file upload beyond `.txt`/`.md` (PDF/image OCR not included)
- AI evaluation quality depends on Claude's judgment — there's no human-verified answer key

---

## License

MIT — Built for Redrob × Hack2Skill Ideathon
