# Portfolio — Cinematic Parallax & Immersive Scroll Redesign

_Design doc · 2026-12-03 · branch `feat/redesign-view-porto`_

## Intent & why

The portfolio already has good content and a refined, confident visual language
(JetBrains Mono throughout, emerald accent, warm off-white / near-black, rounded-3xl
cards, soft layered shadows, Lenis smooth scroll, page crossfades). The goal is to
**elevate it into an award-tier, cinematic, immersive experience** — scroll-driven
depth, parallax, scroll-triggered reveals, 3D hover, magnetic interactions, fluid
section transitions — so that exploring it feels alive, not just the first paint.

This is an **elevation of existing good work**, not a rebuild. The owner explicitly
wants the current identity preserved where it is already strong, and significant
redesign only where it is weak.

## Goals

- Home: subtle refinement only (richer entrance, gentle parallax on background/decoration, more cinematic text reveal, interactive CTAs). Keep its identity and composition.
- About: keep design & structure; add scroll-triggered reveals, staggered info, parallax on decoration, subtle 3D hover, a career timeline treatment, smoother section transitions — without hurting readability.
- Work (index): significant visual redesign into a professional showcase — larger, proportional imagery, layered parallax, subtle 3D tilt on hover, staggered reveal, cinematic project-to-project feel, per-project visual identity.
- Work detail (case study): redesign into a cinematic case-study read — hero, overview, challenge/solution, features, tech stack, gallery, final CTA — adapted to **content that actually exists per project**.
- Add **Monetra** as a new, featured project with its own case study, grounded in its real implementation.
- Every effect: smooth, cleaned up on unmount (no leaked ScrollTriggers/listeners), responsive, `prefers-reduced-motion`-safe, SEO- and a11y-safe, no loading-performance regression.

## Non-goals

- No technology migration. Keep Vite + React 19 + TypeScript + Tailwind v4.
- No rebuild of Home or About's structure/identity.
- No redesign that only changes colors, fonts, or border-radius.
- No backend/CMS; `src/data/portfolio.ts` stays the content source.

## Anti-goals (what would make this a failure even if it "works")

- Every section looking the same / generic "developer template" feel.
- Animation as decoration with no purpose; motion that fights readability or causes jank.
- **Fabricated content**: inventing Monetra features/screenshots that don't exist, or claiming planned features as done.
- Flicker / layout jump on navigation; broken reduced-motion or keyboard/SEO behavior.

## Current stack & primitives (audited)

- **Not** Laravel/Inertia (that is Monetra). Portfolio is **Vite + React 19 + TS + Tailwind v4**, SPA with a tiny hand-rolled router (`useRoute`), Vercel serverless `api/` for chat/github/wakatime/visit.
- Animation today: **Framer Motion (`motion` v12)** + **Lenis** (`SmoothScroll.tsx`, disabled under reduced-motion) + **three.js** (About globe). **GSAP is not installed.**
- Reusable primitives to build on: `useMagnetic` (magnetic hover), `about/ScrollCard` (3D tilt + parallax depth), `work/ScrollDeck` (pinned horizontal shelf via Framer `useScroll`), `useReducedMotion` honored widely, `useMediaQuery`.
- Design tokens: JetBrains Mono (`--font-*`), emerald `#10b981`, light `#f6f6f4` / dark `#0a0c0b`, `rounded-3xl`, soft shadow recipe repeated across cards.

## Approaches considered

**Animation engine (decided with owner):**

- **A — Add GSAP + ScrollTrigger (CHOSEN).** Use GSAP/ScrollTrigger for the heavy scroll-driven work (pinning, scrubbed timelines, multi-layer parallax, clip-path/image reveals) on Work and case studies. Keep **Framer Motion** for component enter/exit, hover, layout, and micro-interactions, and **Lenis** for smooth scroll. Scoped so the three never overlap on the same job. _Trade-off:_ +1 dependency; requires a Lenis↔ScrollTrigger bridge. _Why:_ ScrollTrigger is best-in-class for exactly these effects and is what the brief names; Framer stays for what it's already good at.
- B — Framer Motion + Lenis only. Rejected: complex pinned/scrubbed timelines get verbose and manual; ScrollDeck shows it's possible but costly to extend to many bespoke cinematic sections.
- C — Replace Framer with GSAP everywhere. Rejected: needless churn of working code; loses Framer's ergonomic layout/AnimatePresence used by the router crossfade and cards.

