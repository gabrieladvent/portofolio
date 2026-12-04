# Portfolio Cinematic Redesign — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Elevate the existing portfolio into a cinematic, immersive, scroll-driven experience (parallax, pinned storytelling, 3D hover, magnetic interactions) and add Monetra as a featured project with its own case study — without rebuilding what already works.

**Architecture:** Add GSAP + ScrollTrigger for heavy scroll-driven work, bridged to the existing Lenis smooth scroll, and accessed only through one `useGsapScroll` hook that scopes timelines in `gsap.context()` and cleans them up on unmount. Framer Motion stays for enter/exit, hover, layout, and micro-interactions; Lenis stays for smooth scroll. Content stays in `src/data/portfolio.ts`; the `Project` type gains optional structured case-study fields so projects without rich data fall back to the current prose layout.

**Tech Stack:** Vite, React 19, TypeScript, Tailwind v4, Framer Motion (`motion` v12), Lenis, GSAP + ScrollTrigger, three.js (existing, About only), lucide-react.

**Spec:** `docs/superpowers/specs/2026-12-03-portfolio-cinematic-redesign-design.md`

## Global Constraints

- No technology migration: Vite + React 19 + TS + Tailwind v4 only. No new state/router/CSS-in-JS libraries.
- Only one new runtime dependency: `gsap`. No other overlapping animation libs.
- Preserve Home and About **structure and identity**; Home = refinement only, About = keep layout (IdCard, two-column cards, PhotoDeck, GlobeCard), enhance motion only.
- All scroll animation goes through `useGsapScroll`; every timeline/ScrollTrigger is reverted/killed on unmount via `gsap.context()`.
- `prefers-reduced-motion`: skip GSAP timelines and pinning entirely; content fully visible; Lenis already bows out in `SmoothScroll.tsx`.
- No fabricated content. Monetra features limited to what its repo has built; **bank import is CSV only (PDF/XLSX not built)**; Monetra gallery is **stylized representative mock panels, never presented as real screenshots**.
- Keep design tokens: JetBrains Mono (`--font-*`), emerald `#10b981`, light `#f6f6f4` / dark `#0a0c0b`, `rounded-3xl`, existing shadow recipe.
- Keep SEO/a11y behavior: links remain real `<a href>` (router upgrades left-clicks), `:focus-visible` rings, `#main`/skip-link, `sr-only` h1 on About, `alt` text, `document.title` per page.
- Keep the existing route crossfade (`App.tsx` AnimatePresence) and `SmoothScroll` wrapper working.
- Verification gates per task: `npm run build` (runs `tsc -b` then `vite build`) and `npm run lint` both pass, plus the task's browser check. No new test runner is added (none exists; out of scope).

## Review Focus

- **Reduced motion** — every redesigned/new page renders all content with no pin/scrub/parallax/hijack when `prefers-reduced-motion: reduce` is set. → checked in Tasks 1, 2, 4, 6, 7, 8.
- **Route change during an active pin** — navigating away from a page with a live ScrollTrigger leaves no leaked pin, stuck transform, or wrong scroll offset on the next page. → checked in Tasks 1 and 8.
- **Touch / mobile** — no content hidden behind hover; layouts collapse to a light stacked feed; no jank. → checked in Tasks 2, 4, 8.
- **Project without structured case-study data** — case study falls back to the prose layout with no crash and no empty section shells. → checked in Task 3.
- **Keyboard + SEO** — focus-visible rings, real anchors, heading structure, and `alt` text survive the redesign. → checked in Task 8.

---

### Task 1: Animation foundation — GSAP + Lenis bridge + `useGsapScroll`

**Files:**
- Modify: `package.json` (add `gsap` dependency)
- Create: `src/lib/gsap.ts` (register plugin once; export `gsap`, `ScrollTrigger`)
- Create: `src/hooks/useGsapScroll.ts`
- Modify: `src/components/SmoothScroll.tsx` (bridge Lenis → ScrollTrigger)

