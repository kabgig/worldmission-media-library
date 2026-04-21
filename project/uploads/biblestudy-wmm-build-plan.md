# Bible Study Hub — worldmission.media

## Build Plan for Claude Code

**Owner:** Dan · Accent Network
**Target site:** worldmission.media
**Date:** April 2026
**Status:** Ready for implementation

---

## 1. Vision

A new solution area on World Mission Media: **Bible Study**. It sits alongside Video Dubbing, Audiobooks, and eLearning in the site's solutions family. Where those offerings turn one kind of media into another, Bible Study turns the **TANhub Library** (1,044 documents, 32.3M words, 35,449 semantic chunks, 18,514 citations) into something ministries, pastors, seminarians, and serious lay readers can actually use.

The hub has two layers:

1. **WordPress landing pages** — marketing, explanation, SEO, lead capture. Match the existing WMM look and feel exactly.
2. **Embedded React tool app** — the interactive working surface. One React "room" per capability, embedded inside the WP page via an iframe or a shortcode. Users input a question, the app calls a backend, the backend orchestrates Claude + TANhub + our skills, and the result streams back.

Free users get a teaser: they can try any capability once or twice, see a partial result, and are invited to create an account. Logged-in users get full output, history, and — eventually — exports to docx, markdown, Obsidian, Substack drafts.

---

## 2. Information Architecture

### Top-level hub page
`worldmission.media/bible-study/` — the equivalent of `/video-dubbing` or `/audiobooks`. Explains the six capabilities, shows the library stats, has the "One Study, Worked Through" example, links to each capability page.

### Capability sub-pages
Each is both a marketing page AND contains the embedded React tool:

| URL | Capability | Backed by |
|---|---|---|
| `/bible-study/semantic-search` | Ask a question, get ranked passages from 1,044 docs | TANhub `/search/semantic` + Claude rerank |
| `/bible-study/citation-tracing` | See every pre-Nicene father who cited a verse | TANhub `/citations` + Claude synthesis |
| `/bible-study/lexical-lookup` | Word studies across LXX + GNT + THGNT | TANhub `/vocabulary` + analytical-bible-translation skill |
| `/bible-study/variant-comparison` | MT / LXX / Vulgate / Peshitta / DSS side by side | TANhub `/document` (multi-fetch) + Claude apparatus |
| `/bible-study/analytical-translation` | Theological-grammatical translation with apparatus | analytical-bible-translation + bethanys-base skills |
| `/bible-study/sermon-audit` | Audit a sermon/video against pre-Nicene witness | publius-deep-analysis-article + publius-reaction-video-script skills |

### Additional pages
- `/bible-study/library` — the interactive Study Atlas (port the HTML artifact we already built, as a first-class page showing holdings)
- `/bible-study/pricing` — free tier vs paid (TBD — not in v1)
- `/bible-study/account` — login, history, saved studies

---

## 3. System Architecture

### Three components

```
┌─────────────────────────────────────────────────────────────┐
│  LAYER 1: WordPress (worldmission.media)                    │
│  - Landing pages (marketing copy, SEO, Gutenberg blocks)   │
│  - Standard WMM header/footer/nav                           │
│  - Embeds the tool app via <iframe> or shortcode           │
│  - Handles lead capture, blog posts about Bible Study       │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ iframe src / postMessage events
                     ▼
┌─────────────────────────────────────────────────────────────┐
│  LAYER 2: Tool App (biblestudy.worldmission.media)          │
│  - Next.js 14 (App Router) OR Vite + React                  │
│  - TailwindCSS + shadcn/ui                                  │
│  - One route per capability (/tool/semantic-search, etc.)   │
│  - Auth UI (NextAuth / Clerk / Supabase Auth)               │
│  - Streaming responses from the orchestrator                │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ POST /api/study (SSE streaming)
                     ▼
┌─────────────────────────────────────────────────────────────┐
│  LAYER 3: Orchestrator Backend (private, Node or Python)   │
│  - Receives a study request (capability, input, user_id)    │
│  - Selects the right skill(s) for the capability            │
│  - Calls TANhub corpus API + Claude API in sequence         │
│  - Streams tokens back to the tool app via SSE              │
│  - Persists history if user is logged in                    │
└────────────────────┬────────────────────────────────────────┘
                     │
           ┌─────────┴─────────┐
           ▼                   ▼
    ┌──────────────┐    ┌──────────────┐
    │  TANhub API  │    │ Claude API   │
    │  (corpus)    │    │ (Anthropic)  │
    │  1.1.0       │    │ opus-4-7     │
    └──────────────┘    └──────────────┘
```

