/** A hand-built interface mock, drawn in code — never a real screenshot. */
export interface GalleryMock {
  kind: "mock";
  variant: string;
  caption: string;
}

/**
 * A real image of the project — an actual screenshot or photo. Sized to sit in
 * the same rail slot as a mock (not larger), and shown grayscale → colour on
 * hover, the same editorial treatment. `src` is a real asset the project ships;
 * there are no invented screenshots.
 */
export interface GalleryImage {
  kind: "image";
  src: string;
  alt?: string;
  caption: string;
}

export type GalleryItem = GalleryMock | GalleryImage;

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  category: "web" | "mobile" | "backend" | "other";
  date?: string;
  role?: string;
  tagline?: string;
  overview?: string;
  challenge?: string;
  solution?: string;
  features?: { title: string; detail: string }[];
  stackGroups?: { label: string; items: string[] }[];
  gallery?: GalleryItem[];
  metrics?: { label: string; value: string }[];
}

export function isStructured(project: Project): boolean {
  return Boolean(
    project.overview ||
    project.challenge ||
    project.solution ||
    (project.features && project.features.length > 0),
  );
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "mobile" | "tools" | "other";
  icon: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string | "Present";
  description: string;
  technologies: string[];
  logo?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export const personalInfo = {
  name: "Gabriel Advent",
  title: "Full Stack Developer",
  tagline:
    "I build scalable systems and usable interfaces — primarily with Laravel, React, and Go.",
  bio: `Experienced web developer with 3+ years of experience, primarily focused on PHP using Laravel and CodeIgniter.
        Proficient in building scalable systems and familiar with modern technologies such as React, TypeScript, Golang, and Node.js.
        Committed to writing clean, maintainable code and delivering high-quality web solutions.`,
  email: "bie.ritan112@gmail.com",
  location: "Yogyakarta, Indonesia",
  avatar: "https://github.com/gabrieladvent.png",
  resumeUrl: "/cv-gabriel-advent-batan.pdf",
};

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/gabrieladvent",
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/gabriel-advent",
    icon: "linkedin",
  },
  {
    name: "Instagram",
    url: "https://instagram.com/gab_adv",
    icon: "instagram",
  },
];

export const skills: Skill[] = [
  // Frontend
  { name: "JavaScript", category: "frontend", icon: "js" },
  { name: "TypeScript", category: "frontend", icon: "ts" },
  { name: "React", category: "frontend", icon: "react" },
  { name: "Next.js", category: "frontend", icon: "nextjs" },
  { name: "Svelte", category: "frontend", icon: "svelte" },
  { name: "Tailwind CSS", category: "frontend", icon: "tailwind" },
  { name: "Framer Motion", category: "frontend", icon: "react" },

  // Backend
  { name: "PHP", category: "backend", icon: "php" },
  { name: "Laravel", category: "backend", icon: "laravel" },
  { name: "CodeIgniter 4", category: "backend", icon: "php" },
  { name: "Node.js", category: "backend", icon: "nodejs" },
  { name: "Fastify", category: "backend", icon: "nodejs" },
  { name: "Golang", category: "backend", icon: "go" },
  { name: "PostgreSQL", category: "backend", icon: "postgres" },
  { name: "MySQL", category: "backend", icon: "mysql" },
  { name: "Drizzle ORM", category: "backend", icon: "postgres" },
  { name: "Redis", category: "backend", icon: "redis" },
  { name: "BullMQ", category: "backend", icon: "redis" },
  { name: "Solidity", category: "backend", icon: "solidity" },
  { name: "Firebase", category: "backend", icon: "firebase" },

  // Mobile
  { name: "Flutter", category: "mobile", icon: "flutter" },
  { name: "Dart", category: "mobile", icon: "dart" },
  { name: "Kotlin", category: "mobile", icon: "kotlin" },

  // DevOps & Tools
  { name: "Git", category: "tools", icon: "git" },
  { name: "GitHub", category: "tools", icon: "github" },
  { name: "GitHub Actions", category: "tools", icon: "githubactions" },
  { name: "Docker", category: "tools", icon: "docker" },
  { name: "Linux", category: "tools", icon: "linux" },
  { name: "AWS", category: "tools", icon: "aws" },
  { name: "Grafana", category: "tools", icon: "grafana" },
];