**Interfaces:**
- Produces: `useGsapScroll(setup: (ctx: { gsap: typeof gsap; ScrollTrigger: typeof ScrollTrigger }) => void, deps?: unknown[]): React.RefObject<HTMLDivElement>` — attaches the returned ref to a container; runs `setup` inside a `gsap.context(scope)` on mount; reverts the context (killing its ScrollTriggers) on unmount or dep change; **no-ops entirely when `useReducedMotion()` is true** (returns an inert ref).
- Produces: `src/lib/gsap.ts` exports registered `gsap` and `ScrollTrigger`.

- [ ] **Step 1: Add dependency**

```bash
npm install gsap
```

- [ ] **Step 2: Create `src/lib/gsap.ts`** — import `gsap` and `ScrollTrigger`, call `gsap.registerPlugin(ScrollTrigger)` once, re-export both. Guard against double registration (module is a singleton, so a plain call is fine).

- [ ] **Step 3: Bridge Lenis to ScrollTrigger in `SmoothScroll.tsx`** — using `lenis/react`'s `useLenis`, on each Lenis `scroll` event call `ScrollTrigger.update()`, and drive Lenis from `gsap.ticker` (`gsap.ticker.add((t) => lenis.raf(t * 1000))`, `gsap.ticker.lagSmoothing(0)`); clean up on unmount. Must remain inside the `ReactLenis` subtree and do nothing when reduced-motion short-circuits (that branch renders no Lenis). Approach: add a small child component mounted inside `ReactLenis` that reads `useLenis()` and wires the bridge in an effect.

- [ ] **Step 4: Create `useGsapScroll.ts`** — implement the signature above: `useRef`, `useReducedMotion`; in a `useEffect`, if reduced-motion return; else `const ctx = gsap.context(setup-wrapped, scopeRef.current)`; return `() => ctx.revert()`.

- [ ] **Step 5: Verify build & lint**

Run: `npm run build && npm run lint`
Expected: both pass, `gsap` resolves, no type errors.

- [ ] **Step 6: Browser smoke test (temporary harness)** — temporarily wire a throwaway pinned+scrubbed box on the Home route via `useGsapScroll`, run `npm run dev`, open in the browser.
Expected: box pins and scrubs with scroll; with `prefers-reduced-motion: reduce` emulated, box is static and page scrolls normally; navigate away and back → no leaked pin or stuck transform. Remove the harness before committing.

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat: add GSAP + Lenis-ScrollTrigger bridge and useGsapScroll hook"
```

---

### Task 2: Work index redesign — cinematic showcase

**Files:**
- Modify: `src/pages/WorkPage.tsx`
- Create: `src/components/work/FeaturedProject.tsx` (large parallax panel, 3D-tilt + magnetic hover)
- Modify/keep: `src/components/work/FolderCard.tsx` (reused for the non-featured gallery) and `src/components/work/ScrollDeck.tsx` (keep file; may remain used for the gallery or be retired — builder's call per design doc)
- Reuse: `src/hooks/useMagnetic.ts`, `src/hooks/useGsapScroll.ts`, `src/hooks/useMediaQuery.ts`

**Interfaces:**
- Consumes: `useGsapScroll` (Task 1), `projects`/`Project` from `portfolio.ts`, `useMagnetic`.
- Produces: `FeaturedProject({ project, index }: { project: Project; index: number })` — a full-width alternating panel with a parallax cover image (image and text scroll at different speeds), 3D tilt on hover (desktop only), magnetic "view" affordance, links to `/work/${project.id}`.

- [ ] **Step 1: Build `FeaturedProject.tsx`** — layout: large image on one side (alternating by `index % 2`), title/role/summary/tech on the other. Parallax via `useGsapScroll` (image `yPercent` offset vs. container on scrub). 3D tilt reuses the `ScrollCard`/`useMagnetic` style, gated to `(hover: hover) and (pointer: fine)`. Must degrade to a static card under reduced-motion.

- [ ] **Step 2: Rework `WorkPage.tsx`** — keep the filter sidebar and its OR-within/AND-across logic and counts. Render `featured` projects (sorted newest) as `FeaturedProject` panels with staggered scroll-reveal; render the rest as the existing `FolderCard` gallery grid. Preserve the empty-state ("Nothing filed under that combination") and `document.title`. On mobile (`!wide`) collapse to a light stacked feed (panels become simple stacked cards, no pin).

- [ ] **Step 3: Verify build & lint**

Run: `npm run build && npm run lint`
Expected: both pass.

- [ ] **Step 4: Browser check** — `npm run dev`, open `/work`.
Expected: featured panels reveal and parallax on scroll; hover tilt + magnetic work on desktop; filters still narrow correctly and counts match; empty combo shows the empty state; at mobile width the feed is stacked with no hover dependence and no horizontal overflow; reduced-motion renders all panels static and fully visible.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: redesign Work index into a cinematic project showcase"
```