**Work index layout:** redesign the index as a **vertical cinematic showcase** — featured projects as large alternating "panels" with layered parallax imagery and 3D-tilt hover, then the rest as a refined gallery grid — rather than extending the current pinned horizontal `ScrollDeck`. Keep filters. Mobile collapses to a light stacked feed. (Open to keeping a horizontal pinned act for featured only; builder's call during the plan.)

**Case study content model:** extend `Project` with **optional** structured fields (overview, challenge, solution, features[], gallery[], stack groups, metrics). Projects that have them render the full cinematic case study; projects without them fall back to the current (enhanced) prose layout. This satisfies "adapt to real content, don't fabricate" and "consistent but not identical." Monetra ships with full structured content; other projects keep prose for now.

## Shared animation foundation (built first)

- **Lenis ↔ GSAP bridge:** drive `ScrollTrigger.update` from Lenis's `scroll` event and GSAP ticker; register ScrollTrigger once. Must coexist with the existing `ReactLenis root` and the route crossfade, and must no-op under reduced-motion.
- **`useGsapScroll` hook** (or similar): wraps timelines in `gsap.context()` scoped to a ref, returns cleanup that reverts the context and kills its ScrollTriggers on unmount — the pattern the owner already describes in the Pokmaswas project. All scroll animation goes through it.
- **Reduced motion:** when `prefers-reduced-motion`, skip GSAP timelines entirely (content visible, no pin/scrub), matching how `SmoothScroll` already bows out.
- **Route changes:** ensure `ScrollTrigger.refresh()` / cleanup on page swap so pinned sections don't leak across the crossfade.

## Per-area plan

- **Home (refine):** cinematic entrance polish on `HeroStage`/`EditorStage`, gentle parallax on decorative/background layers, more expressive text reveal, magnetic/interactive CTAs. No structural change.
- **About (preserve + enhance):** keep the two-column card grid, IdCard, PhotoDeck, GlobeCard. Add scroll-triggered reveals and clearer staggering, a **timeline treatment for Experience**, a touch more parallax/3D on decoration. Readability first.
- **Work index (redesign):** featured projects as large parallax panels with 3D-tilt + magnetic hover and staggered reveal; refined gallery for the rest; filters retained; per-project tint/identity; mobile = light stacked feed.
- **Case study (redesign):** cinematic hero (parallax cover, strong type, entrance), then the structured sections above with scrubbed reveals and an image gallery with parallax/hover; prev/next kept; prose fallback for projects without structured data.
- **Monetra (new):** add to `portfolio.ts` as featured with full structured case-study content (below). Representative visuals, not claimed screenshots.

## Monetra — grounded content (from its repo `docs/` + `roadmap/progress.md`)

Monetra is a **Personal Financial Operating System**: a double-entry accounting engine
with a premium web control center plus API / Telegram / MCP / AI interfaces sharing one
set of rules. Stack: **Laravel 13 (PHP 8.5), Inertia v3 + React + TypeScript, Tailwind + shadcn,
Fortify, PostgreSQL, Redis**; Pest + Larastan + Pint.

**Built & verified (safe to present as done):** double-entry ledger as source of truth
(integer minor units, immutable posted entries, reversals; verified with a 377+-test suite,
Larastan level 7, and a real multi-process concurrency check); multi-account management;
income / expense / transfer recording; tags & payees; transaction history (search, filter,
keyset pagination); recurring rules; budgets with rollover; safe-to-spend; goals & funds,
reservations, allocation rules, allocate-income, subscriptions, cooling-off, calendar /
forecast / what-if; monthly closing & accounting periods; financial statements + CSV export;
bank import (**CSV**) with staging/parsing/review/matching/posting; reconciliation; tax tagging
& annual summary; AI assistant (health score, alerts/Inbox, explanations, suggestions **with
human approval**, category suggestions) via `laravel/ai`; REST API (`/api/v1`); MCP server;
Telegram bot (link/ask/record/notify/receipts); outgoing webhooks; i18n (EN + Bahasa Indonesia);
account-approval flow; CI + SSH deploy (deployed to a real server).

**Honesty caveats (must NOT be claimed as finished):** bank import is **CSV only** — PDF &
XLSX statement import are **not built** (deliberate tech debt). Some integrations (webhooks,
parts of Telegram/AI) were exercised mainly against local stand-ins. There are **no real app
screenshots** in the repo — the case-study gallery will be **stylized representative mock panels**
(CSS/SVG in the site's own design language), clearly not presented as real product screenshots.

## Responsive

- Desktop: full cinematic parallax, 3D hover, multi-layer scroll, rich transitions.
- Mobile: lighter animations, keep the scroll-driven feel, no hover dependence, no heavy/janky effects, one-handed-comfortable layout. Lenis already tunes touch.

## Risks & mitigations

- **Lenis + ScrollTrigger + route crossfade interaction** → build the bridge first, test pin/refresh across navigation and reduced-motion early.
- **Perf** (pinning + parallax + three.js globe) → prefer transforms/opacity, lazy images, kill timelines on unmount, test on mobile.
- **Scope creep across 5 areas** → done sequentially in this one session (shared GSAP bridge, data model, and tokens are touched by every area, so parallel sessions would collide); verified per area.

## What's left to the builder

- Exact per-section timeline choreography, easing, and which featured projects become large panels vs grid.
- Whether the Work index keeps any horizontal-pinned act for featured only.
- Mock-panel visual composition for Monetra's gallery.
- Monetra's hero image treatment (representative, consistent with existing projects' convention).

## Execution

After approval: invoke `superpowers:writing-plans` to turn this into an ordered, testable
plan (foundation → Work index → case study → Monetra content → About → Home → responsive/a11y/perf pass),
then implement and verify directly in this repo.