### Why this shape

- **WordPress stays WordPress.** The marketing, blog, SEO, analytics infrastructure doesn't move. No WP replatforming.
- **The tool app is a single React codebase** serving all six capabilities. One deploy target, one auth system, one UI library. Embedding it in the WP pages via `<iframe>` (or a thin shortcode that outputs the iframe) keeps the two layers cleanly separated.
- **The orchestrator is the only thing that holds the Anthropic API key.** The React app never touches it. This is non-negotiable for security.

---

## 4. Decision: Claude + TANhub Pathway

You asked to see both options. Here they are, with a recommendation.

### Option A — Direct Anthropic API (DIY orchestration)

**How it works.** The orchestrator uses the Anthropic Messages API directly. Skill files (`/mnt/skills/user/analytical-bible-translation/SKILL.md`, etc.) are loaded as text and inserted into the system prompt. The orchestrator writes its own logic for calling TANhub endpoints.

**Pros**
- Maximum control over what goes into the prompt and when
- Simple deployment: just a Node/Python server with `@anthropic-ai/sdk`
- Cheapest per request — no SDK overhead
- Works everywhere (Vercel, Cloudflare Workers, Fly.io, a Raspberry Pi if you want)

**Cons**
- We rebuild skill loading ourselves: reading `.md` files, parsing frontmatter, inlining them as system prompts
- Tool use (TANhub calls) has to be hand-wired per capability — you implement the tool-use loop yourself
- No built-in conversation memory, no skill discovery, no nothing

### Option B — Claude Agent SDK with skills pre-loaded

**How it works.** The orchestrator uses the Claude Agent SDK (the framework that powers Claude Code). Skills live in a folder the SDK watches. The SDK handles skill discovery, tool use, and the multi-turn loop automatically. You define TANhub as a custom tool, and Claude decides when to call it.

**Pros**
- Skills are first-class citizens — drop a new `.md` in `/skills/` and it's live
- Tool-use loop is handled for you
- Much closer to how you're already working locally; parity between local skill development and production
- Multi-skill chaining works out of the box (e.g. analytical-bible-translation feeds publius-deep-analysis-article)

**Cons**
- Heavier dependency. You're committing to the SDK's execution model
- Slightly more compute per request (SDK overhead)
- SDK is newer — less battle-tested at scale than raw API calls

### Recommendation

**Option B (Agent SDK) for v1**, with a clean abstraction layer so switching to A later is cheap.

Reasons:
1. Your skills are your moat. The SDK treats them as first-class. Option A treats them as text strings.
2. You already have 24 skills in `/mnt/skills/user/`. The SDK lets you reuse them verbatim. Option A requires reformatting each skill into prompt templates.
3. Tool use for TANhub is non-trivial — multi-step citation tracing, variant comparison — and the SDK's tool-use loop handles it well.
4. When the Bethany's-Base style scholarly reasoning gets complex, you'll want the SDK's multi-turn reasoning rather than rolling your own.

If cost becomes a concern at scale, swap to Option A behind the same orchestrator interface. Build the interface first.

---

## 5. The Six Capability Interfaces

Each capability is a self-contained React component mounted at its own route. All share a common shell: header, input area, streaming output panel, citation sidebar, export actions.