---

### Task 3: Structured case-study content model + fallback

**Files:**
- Modify: `src/data/portfolio.ts` (extend `Project` interface)

**Interfaces:**
- Produces (added to `Project`, all **optional**):
  - `tagline?: string`
  - `overview?: string`
  - `challenge?: string`
  - `solution?: string`
  - `features?: { title: string; detail: string }[]`
  - `stackGroups?: { label: string; items: string[] }[]`
  - `gallery?: { kind: "mock"; variant: string; caption: string }[]` — `variant` selects a representative mock panel component (Task 5); **no real-screenshot URLs**.
  - `metrics?: { label: string; value: string }[]`
  - A project is "structured" iff `overview` (or `challenge`/`solution`/`features`) is present; this drives the branch in Task 4.

- [ ] **Step 1: Extend the `Project` interface** in `portfolio.ts` with the optional fields above. No existing project data changes (so all remain "prose" projects until given structured data).

- [ ] **Step 2: Verify build & lint**

Run: `npm run build && npm run lint`
Expected: both pass; existing projects still type-check with the new optional fields absent.

- [ ] **Step 3: Browser check (fallback)** — `npm run dev`, open an existing project with no structured data (e.g. `/work/count-sound`).
Expected: the case study renders via the prose layout (Task 4) with no empty section shells and no crash. (This step is re-verified after Task 4 lands; here it confirms the type change breaks nothing.)

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: add optional structured case-study fields to Project"
```

---

### Task 4: Case study (Work detail) cinematic redesign

**Files:**
- Modify: `src/pages/CaseStudyPage.tsx`
- Create: `src/components/work/CaseStudyHero.tsx` (parallax cover + strong type + entrance)
- Create: `src/components/work/CaseStudySection.tsx` (scroll-reveal section wrapper used by overview/challenge/solution/features/stack)
- Reuse: `useGsapScroll`, Framer Motion, `src/utils/projectDate.ts`

**Interfaces:**
- Consumes: `Project` structured fields (Task 3), `useGsapScroll` (Task 1), gallery mock components (Task 5, imported by variant).
- Produces: a `CaseStudyPage` that branches: **structured** → cinematic hero + ordered sections (overview, challenge & solution, features, tech stack, gallery, final CTA) + prev/next; **prose** → the current enhanced paragraph layout + aside + prev/next. The existing `NotFound` (404) is unchanged.

- [ ] **Step 1: Build `CaseStudyHero.tsx`** — full-bleed parallax cover (image scrubbed via `useGsapScroll`), title/tagline entrance, date + external link row. Reduced-motion = static cover, no scrub.

- [ ] **Step 2: Build `CaseStudySection.tsx`** — a wrapper that reveals its children on scroll (clip-path/opacity/translate) via `useGsapScroll`; static under reduced-motion. Takes `label` and `children`.

- [ ] **Step 3: Rework `CaseStudyPage.tsx`** — keep slug lookup, `ordered`/prev/next, `document.title`, `NotFound`. If the project is structured, render hero + sections (features as interactive cards, stack grouped, gallery via Task 5 components keyed by `variant`, final CTA linking to `liveUrl ?? githubUrl`). Else render the existing prose layout (kept intact). Each project gets a slightly different accent/rhythm by index so they feel consistent but not identical.

- [ ] **Step 4: Verify build & lint**

Run: `npm run build && npm run lint`
Expected: both pass.

- [ ] **Step 5: Browser check** — `npm run dev`; open `/work/count-sound` (prose fallback) and (after Task 5) `/work/monetra` (structured).
Expected: prose project unchanged in structure, now with smoother reveals; structured project shows hero parallax, revealed sections, gallery, CTA; prev/next work; reduced-motion renders everything static and readable; navigating between case studies leaves no leaked pin (Review Focus: route change).

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: redesign Work detail into a cinematic case study with prose fallback"
```