export const projects: Project[] = [
  {
    id: "monetra",
    date: "2026-11",
    role: "Full Stack",
    title: "Monetra",
    description:
      "A personal financial operating system built on a real double-entry ledger — one business core behind a web control center, a REST API, Telegram, MCP, and an AI assistant.",
    tagline:
      "A personal finance platform where the numbers are trustworthy because a real double-entry ledger sits underneath everything.",
    overview:
      "Monetra is a Personal Financial Operating System for people who juggle several accounts — banks, e-wallets, cash, savings, even investments and credit cards — and want clarity and control rather than a feed of transactions. It is IDR-first and built for individuals and households who ask four plain questions: where does my money actually go, how much can I safely spend right now, am I on track, and does the app really match my bank?\n\n" +
      "Underneath is a real double-entry accounting engine. Every account belongs to one of five classes — asset, liability, equity, income, expense — and every posted journal entry must balance, so the accounting equation holds at all times. Balances are never stored as a running total; they are derived from immutable posted entries. Money is kept as integer minor units with an explicit currency, so there is no floating-point drift, and corrections are made by reversal, never by editing history. Transfers and investments are modeled as what they are, instead of being miscounted as income or expense.\n\n" +
      "On top of the ledger sits the planning layer: category budgets with rollover, savings goals and funds, reservations, allocation rules that split incoming money, subscriptions, a cooling-off flow for impulse purchases, and a calendar with forecast and what-if. Its centerpiece is safe-to-spend — a figure computed from available liquid balances minus reservations and upcoming committed obligations, up to the next expected income, without double counting and without ever being clamped to hide a shortfall.\n\n" +
      "Around that sits the accounting toolkit that keeps the numbers honest: monthly closing and accounting periods, financial statements with CSV export, CSV bank import with review and matching, reconciliation against the bank statement, and tax tagging with an annual summary.\n\n" +
      "All of this is delivered through one business core and many interfaces: a premium web control center (installable as a PWA, in English and Bahasa Indonesia), a token-authenticated REST API, a Telegram bot that records from free text and receipts, an MCP server, HMAC-signed outgoing webhooks for tools like n8n, and an AI assistant that scores financial health, explains spending in plain language and suggests categories — but only ever proposes, so a human approves before anything posts. Because every one of those interfaces must call the same Actions, none of them can drift from the rules.",
    challenge:
      "Most money apps treat each transaction as a standalone row, so transfers get miscounted as income or expense, “safe to spend” is a guess, and the figures quietly stop matching the bank. The real difficulty is doing finance correctly — trustworthy, auditable balances — while keeping the product approachable and keeping every interface in step.",
    solution:
      "A single ledger is the source of truth, and a strict Action layer is the only thing allowed to write to it — every controller, job, Telegram handler, MCP tool, and AI suggestion goes through the same rules. Safe-to-spend is computed honestly from holds, reservations, budgets, and upcoming obligations without double counting, and the AI assistant only ever proposes: a human approves before anything posts.",
    features: [
      {
        title: "A real double-entry ledger",
        detail:
          "Balances derived from immutable posted journal entries, money as integer minor units, corrections as reversals — verified with a 377+-test suite and a real multi-process concurrency check.",
      },
      {
        title: "Accounts & transactions",
        detail:
          "Bank, e-wallet, cash and savings accounts; income, expense and transfers recorded correctly, with payees, tags, and searchable, keyset-paginated history.",
      },
      {
        title: "Budgets & honest safe-to-spend",
        detail:
          "Category budgets with rollover, and a safe-to-spend figure that accounts for holds, reservations, recurring rules and upcoming obligations without double counting.",
      },
      {
        title: "Goals, allocation & planning",
        detail:
          "Savings goals and funds, reservations, allocation rules for incoming money, subscriptions, a cooling-off flow, and a calendar with forecast and what-if.",
      },
      {
        title: "Accounting operations",
        detail:
          "Monthly closing and accounting periods, financial statements with CSV export, CSV bank import (staging → parsing → review → matching → posting), reconciliation, and tax tagging with an annual summary.",
      },
      {
        title: "AI assistant that proposes",
        detail:
          "A financial health score, an alerts inbox, plain-language explanations, and category and spending suggestions — all proposals the user approves before they post, behind a provider gateway with usage and token limits.",
      },
    ],
    stackGroups: [
      {
        label: "Backend",
        items: ["Laravel 13", "PHP 8.5", "PostgreSQL", "Redis"],
      },
      {
        label: "Frontend",
        items: [
          "Inertia.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "shadcn/ui",
        ],
      },
      {
        label: "Quality & ops",
        items: ["Pest", "Larastan", "Pint", "GitHub Actions"],
      },
    ],
    gallery: [
      {
        kind: "image",
        src: "/img-project/monetra/image-0.png",
        alt: "Welcome to Monetra",
        caption: "Welcome to Monetra",
      },
      {
        kind: "image",
        src: "/img-project/monetra/image-1.png",
        alt: "The dashboard shows a summary of accounts, budgets, and safe-to-spend",
        caption:
          "The dashboard shows a summary of accounts, budgets, and safe-to-spend",
      },
      {
        kind: "image",
        src: "/img-project/monetra/image-2.png",
        alt: "Transaction history with search, filters, and keyset pagination",
        caption:
          "Transaction history with search, filters, and keyset pagination",
      },
      {
        kind: "image",
        src: "/img-project/monetra/image-4.png",
        alt: "Calendar view with forecast and what-if",
        caption: "Calendar view with forecast and what-if",
      },
      {
        kind: "image",
        src: "/img-project/monetra/image-5.png",
        alt: "Reports and financial statements with CSV export",
        caption: "Reports and financial statements with CSV export",
      },
      {
        kind: "image",
        src: "/img-project/monetra/image-6.png",
        alt: "Tax tagging and annual summary with several menu options",
        caption: "Tax tagging and annual summary with several menu options",
      },
      {
        kind: "image",
        src: "/img-project/monetra/image-7.png",
        alt: "AI assistant configuration and usage limits with several support options menu",
        caption:
          "AI assistant configuration and usage limits with several support options menu",
      },
    ],
    metrics: [
      { label: "Test suite", value: "377+ passing" },
      { label: "Static analysis", value: "Larastan L7" },
      { label: "Money", value: "Integer minor units" },
      { label: "Interfaces", value: "Web · API · MCP · TG" },
    ],
    image:
      "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=1200&h=800&fit=crop",
    technologies: [
      "Laravel",
      "Inertia.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/gabrieladvent/monetra-project",
    featured: true,
    category: "web",
  },

  {
    id: "warung-agent",
    date: "2026-07",
    role: "Full Stack",
    title: "WarungAgent",
    description:
      "An AI agent that runs a small shop's operations — stablecoin payments, policy-bound supplier restocking, and receivables turned into invoices that DeFi investors can finance.",
    tagline:
      "An agent that spends a shop's money only inside rules the owner set — and shows every decision it makes.",
    overview:
      "WarungAgent runs the back office of a neighborhood shop, a warung, end to end: it takes stablecoin payments, reorders from suppliers when stock runs low, and turns customer credit, the piutang every small shop carries, into invoices an investor can finance.\n\n" +
      "The agent reads live inventory and ranks what to restock by sales velocity. It then checks each supplier's tiered pricing and minimum order, skips suppliers outside the owner's whitelist, rejects offers that fail policy, and stops when the daily spending cap is reached — then reports why. Every step streams to the dashboard, so the decision trail can be audited instead of trusted.\n\n" +
      "Two dashboards sit on top: one for the shop owner, covering stock, treasury, receivables, receiving, supplier policy, and off-ramp, and one for investors, with an invoice marketplace, bidding, a portfolio, and a risk model that lists the open threats as they are.\n\n" +
      "Underneath, all money moves through one layer that enforces the rules: whitelist, daily limit, and idempotency. The agent calls the same purchasing path as a manual order, so there is never a second place where the rules could drift.",
    challenge:
      "An autonomous agent that can move money is only useful if it can be trusted with it. That means hard limits it cannot talk its way around, a trail that shows why it acted, and exact arithmetic — a stablecoin with 18 decimals overflows JavaScript's safe integers at just 0.01 USDC.",
    solution:
      "The agent only makes decisions; everything that moves money goes through the same service layer a human uses, where the whitelist, daily cap, and idempotency live. Steps stream over SSE from a BullMQ worker, and all amounts are BigInt base-unit strings from Postgres to the UI. The frontend was built first against a mock API written to a locked data contract, which then served as a living specification for the Fastify backend — and CI checks the two against each other.",
    image:
      "https://images.unsplash.com/photo-1621504450181-5d356f61d307?w=800&h=600&fit=crop",
    technologies: [
      "Next.js",
      "TypeScript",
      "Fastify",
      "Drizzle ORM",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/gabrieladvent/warung-agent",
    featured: true,
    category: "web",
    features: [
      {
        title: "An agent bound by policy",
        detail:
          "Restock priority by sales velocity, tiered supplier pricing and minimum orders, a supplier whitelist, and a daily spending cap — the agent stops and reports when a limit is hit.",
      },
      {
        title: "An auditable decision trail",
        detail:
          "Each run is queued on BullMQ and streams its steps live to the dashboard over SSE, then stays in the run history.",
      },
      {
        title: "Receiving and proof",
        detail:
          "Goods are received in full, short, or over, with per-item results for batches, and rejections require evidence that is only ever added, never overwritten.",
      },
      {
        title: "Receivables as financeable invoices",
        detail:
          "Customer credit becomes an invoice that can be bundled, listed, bid on at the exact asking price, and settled — with a first-loss buffer that returns to the shop on repayment and pays the financer on default.",
      },
      {
        title: "Investor dashboard",
        detail:
          "An invoice marketplace, bidding, a portfolio, and a risk page that states the known threats, including the ones not yet covered.",
      },
      {
        title: "Exact money, contract-first",
        detail:
          "BigInt base-unit strings from numeric(78,0) to the UI, a locked API contract, and a mock that became the specification for the real backend.",
      },
    ],
    stackGroups: [
      {
        label: "Frontend",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      },
      {
        label: "Backend",
        items: ["Fastify", "Drizzle ORM", "PostgreSQL", "Redis + BullMQ"],
      },
      { label: "Chain", items: ["BNB Smart Chain ABIs", "Mock chain layer"] },
      {
        label: "Quality & ops",
        items: ["GitHub Actions", "Integration tests"],
      },
    ],
    metrics: [
      { label: "API endpoints", value: "43" },
      { label: "Dashboards", value: "Shop · Investor" },
      { label: "Money", value: "BigInt base units" },
      { label: "CI", value: "Postgres + Redis" },
    ],
  },

  {
    id: "wakatobi-diving",
    date: "2026-09",
    role: "Full Stack",
    title: "Nusantara — Stay & Dive",
    description:
      "A marketplace for stays and dive trips across Indonesia — one SvelteKit application with a customer site, a merchant panel, and an admin panel, built against a single API contract.",
    tagline:
      "Find, book, and pay for a stay or a dive trip — and run the whole marketplace behind it — from one codebase.",
    overview:
      "Nusantara is a marketplace where travellers find, book, and pay for accommodation and dive trips across Indonesia. It is one SvelteKit application with three areas: a public customer site, a merchant panel for property owners and dive operators, and an admin panel for running the platform.\n\n" +
      "Customers search hotels and dive packages, compare destinations, and go through a full booking flow — room selection, checkout, payment, and confirmation — then manage bookings, favorites, reviews, and notifications from their account.\n\n" +
      "Merchants manage businesses, properties, room types, and dive packages, set per-date prices on a calendar, run promos, and track bookings, payouts, and analytics. Admins moderate listings, handle payments, refunds, and payouts, and manage destinations, platform promos, settings, and audit logs.\n\n" +
      "Behind all three sits a role-based permission model and a deliberately boring data layer: pages never call fetch directly, and every request goes through a service layer to a provider that is either a deterministic mock or the API.\n\n",
    challenge:
      "A marketplace has three audiences with three different jobs, and each needs a complete product — not a thin admin screen bolted on. The harder problem is building all of it before the backend exists, without the frontend quietly inventing behaviour the API can't deliver, and without the demo becoming something that breaks the moment real data arrives.",
    solution:
      "One response contract and a complete endpoint map define the boundary. Every page talks to a service layer, which talks to a provider chosen by a single environment variable — a deterministic mock today, the API tomorrow — so nothing in the UI changes when the backend arrives. The mock is more than fixtures: bookings, favorites, new listings, and calendar prices persist and replay, so every flow can be exercised end to end. Customer pages are server-rendered for SEO, the panels render in the browser, and headless-Chrome tests for all three roles run in CI against the production build.",
    features: [
      {
        title: "Search and compare",
        detail:
          "Hotels and dive packages in one search, with filters (including diving certification level), destination pages, and detail pages with review score breakdowns and map location.",
      },
      {
        title: "A complete booking flow",
        detail:
          "Room or dive selection, price quote, checkout, payment, and confirmation, with the quote tied to the per-date prices the merchant set.",
      },
      {
        title: "Customer account",
        detail:
          "Bookings, favorites, reviews (a completed trip can always be reviewed), profile, and notifications.",
      },
      {
        title: "Merchant operations",
        detail:
          "Businesses, properties, room types, and dive packages, a calendar for per-date pricing and availability, promos, bookings, reviews, finance with transactions and payouts, and analytics.",
      },
      {
        title: "Platform administration",
        detail:
          "Users and merchants, listing moderation, bookings, payments, refunds, and payouts, destinations, categories, platform promos, reports, settings, and an audit log.",
      },
      {
        title: "Contract-first data layer",
        detail:
          "Pages → services → provider (mock or API), a shared response contract, and a full endpoint map — switching to the real backend is one environment variable.",
      },
    ],
    stackGroups: [
      {
        label: "Frontend",
        items: ["SvelteKit", "Svelte 5", "TypeScript", "Tailwind CSS"],
      },
      { label: "Backend", items: ["Laravel (API contract)"] },
      {
        label: "Quality & ops",
        items: ["Headless-Chrome E2E", "svelte-check", "GitHub Actions"],
      },
    ],
    metrics: [
      { label: "Roles", value: "Customer · Merchant · Admin" },
      { label: "Pages", value: "70+" },
      { label: "Type check", value: "0 errors" },
      { label: "E2E", value: "3 roles in CI" },
    ],
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop",
    technologies: [
      "SvelteKit",
      "Svelte",
      "TypeScript",
      "Tailwind CSS",
      "Laravel",
      "GitHub Actions",
    ],
    gallery: [
      {
        kind: "image",
        src: "/img-project/wakatobi-diving/image-0.png",
        alt: "Nusantara — Stay & Dive",
        caption: "Nusantara — Stay & Dive",
      },
      {
        kind: "image",
        src: "/img-project/wakatobi-diving/image-1.png",
        alt: "List diving page with search, filters, and destination comparison",
        caption:
          "List diving page with search, filters, and destination comparison",
      },
      {
        kind: "image",
        src: "/img-project/wakatobi-diving/image-3.png",
        alt: "Detail page for a dive package with reviews, map, and booking flow",
        caption:
          "Detail page for a dive package with reviews, map, and booking flow",
      },
      {
        kind: "image",
        src: "/img-project/wakatobi-diving/image-4.png",
        alt: "Promo Page with a list of active promos and their details",
        caption: "Promo Page with a list of active promos and their details",
      },
      {
        kind: "image",
        src: "/img-project/wakatobi-diving/image-5.png",
        alt: "Summary of a merchant's business with properties, bookings, and analytics",
        caption:
          "Summary of a merchant's business with properties, bookings, and analytics",
      },
      {
        kind: "image",
        src: "/img-project/wakatobi-diving/image-6.png",
        alt: "Analytics page with charts and graphs showing bookings, revenue, and customer demographics",
        caption:
          "Analytics page with charts and graphs showing bookings, revenue, and customer demographics",
      },
    ],
    featured: true,
    category: "web",
  },

  {
    id: "pokmaswas-san-dominggo",
    date: "2026-09",
    role: "Frontend",
    title: "Pokmaswas San Dominggo",
    description:
      "A scroll-driven landing page for a coastal community watch group in Flores Timur — a story that carries the visitor from land, across the surface, down into the deep sea, and back up with the community.",
    tagline:
      "A landing page that makes you travel from the shore to the seabed before it tells you what the group protects.",
    overview:
      "Pokmaswas San Dominggo is the community watch group for the coast of San Dominggo, Larantuka, in East Flores. Its site is built around one idea, From Land to Ocean: as the visitor scrolls, the page moves from the land, across the water's surface, down to the deep sea, and returns to the surface with the community.\n\n" +
      "The journey is told in order — a welcome screen that shows the visitor's number, a cinematic hero, land, coast, sea, underwater, the group's five roles, a gallery, field stories, the community, a visitor trail, a collaboration statement, and the closing. Colour carries the story: it darkens from sand to deep water, rises briefly into daylight for field work, then descends toward the end.\n\n" +
      "Field activities are written as chapters rather than cards. The home page tells the first chapters with a sticky photo stage that moves with the text, and each story has its own page with the full text, alternating between writing and photographs.\n\n" +
      "A small visitor counter ties it together without a database: each device counts once per 12 hours, the weekly figure is a rolling seven days, and if the counter service is down the site simply shows a dash instead of an error.",
    challenge:
      "A story told by scrolling is easy to make heavy and easy to break. Pinned stages stop working when a parent clips them, scroll triggers fire on hidden elements, long texts turn into one giant card, and on a short screen overlapping layers collide — all while the page has to stay smooth on a phone and respect reduced motion.",
    solution:
      "All animation lives in its own layer, built with GSAP and ScrollTrigger and run through one hook that wraps it in a context so every route change cleans up fully. Scroll smoothing, scrub values, and scroll velocity are centralised so layers move together. Heavy effects run only on desktop, text reveals once per paragraph rather than scrubbing, and everything switches off under reduced motion. The water reacts to scroll speed, but only suspended particles do — never the photographs.",
    features: [
      {
        title: "From Land to Ocean",
        detail:
          "A scroll-driven descent from shore to deep sea and back, with the colour of each section carrying the narrative.",
      },
      {
        title: "Field stories as chapters",
        detail:
          "Long accounts are told as chapters with a sticky photo stage on the home page, and in full on their own page, instead of one oversized card.",
      },
      {
        title: "Visitor counter without a database",
        detail:
          "A public counter service holds one number per key; the site counts one visit per device per 12 hours, shows a rolling weekly total, and degrades quietly to a dash when the service is down.",
      },
      {
        title: "A welcome and a transition",
        detail:
          "A once-per-session opening screen that is always skippable, and a curtain between pages that plays after the new page has mounted rather than delaying it.",
      },
      {
        title: "Collaboration, not sponsorship",
        detail:
          "A RACATECH × POKMASWAS statement where both names are rendered identically, with two currents that merge into one, drawn in SVG rather than video.",
      },
      {
        title: "Smooth by measurement",
        detail:
          "Scroll feel tuned with shared scrub values and a single velocity gauge; separating blurred light layers from moving particles cut the 99th-percentile frame time from 33.3 ms to 16.8 ms on a 4× slowed CPU.",
      },
    ],
    stackGroups: [
      {
        label: "Frontend",
        items: [
          "React 19",
          "TypeScript",
          "Vite",
          "Tailwind CSS v4",
          "React Router",
        ],
      },
      { label: "Motion", items: ["GSAP", "ScrollTrigger", "Lenis"] },
      { label: "Services", items: ["Abacus (visitor counter)"] },
    ],
    metrics: [
      { label: "Concept", value: "Land → Ocean" },
      { label: "Frame time p99", value: "33.3 → 16.8 ms" },
      { label: "Backend", value: "None needed" },
      { label: "Reduced motion", value: "Fully supported" },
    ],
    image:
      "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?w=800&h=600&fit=crop",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "GSAP",
      "Lenis",
    ],
    liveUrl: "https://pokmaswa.geb4v.my.id/",
    githubUrl: "https://github.com/gabrieladvent/pokmaswas-eco",
    featured: true,
    category: "web",
  },

  {
    id: "object-detection-yolov8",
    date: "2024-06",
    role: "ML Engineer",
    title: "Object Detection with YOLOv8",
    description:
      "A web app for object detection with a custom-trained YOLOv8 model — upload a photo or video, paste a YouTube link, or use the live camera, and hear the detected objects read aloud in Indonesian.",
    tagline:
      "A thesis model you can try from a browser, without installing anything.",
    overview:
      "This is the working result of a thesis project: a YOLOv8 model trained to recognise six everyday objects — phones, watches, cars, people, shoes, and bags — wrapped in a Streamlit web app so anyone can try it.\n\n" +
      "The app offers four ways to feed the model. A user can upload an image or take one with the camera, upload a video or pick one of the prepared samples, paste a YouTube URL, or switch on the live camera and watch detections appear in real time. Results are drawn on the image or video as bounding boxes with labels.\n\n" +
      "Detections can also be spoken. The app turns the detected labels into Indonesian speech, so results can be heard as well as seen. The interface is in Indonesian, with a home page that explains how to use it and a short tutorial video.\n\n" +
      "It is deployed on Streamlit Cloud and is intended for education, as the project itself states, rather than production use.",
    challenge:
      "A trained model is only useful if someone else can try it. The task was to turn a model file into something a non-technical person can use from a browser, across very different inputs — a still photo, a video file, a YouTube stream, and a live camera — without it becoming slow or fragile.",
    solution:
      "A thin Streamlit interface over the YOLOv8 model, with one detection routine reused for every source. Live camera runs through WebRTC with a TURN fallback so it works across networks, uploaded and stored videos are processed frame by frame, and the model is loaded once. The result is a single app where the same weights serve images, videos, streams, and the camera.",
    features: [
      {
        title: "Custom YOLOv8 model",
        detail:
          "A model trained on six classes — phone, watch, car, person, shoe, and bag — used with a default confidence threshold of 0.5.",
      },
      {
        title: "Four input sources",
        detail:
          "Uploaded or camera-captured images, uploaded or sample videos, YouTube URLs, and a live camera feed.",
      },
      {
        title: "Real-time detection",
        detail:
          "A WebRTC camera stream with detections drawn live, using STUN and a TURN fallback for connectivity.",
      },
      {
        title: "Spoken results",
        detail:
          "Detected labels are converted to Indonesian speech and played back.",
      },
      {
        title: "Made for non-technical users",
        detail:
          "A guided home page with a tutorial video, an Indonesian interface, and no installation — it runs in the browser.",
      },
    ],
    stackGroups: [
      { label: "Model", items: ["YOLOv8 (Ultralytics)", "PyTorch", "OpenCV"] },
      { label: "App", items: ["Python", "Streamlit", "streamlit-webrtc"] },
      { label: "Extras", items: ["gTTS", "Twilio TURN", "Streamlit Cloud"] },
    ],
    metrics: [
      { label: "Classes", value: "6" },
      { label: "Input sources", value: "4" },
      { label: "Confidence", value: "0.5 default" },
      { label: "Output", value: "Visual + voice" },
    ],
    image:
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&h=600&fit=crop",
    technologies: ["Python", "YOLOv8", "PyTorch", "OpenCV", "Streamlit"],
    githubUrl: "https://github.com/gabrieladvent/thesis-result",
    liveUrl: "https://thesis-detec-result.streamlit.app/",
    featured: true,
    category: "other",
  },

  {
    id: "toko-kelontong",
    date: "2023-01",
    role: "Team of 4",
    title: "Toko Sembako: Inventory & POS",
    description:
      "A plain-PHP point-of-sale and stock system for a small grocery store, with cashier checkout, owner reports and Excel export.",
    tagline:
      "A team-built grocery POS with no framework, from a software engineering course.",
    overview:
      "Toko Sembako is a Software Engineering course project built by a team of four over about six months. It digitises the daily routine of a small grocery store: employees register products, ring up sales and watch stock drop, while the owner manages staff and reads sales and financial reports.\n\n" +
      "The system has two roles. Employees manage the product catalogue (add, view, edit, delete) and run a cart-based checkout. The owner manages employee accounts and views and downloads two reports, one for sales and one for finances, filterable by period.\n\n" +
      "It is deliberately framework-free: procedural PHP pages, a MySQL schema of five tables, Bootstrap 4 for layout and vanilla JavaScript for the interactive parts. That constraint is the point of the project. It shows how far the basics go, and where they stop.",
    challenge:
      "The team had to model a real retail flow (cart, checkout, stock deduction, reporting) with no framework, no ORM and no prior production experience. A sale touches several tables, and a half-finished checkout must not leave stock or reports inconsistent.",
    solution:
      "Checkout uses a staging table. Items are added to a cart table, repeated items merge into one line, and on confirmation the cart is copied into the transaction header and detail tables, stock is decremented in a single joined UPDATE, and the cart is cleared. Reports reuse one join across transactions and details, with period filters and a spreadsheet download for the owner.",
    features: [
      {
        title: "Product management",
        detail:
          "Employees add products with code, name, price and stock, then view, edit and delete them from a list page.",
      },
      {
        title: "Cart-based checkout",
        detail:
          "Items are added to a pending cart; adding the same product again merges quantities, and lines can be edited or removed before the sale is confirmed.",
      },
      {
        title: "Automatic stock deduction",
        detail:
          "Confirming a sale writes the transaction and its line items, subtracts the sold quantities from stock and clears the cart.",
      },
      {
        title: "Employee management",
        detail:
          "The owner adds employees, who receive a code used to sign in, and can view, edit or delete their records.",
      },
      {
        title: "Sales and financial reports",
        detail:
          "The owner opens two report pages built from joined transaction data, with period filters.",
      },
      {
        title: "Excel export",
        detail:
          "Both reports can be downloaded as spreadsheet files for record keeping.",
      },
      {
        title: "Role-based entry",
        detail:
          "Sign-in routes the owner to the reports and employees to the checkout screen.",
      },
    ],
    stackGroups: [
      { label: "Backend", items: ["PHP (procedural)", "MySQLi"] },
      { label: "Database", items: ["MySQL / MariaDB (5 tables)"] },
      {
        label: "Frontend",
        items: [
          "Bootstrap 4",
          "Vanilla JavaScript",
          "SweetAlert",
          "AOS",
          "Bootstrap Icons / Boxicons",
        ],
      },
      { label: "Tooling", items: ["Git & GitHub", "XAMPP-style local setup"] },
    ],
    metrics: [
      { label: "Team size", value: "4" },
      { label: "Duration", value: "~6 months" },
      { label: "User roles", value: "2" },
      { label: "Database tables", value: "5" },
      { label: "Report exports", value: "2" },
    ],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200",
    technologies: ["PHP", "MySQL", "JavaScript", "Bootstrap", "CSS"],
    githubUrl: "https://github.com/gabrieladvent/toko-sembako",
    featured: false,
    category: "web",
  },

  {
    id: "weru-website",
    date: "2024-01",
    role: "Solo Developer",
    title: "Weru Village Website",
    description:
      "A Laravel content website and admin panel for a village in Gunung Kidul, built to publish community activities and local wisdom.",
    tagline: "A village's stories, published by the villagers themselves.",
    overview:
      "Weru Village Website is a community website for a hamlet in Gunung Kidul, Yogyakarta, built as part of my community service (KKN) work programme. It gives the village a public place to publish its activities and local wisdom, and gives a few trusted members an admin panel to manage that content without touching code.\n\n" +
      "The public side has a home page, a community activities page, a local wisdom page, a village profile and individual article pages, plus a contact form that stores visitor messages. The admin side lets approved users write posts with a rich text editor and up to five photos, organise them into categories and sub-categories, and manage user accounts.\n\n" +
      "Because the village's content editors are not developers, the project favours simplicity: a small data model, readable pages and an admin flow that is quick to learn.",
    challenge:
      "The people who would maintain the site were villagers and community volunteers, not developers. The site had to make publishing easy, keep strangers out of the admin area, and stay simple enough that one developer could build and hand it over within a community service programme.",
    solution:
      "I built a small Laravel 10 CMS: posts with slugs, a rich text editor, up to five validated images per article and a two-level category tree for the public pages. Admin access is gated by login, an account-activation approval step and a role check. Public pages read the same posts, so publishing in the admin panel updates the site straight away.",
    features: [
      {
        title: "Public content pages",
        detail:
          "Home, community activities, local wisdom and village profile pages, with readable article pages addressed by slug.",
      },
      {
        title: "Admin post editor",
        detail:
          "Admins write posts with a rich text editor, a headline, a category and a sub-category, and up to five photos per post.",
      },
      {
        title: "Category and sub-category management",
        detail:
          "A two-level category tree that organises articles and drives which public page they appear on.",
      },
      {
        title: "Image upload validation",
        detail:
          "Uploads are limited to JPEG and PNG with a size cap, stored under the public disk and linked to the post.",
      },
      {
        title: "Account approval flow",
        detail:
          "New accounts register as inactive; an admin reviews them on an activation page before they can use the panel.",
      },
      {
        title: "User management",
        detail:
          "Admins list, activate, register and delete users from the dashboard.",
      },
      {
        title: "Contact form",
        detail:
          "Visitors send a name, email and message that are saved to the database.",
      },
      {
        title: "Desktop-only admin",
        detail:
          "Login and admin routes are blocked on phones and tablets by a device-detection middleware.",
      },
    ],
    stackGroups: [
      {
        label: "Backend",
        items: [
          "Laravel 10",
          "PHP 8.1",
          "Laravel Sanctum",
          "Eloquent Sluggable",
        ],
      },
      {
        label: "Frontend",
        items: ["Blade", "Bootstrap", "JavaScript", "Trix editor"],
      },
      { label: "Database", items: ["MySQL", "Eloquent migrations"] },
      { label: "Tooling", items: ["Vite", "Laravel Pint", "Git & GitHub"] },
    ],
    metrics: [
      { label: "Role", value: "Solo developer" },
      { label: "Public pages", value: "5" },
      { label: "Admin screens", value: "9" },
      { label: "Photos per post", value: "Up to 5" },
      { label: "Framework", value: "Laravel 10" },
    ],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200",
    technologies: ["Laravel", "PHP", "MySQL", "Bootstrap", "JavaScript"],
    githubUrl: "https://github.com/gabrieladvent/website-pedukuhan",
    featured: false,
    category: "web",
  },

  {
    id: "lms-project",
    date: "2025-11",
    role: "Full Stack",
    title: "LMS Project",
    description:
      "A learning management platform: an admin panel for organizing courses, categories, and materials, a React student area, and a data model that already covers quizzes with anti-cheat, assignments, discussions, and enrollment progress.",
    tagline:
      "A learning platform built data-model first, so quizzes, assignments, and progress had a solid place to land.",
    overview:
      "This LMS is a Laravel application with two faces. Instructors and admins work in a Filament panel where courses, course categories, and course materials are managed, with access controlled by roles and permissions. Students sign in to a React interface built with Inertia, with a dashboard, a profile, password settings, and a light/dark appearance switch.\n\n" +
      "The foundation is the domain model. Courses hold materials of different types and belong to categories; students enroll with a status, a progress percentage, and a final grade. Quizzes support time limits, attempt limits, randomised questions and answers, a passing score, and optional anti-cheat rules that record violations — tab switching, window blur, copy-paste, right click, leaving fullscreen, multiple tabs, and exceeding the time. Assignments take submissions with allowed file types, and each course has discussions with replies.\n\n" +
      "Every change to the data can be traced through an activity log, accounts carry a status, and the permission set is generated and seeded so a fresh install comes up with working roles.\n\n" +
      "The student-facing learning flow is the next layer: the schema and policies are in place, and the dashboard is a working shell waiting to be connected to real progress.",
    challenge:
      "An LMS has two very different users — the person who builds a course and the person who takes it — and a lot of behaviour that is easy to bolt on badly: grading, attempts, deadlines, and keeping online quizzes honest. The risk is building screens first and discovering the data can't express the rules.",
    solution:
      "The data model came first: UUID-keyed tables for courses, enrollments, quizzes, attempts, violations, assignments, submissions, and discussions, with enums for statuses and violation types so the rules are explicit. On top of that, Filament gives instructors a complete admin panel with generated roles and permissions, while Inertia and React provide a typed student interface that can be connected to the same models without a separate API.",
    features: [
      {
        title: "Course administration",
        detail:
          "Course categories, courses, and course materials managed in a Filament panel, with list, view, create, and edit pages and a relation manager from category to courses.",
      },
      {
        title: "Roles and permissions",
        detail:
          "Role-based access through Filament Shield and Spatie Permission, with permission sets seeded per role and policies on courses, categories, and materials.",
      },
      {
        title: "Quizzes with anti-cheat",
        detail:
          "Timed quizzes with attempt limits, randomised order, and a passing score, plus optional anti-cheat that records violations such as tab switching, copy-paste, and leaving fullscreen against a configurable maximum.",
      },
      {
        title: "Assignments and discussions",
        detail:
          "Assignments with submissions and allowed file types, and discussion threads with replies per course.",
      },
      {
        title: "Enrollment and progress",
        detail:
          "Students enroll with a status, a progress percentage, and a final grade, ready to feed a learner dashboard.",
      },
      {
        title: "Student interface",
        detail:
          "A React and Inertia interface with authentication, a dashboard shell, profile and password settings, a light/dark appearance switch, and a reusable component library built on Radix UI.",
      },
    ],
    stackGroups: [
      {
        label: "Backend",
        items: ["Laravel 11", "PHP 8.2+", "Spatie Permission", "Activitylog"],
      },
      {
        label: "Admin",
        items: ["Filament 4", "Filament Shield", "Media Library"],
      },
      {
        label: "Frontend",
        items: [
          "Inertia.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Radix UI",
        ],
      },
      { label: "Quality & ops", items: ["Pest", "GitHub Actions", "Husky"] },
    ],
    metrics: [
      { label: "Domain models", value: "16" },
      { label: "Anti-cheat signals", value: "8" },
      { label: "Access control", value: "Roles & policies" },
      { label: "Tests", value: "Pest" },
    ],
    image:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop",
    technologies: [
      "Laravel",
      "Filament",
      "Inertia.js",
      "React TypeScript",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/gabrieladvent/lms-project",
    liveUrl: "https://lms.geb4v.my.id",
    featured: true,
    category: "web",
  },

  {
    id: "task-tracker",
    date: "2026-10",
    role: "Solo Developer",
    title: "Task Tracker",
    description:
      "A sprint-based task tracker for developers: periods, projects, three board views, an activity trail for every task, and a way to see which work keeps sliding from day to day.",
    tagline:
      "A task tracker that notices when something has been 'today's task' for two weeks.",
    overview:
      "Task Tracker is built for how a developer's day actually goes. Work is organised into periods — sprints, months, or quarters — and projects, and every task carries a priority, a status, story points, notes, and a linked pull request. A period can be viewed as a list, as a calendar, or as a Kanban board with drag-and-drop.\n\n" +
      "Unfinished work is carried forward rather than lost: a command copies incomplete tasks from one day to the next, and the period page can generate them on demand. Because each copy is a new row, the app tracks the whole chain and shows only the newest version in the all-tasks list, so the same piece of work is never counted many times.\n\n" +
      "That chain is also what makes the tracker honest. A task that rolls over day after day looks normal on any single board, so the app counts how many times each chain has been carried over and flags the ones that have slid past a threshold. Every task also keeps its own trail — created, carried over, status changed, field changed, pull request linked, deleted, restored — which feeds a daily activity digest that can be exported to Excel.\n\n" +
      "Around the core sit period reports with an Excel export, a separate tech-dev backlog whose items can be promoted into real tasks, and notes that can be pinned, archived, and restored from a trash.",
    challenge:
      "Most task apps show you today. The failure they hide is work that quietly slides: it is copied into a new day, looks fresh, and never finishes. Tracking that means treating a task as a chain across days rather than a single row, without letting the duplicates inflate every count.",
    solution:
      "Carry-over creates a new version of the task and records the move, so each task has a chain whose length is measurable. Dedicated services collapse chains in SQL — so pagination counts pieces of work, not rows — and surface the stuck ones. Observers write every change into an activity log, which powers the per-task timeline and the daily digest, and reports snapshot a period for export.",
    features: [
      {
        title: "Periods, projects, and tasks",
        detail:
          "Sprints, months, or quarters with colour-coded projects, and tasks with priority, status, story points, notes, and a linked pull request.",
      },
      {
        title: "Three ways to see a period",
        detail:
          "A list, a calendar, and a Kanban board with drag-and-drop across status columns, filterable by project.",
      },
      {
        title: "Carry-over with chains",
        detail:
          "Incomplete tasks are copied into the next day by a command or on demand, and the all-tasks list collapses each chain to its newest version.",
      },
      {
        title: "Stuck-task detection",
        detail:
          "A task carried over repeatedly is flagged, because the chain reveals what any single day's board hides.",
      },
      {
        title: "Activity trail and daily digest",
        detail:
          "Every creation, carry-over, status or field change, PR link, deletion, and restore is recorded per task, summarised in a daily digest with Excel export.",
      },
      {
        title: "Reports and tech-dev backlog",
        detail:
          "Period reports grouped by project with completed-versus-total and story points, exportable to Excel, plus a separate technical backlog whose items can be moved into a period.",
      },
      {
        title: "Notes and trash",
        detail:
          "Pinned and archived notes, and a trash that restores or permanently deletes tasks, projects, and notes.",
      },
    ],
    stackGroups: [
      {
        label: "Backend",
        items: ["Laravel 12", "PHP 8.2+", "MySQL", "Laravel Excel"],
      },
      {
        label: "Frontend",
        items: [
          "Inertia.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "dnd-kit",
          "Framer Motion",
        ],
      },
      { label: "Quality & ops", items: ["Pest", "GitHub Actions", "Husky"] },
    ],
    metrics: [
      { label: "Views", value: "List · Calendar · Kanban" },
      { label: "Task statuses", value: "8" },
      { label: "Activity events", value: "7 types" },
      { label: "Tests", value: "150+" },
    ],
    image:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop",
    technologies: [
      "Laravel",
      "Inertia.js",
      "React TypeScript",
      "Tailwind CSS",
      "MySQL",
    ],
    githubUrl: "https://github.com/gabrieladvent/task-tracker",
    featured: false,
    category: "web",
  },

  {
    id: "restaurant-order-app",
    date: "2026-12",
    role: "Full Stack",
    title: "Self-Ordering Restaurant System",
    description:
      "A dine-in self-ordering system: guests order from their phone without an account, cashiers and admins run a console, and the kitchen works from a display — all on one API where the database enforces the rules.",
    tagline:
      "Scan the table's QR, order, and watch it reach the kitchen — with an API built so two people ordering at once can't break the books.",
    overview:
      "This system moves a restaurant's ordering from the waiter's notepad to the guest's phone. A guest scans the QR code at a table, joins that table's session without registering, browses the menu, and orders. Staff sign in to a console with a username and PIN, and the kitchen works from a display that shows what to cook and moves each item from started to ready to served.\n\n" +
      "It is built as three front-end apps — customer, console, and kitchen display — over one Laravel API, with a frontend that was first developed against a mock server written to the same contract. Switching to the real backend is a single environment variable.\n\n" +
      'The backend is organised as a modular monolith with a strict rule about how data changes: every write goes through a single Action class, statuses move only through state machines, and money is stored as whole rupiah in integer columns. Table sessions, order numbers, and payments are protected by PostgreSQL partial unique indexes, so "one active session per table" is enforced by the database itself rather than hoped for in code.\n\n' +
      "The project is built epic by epic, each with its own test-first plan. Identity, the catalog, tables and sessions, ordering, and the kitchen are in place; payment, refunds, shifts, and reporting follow.",
    challenge:
      "A restaurant is a place where many people act at once on the same things: several guests at one table, a cashier and a guest touching the same order, a kitchen moving items while a guest cancels one. Mistakes here are money mistakes, and a frontend can't be trusted to prevent them.",
    solution:
      "The frontend never calculates binding money, decides a status, or enforces authorization — the API does all three. On the backend, Actions are the only door for writes, state machines own every status change, amounts are integers, and the invariants that matter are partial unique indexes tested with real concurrent runs against PostgreSQL in CI. Every endpoint is documented as a Bruno request in the same change as the route, and a test fails the build if one is missing.",
    features: [
      {
        title: "Table sessions by QR",
        detail:
          "Guests join a table's session from a QR code with no account; one active session per table is guaranteed by the database, and devices can be revoked.",
      },
      {
        title: "Menu and ordering",
        detail:
          "A catalog with categories, note presets, and photos, and ordering with sequential order numbers, item cancellation, refund requests, and a payment-method switch.",
      },
      {
        title: "Kitchen display",
        detail:
          "A board of items that move through start, ready, and served, with rejection, driven by the same state machine as the API.",
      },
      {
        title: "Staff identity and audit",
        detail:
          "Username and PIN sign-in with lockout, role-based access, PIN tickets for sensitive actions, and an audit log of changes.",
      },
      {
        title: "Money done carefully",
        detail:
          "Whole rupiah in integer columns, no floats, with regression tests guarding total, partial refund, and rounding rules.",
      },
      {
        title: "Contract-first delivery",
        detail:
          "A mock server and a real API share one response envelope, and 67 documented requests are covered by a test that fails when one is missing.",
      },
    ],
    stackGroups: [
      {
        label: "Backend",
        items: ["Laravel 13", "PHP 8.4", "PostgreSQL 18", "Sanctum"],
      },
      {
        label: "Frontend",
        items: [
          "React 19",
          "TypeScript",
          "Vite",
          "Tailwind CSS",
          "TanStack Query",
          "Zustand",
        ],
      },
      {
        label: "Quality & ops",
        items: ["PHPUnit", "Pint", "GitHub Actions", "Bruno"],
      },
    ],
    metrics: [
      { label: "Apps", value: "Customer · Console · KDS" },
      { label: "Documented endpoints", value: "67" },
      { label: "Epics built", value: "6 of 13" },
      { label: "Money", value: "Integer rupiah" },
    ],
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop",
    technologies: [
      "Laravel",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/gabrieladvent/be-self-booking",
    featured: false,
    category: "web",
  },

  {
    id: "tka-assessment-website",
    date: "2026-06",
    role: "Full Stack",
    title: "TKA Assessment Website",
    description:
      "An online academic assessment platform for elementary and junior high school students — from blueprint and question bank, through review, to a live, monitored exam and a leaderboard — designed for thousands of simultaneous test-takers.",
    tagline:
      "A standardized test, run end to end: write it, review it, sit it, watch it live, and publish the results.",
    overview:
      "TKA Assessment supports standardized academic testing for sixth-grade elementary and ninth-grade junior high students. It covers the whole life of an exam in one system, for four kinds of users: super admins, question writers, reviewers, and students.\n\n" +
      "Exams begin as a blueprint — a grid of subjects and indicators — that question writers fill with a bank of questions. Questions can be single choice, complex multiple choice, or category-based, can share a reading stimulus, and are reviewed by a second person with comments and approval before they can be used. Exams are then assembled, scheduled, and opened with a token.\n\n" +
      "On the day, students take the exam in a reactive interface with a timer and autosaved answers. Teachers watch it live: who is in progress, how much time is left, how many questions are answered. They can pause and resume one student or the whole room, and a proctoring mode — none, basic, or strict — controls fullscreen, copy-paste, and violation limits. Results feed reports with Excel export, and a live leaderboard ranks students and schools.\n\n" +
      "Behind the scenes it is built to hold up: queued jobs open and close exams, pause and close operations run in chunks so a thousand-student room doesn't stall, and bulk imports bring in schools, students, and teachers.",
    challenge:
      "An exam is the worst moment for software to be slow or wrong. Thousands of students start at once, a student's connection drops, an invigilator pauses a whole room, and the deadline arrives — and every one of those has to leave scores correct and nobody locked out.",
    solution:
      "Work that touches many students runs in queued, chunked jobs instead of one long request, so closing or pausing a large exam no longer holds a lock for minutes. Answers are saved as the student goes, live state is pushed over WebSockets, and an audit of the exam and pause flow found and fixed sixteen bugs — including race conditions and students locked out after a pause — documented one by one. The interface is Livewire, so the exam-taking flow stays reactive without full page reloads.",
    features: [
      {
        title: "Blueprint and question bank",
        detail:
          "Subject and indicator blueprints, a question bank with three question types, shared stimuli, and answer explanations.",
      },
      {
        title: "Review workflow",
        detail:
          "Questions and blueprints go through reviewers with comments and reactions, and approval states before use.",
      },
      {
        title: "Exam portal",
        detail:
          "Exams assembled from packages, scheduled with activation and closing handled by jobs, opened with a token, and scored by the highest, latest, average, or first attempt.",
      },
      {
        title: "Live monitoring and pause",
        detail:
          "A real-time view of who is taking the exam and how far along, with pause and resume per student or for everyone, pushed over WebSockets.",
      },
      {
        title: "Proctoring modes",
        detail:
          "None, basic, or strict modes that control fullscreen, copy-paste blocking, activity tracking, and the number of violations allowed.",
      },
      {
        title: "Reports and leaderboard",
        detail:
          "Detailed results and statistics with Excel export, and live rankings of students and schools.",
      },
      {
        title: "Master data and imports",
        detail:
          "Provinces, cities, districts, schools, students, and teachers, with queued bulk import and role-based permissions.",
      },
    ],
    stackGroups: [
      {
        label: "Backend",
        items: ["Laravel 11", "PHP 8.2+", "MySQL", "Queues (Redis optional)"],
      },
      {
        label: "Frontend",
        items: ["Livewire 3", "Volt", "Blade", "Tailwind CSS"],
      },
      { label: "Real-time", items: ["Laravel Reverb"] },
      {
        label: "Quality & ops",
        items: ["Pest", "GitHub Actions", "Deploy / rollback scripts"],
      },
    ],
    metrics: [
      { label: "Designed for", value: "3,000 / exam" },
      { label: "Roles", value: "4" },
      { label: "Bugs audited & fixed", value: "16" },
      { label: "Real-time", value: "WebSockets" },
    ],
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop",
    technologies: [
      "Laravel",
      "Livewire",
      "Tailwind CSS",
      "MySQL",
      "Laravel Reverb",
    ],
    githubUrl: "https://github.com/gabrieladvent/tka-assessment",
    featured: false,
    category: "web",
  },

  {
    id: "laundry-management",
    date: "2025-07",
    role: "Solo Developer",
    title: "Laundry Management System",
    description:
      "A back-office system for a laundry business: customers, orders through every wash stage, partial payments, machines, supplies, expenses, and a profit report — in one Filament admin panel.",
    tagline:
      "Everything a laundry counter needs, from the moment the bag is dropped off to the moment it's picked up and paid for.",
    overview:
      "This system runs the day-to-day of a laundry business from one admin panel. Staff register customers, take in an order with its items and services, and follow it through every stage — pending, in progress, washing, drying, ironing, ready, and delivered — while the order also records pickup and delivery details, dates, and addresses.\n\n" +
      "Payment is handled the way a laundry counter actually works. An order can be unpaid, partly paid, or paid; the system works out the amount paid, the change due, and the amount remaining, flips the order to paid once it is covered, and keeps a history of each payment. Discounts and additional services are part of the order, and prices come from service categories.\n\n" +
      "Behind the counter, it tracks the business itself: washing, drying, and ironing machines with their status and usage, supplies such as detergent, softener, bleach, and starch with stock levels and a record of every movement, and expenses by category — detergent, electricity, water, maintenance, salary, and more.\n\n" +
      "A report page brings it together. For any date range it adds up sales and expenses and shows income, expense, and net profit with the individual entries behind them.",
    challenge:
      "A laundry looks simple until you list what it really has to track: items that move through several physical stages, customers who pay in parts, machines that break, supplies that run out, and a profit that depends on all of it. The system had to cover that without becoming a heavy application for a small business.",
    solution:
      "Build on Filament so the back office is generated from clear resources instead of hand-built screens, and put the parts that must be correct into plain services. Payment logic lives in a service that runs inside a database transaction, validates the amounts, and records every change. Statuses, payment states, machine types, and stock levels are enums, so the same values drive forms, filters, and reports.",
    features: [
      {
        title: "Customers and orders",
        detail:
          "Customer records, and orders with items, services, additional services, and discounts, tracked from pending through washing, drying, and ironing to ready and delivered.",
      },
      {
        title: "Pickup and delivery details",
        detail:
          "Each order records pickup and delivery type, dates, and addresses alongside its status.",
      },
      {
        title: "Payments that handle part-payment",
        detail:
          "Unpaid, partial, and paid states, change and remaining amount calculated automatically, an order marked paid when covered, and a transactional payment history.",
      },
      {
        title: "Machines",
        detail:
          "Washing, drying, and ironing machines with an available, in-use, maintenance, or broken status and a usage record.",
      },
      {
        title: "Supplies and expenses",
        detail:
          "Stock of detergent, softener, bleach, and starch with out-of-stock, low, and normal levels and a transaction history, plus expenses by category.",
      },
      {
        title: "Profit report",
        detail:
          "For a chosen date range, total income, total expense, and net profit with the orders and expenses behind them.",
      },
    ],
    stackGroups: [
      { label: "Backend", items: ["Laravel 11", "PHP 8.2+"] },
      { label: "Admin", items: ["Filament 3", "Media Library", "Flatpickr"] },
    ],
    metrics: [
      { label: "Order stages", value: "7" },
      { label: "Payment states", value: "3" },
      { label: "Admin resources", value: "10" },
      { label: "Reports", value: "Income · Expense · Profit" },
    ],
    image:
      "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=800&h=600&fit=crop",
    technologies: ["Laravel", "Filament", "Tailwind CSS"],
    githubUrl: "https://github.com/gabrieladvent/loundry-filament",
    featured: false,
    category: "web",
  },

  {
    id: "library-management",
    date: "2025-03",
    role: "Solo Developer",
    title: "Library Management System",
    description:
      "A library management system for a school: members and classes, a book catalog with categories, borrowing and extension, automatic overdue marking, and Excel and PDF reports.",
    tagline:
      "A school library's daily routine — who has which book, until when, and what is overdue — kept in one place.",
    overview:
      "This system digitises the day-to-day work of a school library. Librarians sign in to a dashboard that shows the number of new borrowers, books, and users, with a chart of the week's borrowing, and manage the data behind it from one sidebar: members, classes, books, and categories.\n\n" +
      "Members are students organised by class, each with a biodata record. The catalog holds each book's category, ISBN, authors, and cover image, with an ISBN that must be unique. Book identifiers are encrypted in URLs rather than exposed as plain numbers.\n\n" +
      "A loan records the book, the member, the librarian who served it, the loan date, the expected return date, and the actual return date. It moves through four statuses — borrowed, extended, returned, and late — and a scheduled command checks the dates and marks overdue loans as late automatically, so the librarian never has to hunt for them.\n\n" +
      "The reports page filters loans by loan date, return date, and status and exports the result to Excel or PDF, ready to print or hand over.",
    challenge:
      "A school library runs on paper and memory: which books are out, who has them, and which are overdue. The system had to replace that with something a librarian could learn in minutes — and with overdue status that updates itself instead of depending on someone remembering to check.",
    solution:
      "A deliberately lightweight CodeIgniter 4 application: a clear model per entity, an authentication filter on the protected routes, per-page JavaScript for the table and form interactions, and a scheduled command that does the overdue check. Reports reuse the same filtered query for both the Excel and PDF exports.",
    features: [
      {
        title: "Catalog and categories",
        detail:
          "Books with category, unique ISBN, authors, and cover image, managed alongside a category list.",
      },
      {
        title: "Members and classes",
        detail:
          "Student members organised by class, each with a biodata record, and class management.",
      },
      {
        title: "Borrowing and extension",
        detail:
          "Loans with expected and actual return dates, the serving librarian, and the statuses borrowed, extended, returned, and late.",
      },
      {
        title: "Automatic overdue marking",
        detail:
          "A scheduled command compares each loan's expected return date with today and marks overdue loans as late.",
      },
      {
        title: "Dashboard",
        detail:
          "Counts of new borrowers, books, and users with a weekly borrowing chart.",
      },
      {
        title: "Reports in Excel and PDF",
        detail:
          "Loans filtered by loan date, return date, and status, exported to Excel or PDF.",
      },
    ],
    stackGroups: [
      { label: "Backend", items: ["CodeIgniter 4", "PHP 8.1+", "MySQL"] },
      { label: "Reports", items: ["PhpSpreadsheet", "mPDF"] },
      { label: "Frontend", items: ["JavaScript", "CSS"] },
    ],
    metrics: [
      { label: "Loan statuses", value: "4" },
      { label: "Reports", value: "Excel · PDF" },
      { label: "Overdue check", value: "Scheduled" },
      { label: "Entities", value: "Books · Members · Loans" },
    ],
    image:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&h=600&fit=crop",
    technologies: ["CodeIgniter 4", "MySQL", "JavaScript", "CSS"],
    githubUrl: "https://github.com/gabrieladvent/library",
    featured: false,
    category: "web",
  },

  {
    id: "school-website-template",
    date: "2026-06",
    role: "Full Stack",
    title: "School Website Template (Single-Tenant)",
    description:
      "A reusable school website where the whole identity — name, logo, colours, fonts, contact, modules, and content — is set from an admin panel, so a new school's site is a deploy and a settings form, not a code change.",
    tagline:
      "One codebase, one deploy per school, and nothing about the school hard-coded.",
    overview:
      "This template is built around one rule: a deployment serves one school, and everything that makes it that school lives in the admin panel. The code never changes between schools; the Settings page does.\n\n" +
      "Branding is a runtime theme. Admins choose from four colour presets and three style packs that set typography and corner radius, or upload a logo and let the system derive the palette: it builds a colour ramp from the main colour and checks its contrast against white so text stays readable. Changes apply on save, with no rebuild or redeploy.\n\n" +
      "Content is modular. Core pages — home, profile with sub-profiles, teachers and staff, facilities, and contact — are always there, while admissions information, news, achievements, extracurriculars, gallery, agenda, and a configurable faith and values section can be switched on or off per school. Turning a module off removes it from navigation and the homepage and makes its routes return a clean 404.\n\n" +
      "The public site is server-rendered with Livewire and Blade for speed and SEO — sitemap, robots, Open Graph, Schema.org School markup, and per-page meta — localised to Indonesian dates and the school's own time zone, and built mobile-first with a skip link and visible keyboard focus. Non-technical staff run it through a Filament panel with a rich text editor, media uploads, and role-based permissions.",
    challenge:
      "Reusable templates usually fail in one of two ways: either each new school means editing code, or the options multiply until the settings screen is as complicated as the code it replaced. The template also has to look distinct for every school while staying accessible, and has to be something school staff, not developers, can operate.",
    solution:
      "A single source of truth for configuration, split into three clear layers: infrastructure in the environment file, identity and theme in the Settings page, and content in the panel. The theme is generated at runtime from CSS variables, so branding is data rather than code, and contrast is checked when it is saved. Modules are toggled by one helper that both hides navigation and enforces the 404, so a disabled module can't be reached by guessing a URL.",
    features: [
      {
        title: "Runtime theming",
        detail:
          "Four colour presets, three style packs, or a palette derived from the school's logo with an automatic colour ramp and a WCAG contrast check.",
      },
      {
        title: "Modules on and off",
        detail:
          "News, achievements, extracurriculars, gallery, agenda, admissions info, and a faith and values section toggle per school — menus, homepage sections, and routes follow, with a clean 404 when off.",
      },
      {
        title: "Settings as the single source of truth",
        detail:
          "Identity, theme, contact, social links, modules, admissions, analytics, and time zone in one Settings page, kept apart from infrastructure config.",
      },
      {
        title: "Admin panel for school staff",
        detail:
          "A Filament panel for news, pages, teachers, facilities, achievements, galleries, agenda, and contact messages, with a rich text editor, media uploads, and role-based permissions.",
      },
      {
        title: "SEO built in",
        detail:
          "Sitemap, robots, Open Graph, Schema.org School markup, and per-page meta, on a server-rendered public site.",
      },
      {
        title: "Indonesian, accessible, responsive",
        detail:
          "Indonesian dates with WIB, WITA, or WIT handling, a mobile-first layout, a skip-to-content link, and visible keyboard focus.",
      },
    ],
    stackGroups: [
      {
        label: "Backend",
        items: ["Laravel 13", "PHP 8.4", "SQLite / MySQL / PostgreSQL"],
      },
      {
        label: "Admin",
        items: [
          "Filament 5",
          "Filament Shield",
          "Spatie Settings",
          "Media Library",
        ],
      },
      {
        label: "Public site",
        items: ["Livewire 3", "Blade", "Alpine.js", "Tailwind CSS v4"],
      },
    ],
    metrics: [
      { label: "Colour presets", value: "4" },
      { label: "Style packs", value: "3" },
      { label: "Optional modules", value: "7" },
      { label: "Deploy model", value: "1 school / deploy" },
    ],
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=600&fit=crop",
    technologies: [
      "Laravel",
      "Filament",
      "Livewire",
      "Alpine.js",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/gabrieladvent/single-tenancy-landing-page",
    liveUrl: "https://school.geb4v.my.id/",
    featured: true,
    category: "web",
  },

  {
    id: "kanisius-yogyakarta-website",
    date: "2023-07",
    role: "Lead Developer",
    title: "Kanisius Student Data Platform",
    description:
      "A Laravel platform where Kanisius schools upload student data as Excel files and the foundation consolidates, filters and exports it as reports.",
    tagline: "One place for student data across every Kanisius school.",
    overview:
      "This platform centralises student records for Yayasan Kanisius Yogyakarta. Each school's operator uploads its student data as an Excel file, and the foundation's staff review, process and consolidate those uploads into one dataset, replacing scattered spreadsheets.\n\n" +
      "There are two roles. School operators have their own dashboard to upload files, see their upload history and view their students' data. Foundation staff manage operator accounts and schools, set when the upload portal opens and closes, receive a notification for every submission, and generate filtered reports across all schools.\n\n" +
      "Kindergartens and the higher levels are handled as separate data sets with their own archives, because their spreadsheets have different columns. The reports can be filtered by school, level, class group, religion, gender, zoning, assistance programme and income, and downloaded as Excel files.",
    challenge:
      "Each school kept its own student data in its own spreadsheet, so the foundation could not see the whole picture without manually merging files. Uploads arrived in different shapes, kindergartens used different columns, and the foundation needed control over when schools could submit.",
    solution:
      "I built an upload-and-consolidate pipeline. Operators submit a validated .xlsx file within a window the foundation sets; the file is read with PhpSpreadsheet, normalised, and merged into the student tables, with separate handling and archives for kindergarten data. The foundation is notified of each submission, can download and update records, and gets a filterable report that exports to Excel. Spatie Permission keeps the two roles separated.",
    features: [
      {
        title: "Excel upload per school",
        detail:
          "Operators upload an .xlsx file of up to 20 MB, validated before it is read, using a downloadable template.",
      },
      {
        title: "Consolidated student data",
        detail:
          "Submissions are parsed and merged into central student tables, with a separate flow and archive for kindergarten data.",
      },
      {
        title: "Upload portal scheduling",
        detail:
          "The foundation sets the window in which schools may submit, with validation that the end comes after the start.",
      },
      {
        title: "Submission notifications",
        detail:
          "Every upload creates a database notification for the foundation, including the school and an optional comment.",
      },
      {
        title: "Role-based dashboards",
        detail:
          "Foundation and school roles see different dashboards and menus, enforced by Spatie Permission.",
      },
      {
        title: "Filtered reports",
        detail:
          "Reports can be filtered by school, level, class group, religion, gender, zoning, assistance programme and income.",
      },
      {
        title: "Excel export",
        detail:
          "Report results download as Excel files for the foundation's records.",
      },
      {
        title: "Account management",
        detail:
          "The foundation adds, edits and removes operator accounts and views the list of schools.",
      },
      {
        title: "Guides and tutorials",
        detail:
          "Built-in user guide and video tutorial pages help non-technical operators use the portal.",
      },
    ],
    stackGroups: [
      {
        label: "Backend",
        items: [
          "Laravel 10",
          "PHP 8.1",
          "Spatie Permission",
          "Laravel Sanctum",
        ],
      },
      {
        label: "Data & files",
        items: ["MySQL", "Maatwebsite Excel", "PhpSpreadsheet", "DomPDF"],
      },
      { label: "Frontend", items: ["Blade", "Bootstrap", "JavaScript"] },
      { label: "Tooling", items: ["Vite", "Git & GitHub"] },
    ],
    metrics: [
      { label: "User roles", value: "2" },
      { label: "School levels handled", value: "Kindergarten + others" },
      { label: "Max upload size", value: "20 MB" },
      { label: "Report filters", value: "8+" },
      { label: "Framework", value: "Laravel 10" },
    ],
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200",
    technologies: [
      "Laravel",
      "PHP",
      "MySQL",
      "Bootstrap",
      "Excel/PhpSpreadsheet",
    ],
    githubUrl: "https://github.com/gabrieladvent/website-kanisius",
    featured: false,
    category: "web",
  },

  {
    id: "koperasi-management",
    date: "2026-07",
    role: "Full Stack",
    title: "Cooperative (KSP) Management System",
    description:
      "An internal system for a savings & loan cooperative — member records, savings, loans, installments and salary deductions — built so the balances can be trusted: derived from transactions, corrected by reversal, and fully audited.",
    tagline:
      "A cooperative's books, moved off Excel and onto rules the system enforces — where no transaction is ever deleted, only reversed.",
    overview:
      "The system replaces manual, spreadsheet-based bookkeeping at a government employees' cooperative. Its members are civil servants and contract staff, so paying by salary deduction is the main way both savings and installments arrive, alongside paying in person.\n\n" +
      "It models the cooperative's real rules rather than a generic ledger. Mandatory savings follow the member's grade, holiday savings are optional and flexible, and a shopping-balance scheme can only be spent at the cooperative's store. Short-term loans carry no deductions and are repaid in a month; long-term loans deduct an admin fee and a mandatory loan saving at disbursement, then run on a schedule where each installment is principal, a service charge, and a time-deposit saving that stays the member's.\n\n" +
      "The back office is built for the people who run it day to day: batch salary deductions and batch installment payments, early settlement, arrears tracking, a loan blacklist, Excel import of members, printable receipts and loan forms, reports with exports, and a dashboard for watching the cooperative's position ahead of the annual meeting.\n\n" +
      "Access is tiered — super admin, board, and staff — and every addition, change, and cancellation records who did it and when.",
    challenge:
      "A cooperative holds its members' money, so a wrong balance is a real problem for a real person. The rules are particular — grade-based amounts, deductions at disbursement, installments with three components, savings that return when a loan is paid — and the work happens in bulk, at month end, by people who must not be able to record the same thing twice.",
    solution:
      "Balances are derived from transactions rather than edited, money is stored as exact decimals, and writes run inside database transactions. Corrections are reversals, never deletions, and transactions are idempotent so a repeated click cannot record twice. The business rules live in dedicated services — loan calculation, payment allocation, early settlement, arrears, batch deductions — covered by a large Pest suite and run through CI on every change. A token-secured Store API lets the cooperative's shop spend a member's shopping balance safely.",
    features: [
      {
        title: "Member and savings management",
        detail:
          "Members by agency and grade, with the cooperative's savings types — principal, grade-based mandatory, optional holiday, voluntary, and a shopping balance — plus withdrawals through an approval workflow.",
      },
      {
        title: "Loans with the real deductions",
        detail:
          "Short-term and long-term loans with admin fee and mandatory-saving deductions computed automatically, an installment schedule generated on disbursement, and a blacklist that blocks new loans.",
      },
      {
        title: "Installments and early settlement",
        detail:
          "Each installment splits into principal, service charge, and a time-deposit saving; payments can be allocated, paid in batch, or settled early.",
      },
      {
        title: "Batch salary deduction",
        detail:
          "Month-end deductions for savings and installments recorded in bulk per agency, with a recap export for the payroll side.",
      },
      {
        title: "Integrity by design",
        detail:
          "Exact decimals, database transactions, an audit log of every change, reversal instead of deletion, and idempotent transactions.",
      },
      {
        title: "Store API for the cooperative's shop",
        detail:
          "A Sanctum-secured API where a registered store client can verify a member, check the shopping balance, deduct, and refund — idempotently and with an audit trail.",
      },
      {
        title: "Reports, receipts, and import",
        detail:
          "Deposit, installment, reconciliation, and time-deposit reports with Excel and PDF output, printable receipts, and Excel import of members.",
      },
    ],
    stackGroups: [
      {
        label: "Backend",
        items: ["Laravel 12", "PHP 8.2+", "MySQL", "Sanctum"],
      },
      { label: "Admin UI", items: ["Filament 3", "Livewire", "Tailwind CSS"] },
      {
        label: "Quality & ops",
        items: ["Pest", "Pint", "GitHub Actions", "Husky"],
      },
    ],
    metrics: [
      { label: "Tests", value: "800+" },
      { label: "Money", value: "Exact decimals" },
      { label: "Corrections", value: "Reversal only" },
      { label: "Integration", value: "Store API" },
    ],
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop",
    technologies: ["Laravel", "Filament", "Livewire", "MySQL", "Tailwind CSS"],
    githubUrl: "https://github.com/gabrieladvent/kopekoma-system",
    featured: false,
    category: "web",
  },
];

export const experiences: Experience[] = [
  {
    id: "fullstack-dev-konnco",
    company: "PT. Sahabat Inovasi Teknologi (Konnco Studio)",
    logo: "/logos/konnco.png",
    position: "Middle Full Stack Developer",
    startDate: "2025-05",
    endDate: "Present",
    description: `Middle Full Stack Developer at Konnco Studio, responsible for frontend and backend development of web and mobile applications, 
                including feature implementation, system maintenance, bug fixing, and payment gateway integration. 
                Actively collaborate with cross-functional teams to deliver scalable, secure, and client-oriented solutions.`,
    technologies: [
      "React",
      "PHP",
      "Golang",
      "Node.js",
      "PostgreSQL",
      "MySQL",
      "Redis",
    ],
  },
  {
    id: "fullstack-dev-vega",
    company: "PT. Bintang Utara Nusantara (Vega)",
    logo: "/logos/vega.png",
    position: "Full Stack Developer",
    startDate: "2023-11",
    endDate: "2025-05",
    description: `Full Stack Developer with cross-functional IT responsibilities, including internal web application development using CodeIgniter 4, 
                server procurement and configuration, deployment, and system maintenance. 
                Also handled IT support, DevOps-related tasks, and served as a technical point of contact for internal systems, 
                gaining strong exposure to enterprise IT operations.`,
    technologies: [
      "CodeIgniter 4",
      "JavaScript",
      "Figma",
      "Bootstrap",
      "MySQL",
      "Grafana",
    ],
  },
  {
    id: "fullstack-dev-kanisius",
    company: "Yayasan Kanisius Cabang Yogyakarta",
    logo: "/logos/kanisius.png",
    position: "Lead Full Stack Developer (Internship)",
    startDate: "2023-06",
    endDate: "2023-08",
    description: `Lead Full Stack Developer Intern responsible for leading a small development team to build an internal web application 
                connecting foundation schools with the central office. 
                Handled task coordination, code reviews, and contributed to both frontend and backend development, 
                strengthening leadership, communication, and collaboration skills.`,
    technologies: ["Laravel", "JavaScript", "Figma", "Bootstrap", "MySQL"],
  },
];