### 5.1 Semantic Search

**Input UI:** single textarea ("Ask the library anything"). Language selector (English / Català / Español). Optional filters: corpus (scripture / patristic / parabiblical / all), tier, book.

**Behind the scenes:**
1. Frontend sends `{ question, language, filters }` to `/api/study/semantic-search`
2. Orchestrator calls TANhub `/search/semantic?q=...&limit=20`
3. Claude (with `bethanys-base` skill loaded) reranks and synthesizes, grouping results by tradition, flagging the most relevant
4. Streams back: a ranked list with passages, source metadata, and a 2-paragraph synthesis

**Free-tier teaser:** first 3 results + first paragraph of synthesis. Paywall after.

**Output artifacts:** markdown export, citations-only CSV, "save to study journal" (logged-in only).

### 5.2 Citation Tracing

**Input UI:** verse picker (book / chapter / verse range). Or paste a passage.

**Behind the scenes:**
1. Frontend sends `{ book, chapter, verse_start, verse_end }` to `/api/study/citations`
2. Orchestrator calls TANhub `/citations?book=GEN&chapter=6`
3. Claude reads the citations, groups them chronologically, summarizes each father's reading, produces a reception-history timeline
4. Returns a chronological list of every pre-Nicene mention with context, plus a narrative summary

**Free-tier teaser:** count + earliest 3 fathers. Full timeline is gated.

**Output artifacts:** timeline as markdown, citations as BibTeX, "doctrinal reception" narrative as docx.

### 5.3 Lexical Lookup

**Input UI:** input field for a Greek or Hebrew word (with a transliteration-to-native-script helper). Optional: scope (LXX only, GNT only, both).

**Behind the scenes:**
1. Frontend sends `{ term, script, scope }` to `/api/study/lexical`
2. Orchestrator calls TANhub `/vocabulary/{term}`
3. Orchestrator optionally calls `/search/semantic` for usage examples
4. Claude (with `analytical-bible-translation` skill) produces the semantic profile: core meaning, morphological range, usage patterns, how patristic writers used it

**Free-tier teaser:** definition + 3 occurrences.

**Output artifacts:** word-study PDF, JSON for researchers.

### 5.4 Variant Comparison

**Input UI:** verse picker. Multi-select for which witnesses to compare (MT, LXX, Vulgate, Peshitta, Targum, DSS variants).

**Behind the scenes:**
1. Frontend sends `{ book, chapter, verse, witnesses[] }`
2. Orchestrator calls TANhub `/document` for each selected witness
3. Claude aligns them and produces a synoptic apparatus showing where they agree and diverge, flagging theologically significant variants

**Free-tier teaser:** MT + LXX only. Other witnesses gated.

**Output artifacts:** synoptic table (markdown / docx), textual-critical apparatus.

### 5.5 Analytical Translation

**Input UI:** paste a Greek or Hebrew passage. Select target language (English / Català / Español). Optional: depth (standard / scholarly / verbose apparatus).

**Behind the scenes:**
1. Frontend sends `{ passage, source_language, target_language, depth }`
2. Orchestrator loads the `analytical-bible-translation` skill + `bethanys-base` skill
3. Claude produces: (a) source text with morphology, (b) analytical translation, (c) apparatus showing what standard translations lose

**Free-tier teaser:** first 3 verses.

**Output artifacts:** docx with apparatus, markdown for Obsidian, Substack-ready draft.

### 5.6 Sermon Audit

**Input UI:** paste a sermon transcript, or paste a YouTube URL (we transcribe it), or upload an audio file (transcribe then audit).

**Behind the scenes:**
1. Frontend sends `{ transcript_or_url, audit_mode }` where audit_mode ∈ { reaction-script, deep-analysis, summary }
2. If URL/audio: orchestrator calls transcription pipeline first
3. Orchestrator loads `publius-reaction-video-script` or `publius-deep-analysis-article` skill depending on mode
4. Claude extracts claims, cross-checks each against the library, produces the audit artifact