---

### Task 5: Monetra — data + representative mock-panel gallery

**Files:**
- Modify: `src/data/portfolio.ts` (add the Monetra `Project` with full structured fields)
- Create: `src/components/work/mocks/MonetraMocks.tsx` (exported mock panels by `variant`: e.g. `dashboard`, `ledger`, `ai-inbox`, `budgets`)

**Interfaces:**
- Consumes: structured `Project` shape (Task 3); rendered by the gallery branch (Task 4).
- Produces: a `MockPanel` registry mapping `variant` → a CSS/SVG component drawn in the site's design language (JetBrains Mono, emerald, card chrome). Each is clearly a stylized representation, not a screenshot.

- [ ] **Step 1: Add Monetra to `projects`** — `id: "monetra"`, `featured: true`, `category: "web"`, a recent `date`, `role: "Full Stack"`, technologies (`Laravel`, `Inertia.js`, `React`, `TypeScript`, `PostgreSQL`, `Tailwind CSS`), `githubUrl` if known (else omit — do not invent), and the structured fields using **only** the grounded content from the design doc's Monetra section. Features list drawn from built-and-verified items; **CSV-only import noted, PDF/XLSX excluded**; no "second law" marketing claims beyond what's real. `gallery` uses `kind: "mock"` variants only.

- [ ] **Step 2: Build `MonetraMocks.tsx`** — one component per `variant` referenced in Monetra's `gallery`, each a small stylized panel (e.g. a ledger with debit/credit columns, a dashboard with safe-to-spend + budgets, an AI inbox with an approval control). Pure presentational, responsive, reduced-motion safe.

- [ ] **Step 3: Verify build & lint**

Run: `npm run build && npm run lint`
Expected: both pass.

- [ ] **Step 4: Browser check** — `npm run dev`; open `/work` (Monetra appears as a featured panel) and `/work/monetra`.
Expected: Monetra is featured on the index; its case study renders hero + grounded sections + mock-panel gallery (no claim of real screenshots) + CTA; copy matches the repo (no fabricated/PDF-XLSX-as-done claims); mocks render cleanly on mobile and under reduced-motion.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: add Monetra as a featured project with a grounded case study"
```

---

### Task 6: About — motion enhancements (structure preserved)

**Files:**
- Modify: `src/pages/AboutPage.tsx`
- Modify: `src/components/about/ScrollCard.tsx` (only if needed for the timeline)
- Create (optional): `src/components/about/ExperienceTimeline.tsx`

**Interfaces:**
- Consumes: `experiences` from `portfolio.ts`, existing `ScrollCard`, Framer Motion.
- Produces: an Experience section rendered as a vertical timeline with a scroll-drawn connector and staggered item reveals, replacing the current flat list inside the existing Experience card (card chrome and position/company/date/expand behavior preserved).

- [ ] **Step 1: Build the timeline** — convert the Experience list into a timeline (dot + connector per item); keep `ExperienceItem` content, the logo/wordmark handling, the more/less expand, and `resume ↗` link. Connector draws in on scroll (Framer `useScroll`/`scaleY` or `useGsapScroll`); static under reduced-motion. Keep the two-column grid, IdCard, Expertise stagger, Connect/PhotoDeck, GlobeCard exactly as-is apart from gentler reveal timing.

- [ ] **Step 2: Verify build & lint**

Run: `npm run build && npm run lint`
Expected: both pass.

- [ ] **Step 3: Browser check** — `/about`.
Expected: layout and identity unchanged; Experience reads as a timeline with staggered reveals; expand/collapse and resume link still work; globe + PhotoDeck intact; reduced-motion shows everything static and readable; `sr-only` h1 preserved.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: enhance About with an animated experience timeline and refined reveals"
```

---

### Task 7: Home — cinematic refinement

**Files:**
- Modify: `src/components/home/HeroStage.tsx`
- Modify: `src/components/home/EditorStage.tsx` (only as needed)
- Reuse: `useMagnetic`, `useGsapScroll`, Framer Motion

**Interfaces:**
- Consumes: existing Home components and data; `useMagnetic`, `useGsapScroll`.
- Produces: no new structure — refined entrance timing, a subtle multi-layer parallax on decorative/background elements, a more cinematic text reveal for the hero line, and magnetic/interactive CTAs.

- [ ] **Step 1: Refine HeroStage** — richer first-paint entrance (staggered text reveal of the hero line, respecting the randomized closer), subtle parallax on decorative layers via `useGsapScroll`, magnetic CTA(s) via `useMagnetic`. Do not change copy, layout, or the closer-rotation logic.

- [ ] **Step 2: Verify build & lint**

Run: `npm run build && npm run lint`
Expected: both pass.

- [ ] **Step 3: Browser check** — `/`.
Expected: entrance feels more cinematic; CTAs are magnetic on desktop; decorative parallax is subtle, not distracting; reduced-motion disables parallax/hijack and shows a clean static hero; the random closing line still varies across reloads.

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: refine Home with cinematic entrance, subtle parallax, and magnetic CTAs"
```

---

### Task 8: Responsive, accessibility, reduced-motion & performance pass

**Files:**
- Modify: any files needing fixes found during the pass (targeted).

**Interfaces:**
- Consumes: all prior tasks.
- Produces: a verified-consistent experience across breakpoints and preferences; no leaked animation instances; no perf regressions.

- [ ] **Step 1: Reduced-motion sweep** — with `prefers-reduced-motion: reduce`, walk `/`, `/work`, `/work/monetra`, a prose case study, `/about`.
Expected: all content visible, no pin/scrub/parallax/hijack, no Lenis takeover.

- [ ] **Step 2: Route-leak sweep** — navigate across every page pair (including into/out of case studies) and back.
Expected: no leaked ScrollTriggers (`ScrollTrigger.getAll()` should not accumulate across routes — spot-check in console), no stuck transforms, scroll starts at top.

- [ ] **Step 3: Responsive sweep** — mobile (375px), tablet (768px), desktop widths on each page.
Expected: no horizontal overflow, no hover-only content, comfortable one-handed layout on mobile, three.js globe and mocks behave.

- [ ] **Step 4: A11y/SEO spot-check** — keyboard-tab each page (focus-visible rings, skip link, real anchors), confirm `document.title` per page, `alt` text on images, About `sr-only` h1.

- [ ] **Step 5: Perf check** — `npm run build`; confirm bundle builds; lazy-load heavy images; spot-check scroll smoothness on a throttled mobile profile.

- [ ] **Step 6: Final build & lint**

Run: `npm run build && npm run lint`
Expected: both pass.

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "chore: responsive, a11y, reduced-motion and performance pass"
```

---

## Self-review notes

- **Spec coverage:** Home (T7), About (T6), Work index (T2), Work detail (T4) + content model (T3), Monetra (T5), animation foundation + reduced-motion + cleanup (T1), responsive/a11y/perf (T8), GSAP+Framer+Lenis engine split (T1), honesty caveats (T5). All spec sections map to a task.
- **Review Focus coverage:** reduced-motion (T1/2/4/6/7/8), route-leak (T1/8), touch/mobile (T2/4/8), prose fallback (T3/4), keyboard/SEO (T8).
- **Type consistency:** `useGsapScroll` signature, `Project` optional fields, and the `gallery` `variant`→mock registry are defined once (T1, T3) and consumed by name later (T2, T4, T5).
- **Proportion:** plan is mostly file maps, signatures, and verification observations — no full component bodies — appropriate for a visual/animation build with no unit-test runner.