**Free-tier teaser:** first 3 claims audited.

**Output artifacts:** Publius reaction script (markdown), deep-analysis article (markdown/docx), audit summary (PDF).

---

## 6. User Journey — Free vs Logged-In

### Free user
1. Lands on `/bible-study/` from a search or the main nav
2. Reads the hub page, clicks "Semantic Search"
3. On `/bible-study/semantic-search`, reads the landing copy, scrolls to the embedded tool
4. Types a question, hits "Search the Library"
5. Sees streaming results — but only the first 3, with a blur/fade over the rest and a "Create a free account to see all 20 results and the full synthesis"
6. Signs up (email + Google OAuth), returns to the same tool with history preserved

### Logged-in user
1. Same flow, no paywall
2. Every query is saved to their history (stored in Postgres keyed by user_id)
3. Can save studies to a "Study Journal," export to markdown / docx / PDF
4. Can later — roadmap — send to Obsidian, Substack drafts, or TANhub for deeper processing

### Why this gate is right
- The free teaser is generous enough to prove the value (3 semantic hits ARE useful)
- The gate is not artificial — full output really does need an account because history/export/save matters for scholarly work
- You don't charge yet. Once you have 1000+ signups, meter the paid tier

---

## 7. Tech Stack — Specific Recommendations

### WordPress layer
- Existing WMM WordPress install
- **New plugin**: `wmm-bible-study-embed` — minimal shortcode that outputs the iframe with the right capability slug. Code writes this; it's <100 lines of PHP.
- **New pages**: 7 pages (hub + 6 capabilities + library atlas). Use the existing WMM page template. Hero block, feature blocks, the shortcode block where the tool goes.
- **SEO**: Schema.org `SoftwareApplication` + `EducationalOccupationalProgram` markup on each capability page.

### Tool app layer
- **Framework**: Next.js 14 App Router (recommended) OR Vite + React Router. Next.js wins because of built-in API routes, streaming, and Vercel deploy ergonomics.
- **Styling**: TailwindCSS + shadcn/ui. Matches the frontend-design skill conventions.
- **Auth**: Clerk (fastest) or NextAuth.js with Google + email magic-link providers. Add Stripe when you're ready to charge.
- **State**: React hooks + nuqs for URL state. Zustand if state gets hairy.
- **Streaming**: Server-Sent Events (SSE). The Anthropic SDK supports streaming natively. Next.js App Router handles SSE in route handlers.
- **Deploy**: Vercel. Free tier generous enough for v1.

### Orchestrator layer
- **Runtime**: Node.js (TypeScript) if we want one language across stack, or Python if you want to keep parity with skill authoring ergonomics. **Recommendation: TypeScript** — keeps everything JS, easier hiring, Vercel compatible. Skills are markdown, language-agnostic.
- **SDK**: Claude Agent SDK (`@anthropic-ai/claude-agent-sdk`) per the Option B recommendation above
- **Skills folder**: Mount `/skills` as a volume. Mirror the structure from `/mnt/skills/user/`. Skills update via git + redeploy (or a skill-sync script).
- **Custom tool**: Define `tanhub_query` as a tool the agent can call. Params: endpoint, query, filters. Orchestrator executes the HTTP call and returns the response to Claude.
- **Database**: Postgres (Supabase or Neon). Tables: `users`, `studies`, `study_results`, `usage_events`.
- **Deploy**: Vercel for the API routes if Next.js handles orchestration, OR separate Fly.io / Railway service if we split it out. Start unified; split later only if needed.

### Observability
- Posthog or Plausible for product analytics
- Sentry for error tracking
- Simple usage log table to count free vs paid requests

---

## 8. Build Phases

### Phase 0 — Foundations (1 week)
- Set up monorepo: `/wp-plugin`, `/app`, `/orchestrator`, `/skills`, `/shared`
- Provision: Vercel project, Supabase project, Clerk app
- DNS: `biblestudy.worldmission.media` pointing at Vercel
- Copy skills from local to `/skills` folder in the repo
- Set up CI (GitHub Actions: typecheck, lint, test)

### Phase 1 — The Shell (1 week)
- Tool app: auth flow, shared layout, empty routes for the 6 capabilities
- WP plugin: shortcode that outputs the iframe
- Orchestrator: skeleton with `/api/study/:capability` route, streams a hardcoded response, no Claude yet
- Prove the pipe works end to end with dummy data

### Phase 2 — First Capability: Semantic Search (1 week)
- Build the Semantic Search UI fully
- Wire up orchestrator to call TANhub `/search/semantic` + Claude
- Build free-tier gate logic
- Ship to production behind a feature flag
- Dogfood it yourself for a week

### Phase 3 — Capabilities 2–6 (3 weeks, one per 3 days)
- Citation Tracing (day 1–3)
- Lexical Lookup (day 4–6)
- Variant Comparison (day 7–9)
- Analytical Translation (day 10–12) — heaviest, most skill-dependent
- Sermon Audit (day 13–15) — heaviest in the other direction, also needs transcription

### Phase 4 — Hub Page + Polish (1 week)
- The `/bible-study/` hub WP page with marketing copy (reuse the atlas artifact content)
- The `/bible-study/library` page (port the HTML atlas)
- SEO: meta tags, Open Graph images, schema markup
- Export flows: markdown, docx, PDF
- Study history UI for logged-in users

### Phase 5 — Launch (1 week)
- Beta invite to 20 trusted ministries
- Iterate on feedback
- Soft launch: blog post, newsletter, socials
- Monitor usage, costs, errors

**Total: 8 weeks from go to soft launch.**

---

## 9. Open Questions for Implementation

These don't block starting — they're things to resolve as you go:

1. **Transcription for Sermon Audit.** Use existing WMM transcription infrastructure, or call a third-party (Deepgram, AssemblyAI, Whisper)? Probably reuse WMM.
2. **TANhub auth.** Right now the corpus API appears open (Publius conversation confirmed direct curl works). Does it need to stay that way, or should the orchestrator authenticate? Add a server-to-server API key before launch.
3. **Cost modeling.** Need an estimate of per-request Anthropic cost (token in + token out) for each capability at typical query size. Should feed the pricing tier design.
4. **Rate limiting.** Free users: how many queries per day before gate? Suggest 3/day for free, unlimited for paid.
5. **Language coverage for UI.** WMM is English-first. Should the tool UI itself be multilingual (English / Català / Español) from day 1, or English-only for v1 with i18n as a phase 6? Recommend English-only for v1.
6. **WP plugin vs pure iframe embed.** The simplest version is just pasting an `<iframe>` into a WP block — no plugin needed. A plugin adds nice-to-haves (auto-sized iframe, postMessage for login state sharing). Probably start with raw iframe, plugin in phase 4.

---

## 10. What to Hand to Code

Three files, in this order:

1. **This plan** — gives Code the full picture
2. **A `PROJECT-STRUCTURE.md`** — a repo skeleton I can generate next when you're ready. Looks like:
   ```
   biblestudy/
   ├── apps/
   │   ├── web/              # Next.js tool app
   │   └── wp-plugin/        # WordPress plugin
   ├── services/
   │   └── orchestrator/     # Agent SDK orchestrator
   ├── skills/               # Copied from /mnt/skills/user
   ├── shared/               # Types, schemas, constants
   ├── .github/workflows/
   └── README.md
   ```
3. **A first ticket** — "Phase 0, Foundations: set up the monorepo, provision services, deploy skeleton" — concrete, testable, ~2-day task

Say the word and I'll generate the PROJECT-STRUCTURE.md and the first Code ticket next.

---

*Plan prepared by Claude Opus 4.7 · April 2026 · for Dan · Accent Network*
