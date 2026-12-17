// ---------------------------------------------------------------------------
// Single source of truth for site copy. Edit this file to update the site —
// no need to touch component code for text changes.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Ting",
  role: "Architect / Senior Software Engineer",
  tagline: "I design systems, not just services.",
  bootLines: [
    "whoami",
    "Ting — Architect / Senior Software Engineer",
    "role --scope",
    "Leading a mixed senior/junior engineering team",
    "focus --list",
    "RAG · Local LLMs · Vector Search · Data Platforms · Security",
  ],
  summary:
    "I build retrieval and data systems end-to-end — from vector search and local LLM inference down to the schema decisions that make or break them at scale. Most of my time now goes into architecture reviews, mentoring, and keeping a team of very different experience levels shipping in the same direction.",
};

// Shown as a small credibility strip under the Hero. Keep it to real,
// specific numbers — vague stats are worse than no stats at all.
export const stats = [
  { value: "3+", label: "years in the field" },
  { value: "RAG · LLM · Data", label: "focus areas" },
];

export const leadership = {
  heading: "Leadership",
  body: [
    "I lead a technical team that spans senior engineers and people early in their careers — which means most of my job is translation: turning an architecture decision into something a junior engineer can execute confidently, and turning a junior engineer's question into a design review the whole team benefits from.",
    "I care more about decision matrices and written rationale than tribal knowledge. If a design choice can't survive being explained to the least experienced person in the room, it's not ready yet.",
  ],
};

// Security is listed as a focus area, so it needs evidence rather than a
// label. Every item below is a real decision from a shipped system — keep
// it that way; a security claim without a mechanism behind it reads as
// filler to anyone qualified to evaluate it.
export const securityPractices = {
  heading: "Security as a design constraint",
  intro:
    "Security isn't a review step I run at the end — it's usually the constraint that decides the architecture in the first place. A few concrete examples from systems I've shipped:",
  items: [
    {
      title: "Assume the UI will be bypassed",
      body: "Permission checks live on the server, not in the template that hides the button. When a role couldn't approve a payment, the fix wasn't removing the button — it was making the endpoint reject the call, because anyone can POST directly to an API they've seen the frontend use.",
    },
    {
      title: "Tenant isolation as a hard boundary",
      body: "In a multi-tenant system, cross-tenant leakage is the failure that ends the product. Every scoped query forces the caller's tenant server-side rather than trusting a client-supplied ID — an owner can see their own staff's activity and nobody else's, by construction.",
    },
    {
      title: "Destructive actions leave a trail",
      body: "Anything touching money or scheduling is soft-deleted with who/when recorded, not removed. Billing runs through submit-then-approve instead of direct edits, and irreversible operations re-prompt for the password. The goal is that \"what happened here?\" always has an answer.",
    },
    {
      title: "Defense in depth on authentication",
      body: "bcrypt password hashing plus TOTP two-factor, with failed-attempt tracking and IP blocking in front of it — so a leaked password alone isn't enough, and neither is an automated guessing run.",
    },
    {
      title: "Keep the data inside the perimeter",
      body: "For the RAG platform, the requirement that documents never reach a third-party model API drove the entire design: self-hosted inference, vendored dependencies, and an offline-capable build. The constraint came first; the architecture followed from it.",
    },
    {
      title: "Treat model output as untrusted too",
      body: "An LLM that invents a confident answer is a security problem, not just a quality one — nobody double-checks a confident answer. The retrieval pipeline's system prompt has a dedicated layer whose only job is refusing to answer when the retrieved context doesn't support one.",
    },
  ],
};

export type StackCategory = {
  category: string;
  icon: "network" | "cpu" | "database" | "spark" | "terminal" | "shield";
  items: { name: string; note: string }[];
};

export const stack: StackCategory[] = [
  {
    category: "AI & Retrieval",
    icon: "network",
    items: [
      { name: "RAG", note: "Retrieval-augmented generation pipelines" },
      { name: "Local LLMs", note: "Self-hosted inference, no data leaves the perimeter" },
    ],
  },
  {
    category: "Vector Search",
    icon: "cpu",
    items: [{ name: "Milvus", note: "High-dimensional similarity search at scale" }],
  },
  {
    category: "Data Platforms",
    icon: "database",
    items: [
      { name: "MongoDB", note: "Document modeling & schema design" },
      { name: "PostgreSQL", note: "Multi-tenant schemas, JSONB, migrations" },
      { name: "PySpark", note: "Distributed batch & ETL pipelines" },
    ],
  },
  {
    category: "Platform & Infra",
    icon: "spark",
    items: [
      { name: "Flask", note: "Multi-tenant SaaS backends, REST APIs" },
      { name: "Docker", note: "Compose-based deployment, Redis, MinIO" },
    ],
  },
  {
    category: "Tooling",
    icon: "terminal",
    items: [{ name: "Python (uv)", note: "Fast, reproducible environments" }],
  },
  {
    category: "Security",
    icon: "shield",
    items: [{ name: "Cybersecurity", note: "Threat-aware architecture & review" }],
  },
];

export type CaseStudy = {
  problem: string;
  constraints: string;
  decision: string;
  // This is the field most likely to still say TODO — never invent a number
  // here. Leave it as a prompt until there's a real outcome to report.
  result: string;
};

export type WorkCategory = "platforms" | "tools" | "web" | "games" | "career";

// How the work cards are grouped. The home page shows each section's
// `featured` cards; the resume page lists every card under the same headings.
export const workSections: { id: WorkCategory; title: string; blurb: string }[] = [
  {
    id: "platforms",
    title: "Systems & AI platforms",
    blurb: "Retrieval, gateways and networked systems.",
  },
  {
    id: "tools",
    title: "Tools & automation",
    blurb: "Software built to be used every day.",
  },
  {
    id: "web",
    title: "Web",
    blurb: "Sites and browser-based tools.",
  },
  {
    id: "games",
    title: "Games & interactive",
    blurb: "Playable things, from browser games to a desktop companion.",
  },
  {
    id: "career",
    title: "Work experience",
    blurb: "Enterprise work. Details are kept private.",
  },
];

export type WorkItem = {
  // Which section the card belongs to (see `workSections`).
  category: WorkCategory;
  // Shown on the home page. Every card appears on the resume page.
  featured?: boolean;
  tag: string;
  title: string;
  description: string;
  stackTags: string[];
  hasMatrix: boolean;
  // Optional: only add this when there's a real, live URL to send people to.
  // Leaving it out (or undefined) hides the "visit site" link entirely —
  // nothing gets shown until there's a real destination behind it.
  url?: string;
  // Optional: public GitHub repository. Add it for every project whose code
  // is public — the card then links to the source.
  repo?: string;
  // Optional: labelled facts shown under the description — features, scale,
  // tests, status. Source them from the project's own README, package
  // metadata or git history; never estimate.
  facts?: { label: string; value: string }[];
  // Optional: when this was worked on. Recruiters scan for progression, and
  // right now nothing on the site says whether a project is current or five
  // years old. Only set this where the timing is actually known — an
  // invented date is worse than no date. Renders as a small label on the card.
  period?: string;
  // Optional: problem → constraints → decision → result framing. Cards
  // without this fall back to the plain `description` above — not every
  // entry needs to be forced into the case-study mold.
  caseStudy?: CaseStudy;
};

export const work: WorkItem[] = [
  {
    tag: "PLATFORM",
    title: "VaultAgent — Offline-First RAG Platform",
    category: "platforms",
    featured: true,
    description:
      "An enterprise-oriented, offline-first RAG knowledge base built around one rule: nothing leaves infrastructure the team controls. Several knowledge domains you can switch between, LLMs you can swap at runtime, and a retrieval pipeline that checks its own answers before showing them. The retrieval method was later improved in a work project.",
    stackTags: ["RAG", "Milvus", "BGE-M3", "Local LLMs", "FastAPI", "PostgreSQL"],
    hasMatrix: false,
    // Git history: first commit 2026-04-27; work is still going.
    period: "2026 – ongoing",
    facts: [
      {
        label: "Features",
        value:
          "Document ETL (PDF, CSV, TXT, Markdown, DOCX) with noise cleaning, semantic chunking and keyword extraction; BGE-M3 embeddings in Milvus; hybrid retrieval with a reranker; sliding-window conversation memory with follow-up rewriting; an LLM relevance verifier; a FastAPI layer with streamed (SSE) answers, upload-and-ingest and runtime LLM switching; and a Streamlit UI for chat, knowledge-base management and settings.",
      },
      {
        label: "Tests",
        value:
          "The suite mocks Milvus, BGE-M3, the LLM client and the UI, so it runs without any service.",
      },
      {
        label: "Status",
        value:
          "The ETL, vector, retrieval, LLM, API and UI layers are built. JWT, Nginx and an air-gapped Docker package have not started. The README states that hands-on acceptance of the later changes is still on the to-do list.",
      },
    ],
    caseStudy: {
      problem:
        "Needed LLM-powered retrieval over sensitive documents without sending anything to a third-party model API.",
      constraints:
        "Fully offline-capable by design — every dependency (system tools, embedding/reranker models) has to vendor into the project directory, not rely on anything installed globally, so the whole thing can ship air-gapped later.",
      decision:
        "Dual-stage retrieval (HNSW vector search over BGE-M3 embeddings, then a BGE reranker that narrows the candidates) feeding a self-hosted LLM, with a layered system prompt whose middle layer exists purely to stop the model from inventing answers when the retrieved context doesn't cover the question.",
      result:
        "The retrieval method was later improved in a work project; this repository is the earlier version.",
    },
  },
  {
    tag: "SYSTEMS",
    title: "Tessera（虎符）— Self-Hosted, End-to-End Encrypted Remote Desktop",
    category: "platforms",
    featured: true,
    description:
      "A low-latency remote desktop you host yourself, written in Rust: screen capture, hardware video encoding and a QUIC transport with mutual fingerprint verification, so two of your own devices connect directly and the pairing server never sees the screen.",
    stackTags: ["Rust", "QUIC", "End-to-end encryption", "Video encoding", "Windows service"],
    hasMatrix: false,
    // Git history: 2026-09-24 to 2026-11-23, 104 commits.
    period: "2026",
    facts: [
      {
        label: "Features",
        value:
          "Trust-on-first-use device identity; a rendezvous hub with 9-digit IDs; hole punching, a blind relay and a TCP 443 fallback for networks that block UDP; Intel hardware encoding with an OpenH264 fallback; bitrate control with forward error correction; multi-monitor switching; two-way text and image clipboard; voice calls and file transfer; a Windows service that follows the lock screen and the UAC desktop, with Ctrl+Alt+Del forwarding; a tray indicator, an orange frame on the controlled screen and a one-click disconnect.",
      },
      {
        label: "Scale",
        value:
          "About 48,000 lines of Rust across 18 crates and 2 apps, 15 fuzz targets, architecture decision records, and two security reviews (2026-10 and 2026-11).",
      },
      {
        label: "Tests",
        value:
          "About 290 automated tests (README, 2026-10 status). Measured on the development laptop: 1080p encode p50 7.1 ms with the Intel hardware encoder versus 18.4 ms with OpenH264; loopback 720p60 glass-to-glass p50 13.2 ms, p95 18.8 ms; simulated bitrate drop from 20 to 3 Mbps converges within 2 s.",
      },
      {
        label: "Status",
        value:
          "Windows is complete and Android is verified on an emulator. macOS, Linux and iOS, two-computer runs and the signed MSI installer are not done yet.",
      },
    ],
  },
  {
    tag: "PLATFORM",
    title: "AegisGate — Enterprise AI Gateway",
    category: "platforms",
    description:
      "A gateway between applications or employees and AI providers, so customer data, secrets and budget do not leak. Applications only change their SDK base URL; employees using chat tools in the browser are covered by an extension that checks prompts and uploaded files before they are sent. Both sit under the same policies, dictionaries, audit log and console.",
    stackTags: ["Node.js", "DLP", "Audit logging", "Browser extension", "OIDC"],
    hasMatrix: false,
    facts: [
      {
        label: "Features",
        value:
          "OpenAI Chat Completions, Responses, Embeddings and Anthropic Messages, including streaming and tool calls; 23 sensitive-data detectors with reversible pseudonymization (also inside tool-call JSON and streams); secrets masked in model output; prompt-injection rules in English and Chinese; per-key and per-team budgets, rate limits and model allow-lists; ordered routes with failover and a circuit breaker; RBAC with OIDC sign-in; a hash-chained, tamper-evident audit log; four-eyes approval for sensitive changes; signed webhooks and Prometheus metrics; TLS and mutual TLS; a warm standby host.",
      },
      {
        label: "Scale",
        value:
          "Node.js 22.5 or newer with zero runtime dependencies (built-in SQLite). Includes a console, a demo that seeds 30 days of sample traffic, and a self-hosted signed browser extension.",
      },
      {
        label: "Tests",
        value:
          "103 end-to-end and unit tests, including an authorization matrix of every admin route against every role. Detector precision and recall on three labeled corpora, one never used for tuning: 94.7% / 94.7% on the holdout for sensitive data, 100% injection detection with 0% false alarms at the default threshold. Gateway overhead p50 about 2.4 ms; 1 to 4 workers scale from about 1,200 to 2,100–2,300 requests per second.",
      },
      {
        label: "Limits",
        value:
          "Stated in its README: no third-party certification, no active-active (one SQLite host plus a warm standby), prompt-injection detection is heuristic, and the extension's full send cycle was only exercised on a simulated chat site.",
      },
    ],
  },
  {
    tag: "TOOL",
    title: "PersonalAppHub — A Personal Desktop Toolbox",
    category: "tools",
    featured: true,
    description:
      "A local-first Windows desktop app that gathers the tools I use every day in one dark-themed window. Everything is stored in local JSON files, so nothing depends on an account or a server. It is also built to be useful to AI tools: an MCP server lets them read the machine's state with bounded, mostly read-only access.",
    stackTags: ["Python 3.13", "PyQt6", "MCP", "SSH / SFTP", "PyInstaller"],
    hasMatrix: false,
    // Git history: 2026-09-18 to 2026-12-17, 22 commits.
    period: "2026",
    facts: [
      {
        label: "Features",
        value:
          "File search and favorites; calendar, to-dos, snippets and expense tracking; Taiwan and US stock watchlists with price alerts, an investment journal, dividend calendar and a pre-trade checklist; machine monitoring (ping, TCP, HTTP, SSH metrics) and certificate-expiry checks; a remote-connection address book; phone-to-PC transfer over the LAN with QR codes, one-time share links, a text inbox and phone remote control; developer tools and self-test security tools limited to private addresses; an encrypted password vault; isolated Linux sandboxes and a deliberately vulnerable practice range; a Ctrl+K command palette with quick reminders, to-dos, expense entry and currency conversion; a change center that reports only what changed; and a daily briefing that can be pushed to the phone.",
      },
      {
        label: "Scale",
        value:
          "About 135 Python modules and 35,700 lines; 22 test files with 289 test functions, using fake SSH and SFTP servers for the remote features.",
      },
      {
        label: "Status",
        value:
          "Used as a packaged Windows executable. Switching the build to a one-folder layout cut start-up from about 10 seconds to about 3 (README). Local project, no public repository.",
      },
    ],
  },
  {
    tag: "DEMO",
    title: "Element Synthesis Lab — Computational Chemistry Platform",
    category: "web",
    featured: true,
    description:
      "A rigorous computational chemistry and nucleosynthesis platform: 118 elements, 167 nuclides, 217 literature-sourced reactions, and a two-layer reaction engine that refuses to invent a reaction just to have an answer. Runs entirely offline — no backend, no API keys.",
    stackTags: ["Next.js", "Thermodynamics", "Data Modelling"],
    hasMatrix: false,
    period: "Ongoing",
    url: "/chem/",
    caseStudy: {
      problem:
        "Chemistry tools tend to fail in one of two ways: they either present numbers with no provenance, or they quietly fill gaps with estimates that look identical to measured values. Either way the user can't tell which digits to trust.",
      constraints:
        "Had to stay honest under its own rules. Every displayed quantity needed a traceable origin, estimates had to be visibly distinguishable from measurements, and the platform had to work offline for a student with no account and no budget.",
      decision:
        "Store only measured base quantities (ΔHf°, S°, atomic masses) and derive every ΔG, equilibrium constant and Q value at runtime, so a data correction propagates everywhere and the tables can never contradict the calculations. Balance equations with BigInt rational arithmetic rather than floating point. Label all 217 reactions by data tier — and leave 22 of them with no energetics at all, because Joback has no groups for iron porphyrins, β-lactams or cosmetic lake pigments and a fabricated enthalpy would poison everything downstream.",
      result:
        "195 of 217 reactions carry full thermodynamic analysis (90% coverage), with the remaining 22 explicitly marked as having no reliable data rather than silently estimated. Estimator error is measured by regression against the platform's own measured set rather than cited from literature — the solid-phase correction's ±34.9 kJ/mol weakness is stated openly, and the interface flags cases where uncertainty exceeds the value itself. A 76-check validation suite compares computed output against literature values on every build; it caught four real balance and species errors during the most recent expansion.",
    },
  },
  {
    tag: "WEB",
    title: "This Site — Static Portfolio on GitHub Pages",
    category: "web",
    featured: true,
    description:
      "The site you are reading, kept as a living record of what I build. It is a statically exported Next.js app: every page is generated at build time, so there is no server, database or API behind it.",
    stackTags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "GitHub Actions"],
    hasMatrix: false,
    // Git history: first commit 2026-07-16.
    period: "2026",
    repo: "https://github.com/s9606105/s9606105.github.io",
    facts: [
      {
        label: "Features",
        value:
          "A print-friendly resume page, a set of browser-only tools, and the Element Synthesis Lab bundled as its own offline static export. Sitemap, robots file and social preview image are generated at build time.",
      },
      {
        label: "Delivery",
        value:
          "A GitHub Actions workflow lints, tests and builds on every push and publishes the export to GitHub Pages when main changes. CI also runs a placeholder check and a dependency audit.",
      },
      {
        label: "History",
        value:
          "Earlier versions ran in Docker with server features such as an API and a reading library. Those were removed when the site moved to static hosting; the old history stays in my own archive.",
      },
    ],
  },
  {
    tag: "GAME",
    title: "玻璃潮 GLASSTIDE — Original Soulslike for the Browser",
    category: "games",
    featured: true,
    description:
      "An original soulslike action game that plays straight in the browser, with no install. Names, world, characters, bosses, maps, items, interface, text and sound are all original; only the genre's common mechanics (stamina, invulnerable rolls, posture) are borrowed.",
    stackTags: ["Three.js", "WebAudio", "Game Design", "JavaScript"],
    hasMatrix: false,
    // Repository created 2026-12-16.
    period: "2026",
    url: "https://s9606105.github.io/glasstide/",
    repo: "https://github.com/s9606105/glasstide",
    facts: [
      {
        label: "Features",
        value:
          "Three regions and four bosses (one required, two optional, one final); five endings that depend on which optional bosses you beat, the final choice and some hidden conditions; skippable cutscenes; five stats to level up (cap 99), four weapons with their own combat arts and two lamp spells; a harder challenge mode unlocked after a clear; hidden walls, rooms and one-way shortcuts; five enemy types with distinct behaviour; saves kept in the browser.",
      },
      {
        label: "Tech",
        value:
          "Every model is generated in code and every sound is synthesized live with WebAudio, so there are no third-party models, textures, sounds or fonts. three.js r170 is loaded from a CDN. Chinese and English, following the browser language; keyboard and mouse, gamepad and touch controls, plus automatic quality scaling and an assist mode.",
      },
      {
        label: "Tests",
        value:
          "The game core does not touch the DOM, so headless Node test scripts cover movement and combat, the story and every ending with save and load, progression and weapons, the challenge mode, automatic quality and assist mode. Built into one HTML file by a small Node script.",
      },
    ],
  },
  {
    tag: "GAME",
    title: "回聲島 Echo Isles — Time-Rewind Physics Puzzle",
    category: "games",
    description:
      "A third-person 3D physics puzzle game built on one idea: record 8 seconds of your own movement, rewind time, and your past self becomes a translucent partner that stands on plates and works switches while you do something else. Every floating island is a puzzle you cannot solve alone.",
    stackTags: ["TypeScript", "WebGL", "Physics", "Game Design"],
    hasMatrix: false,
    // Repository created 2026-12-02, last pushed 2026-12-08.
    period: "2026",
    url: "https://s9606105.github.io/3Dgame/",
    repo: "https://github.com/s9606105/3Dgame",
    facts: [
      {
        label: "Content",
        value:
          "60 levels across 12 islands (version 1.4). New mechanics are introduced island by island: pressure plates and doors, crates with weight, moving platforms, springboards, updrafts, paired star gates, switches and inverted doors, crumbling stones, conveyor belts, timed plates, carrying crates and reversed echoes. The tenth island is a finale that teaches nothing new.",
      },
      {
        label: "Features",
        value:
          "Daily challenge, level select with best times, an in-game level editor, coaching hints for the first levels, a play log that shows which levels you struggle with, and a comparison against the built-in solution. Chinese and English; keyboard and mouse, gamepad and touch.",
      },
      {
        label: "Leaderboard",
        value:
          "Scores are uploaded through GitHub issues and verified by a bot, with per-account and site-wide rate limits against flooding. Each score records the physics version it was verified under, and a test fails whenever a physics change would alter the built-in solutions.",
      },
    ],
  },
  {
    tag: "GAME",
    title: "手勢物語 Gesture Quest — An RPG Played with Hands and Face",
    category: "games",
    description:
      "A cute Japanese-style 3D open-world RPG you control with your webcam: raise a palm to run, make a fist to swing the sword, show a V to cast fireball, open your mouth wide to call a meteor. The world is a small cherry-blossom village, with stronger monsters the farther you walk and two bosses at the far end.",
    stackTags: ["TypeScript", "MediaPipe", "Computer Vision", "3D"],
    hasMatrix: false,
    // Repository created 2026-12-07, last pushed 2026-12-14.
    period: "2026",
    url: "https://s9606105.github.io/qt-game/",
    repo: "https://github.com/s9606105/qt-game",
    facts: [
      {
        label: "Controls",
        value:
          "Hand gestures from the 21 MediaPipe hand landmarks (number gestures used in Taiwan: 1, 2, 3, 6 and 8, a thumbs-up, a fist, an open palm, two raised hands for the ultimate) and facial expressions (smile, raised brows, open mouth, head turn). Keyboard and mouse always work alongside the camera.",
      },
      {
        label: "Design",
        value:
          "Built around false-positive control: only large, clearly different gestures; a confidence threshold; a minimum hold time before an action fires; edge-triggered skills that must be released before they fire again; hysteresis on expressions; a 2.5-second calibration of your natural face and hand position; a large joystick dead zone; soft target lock instead of precise aiming; and a red warning circle before each monster attack to leave time to react.",
      },
      {
        label: "Status",
        value:
          "First version, playable online. A webcam on desktop Chrome or Edge is recommended; thresholds and dead zones can be tuned in a calibration and debug view.",
      },
    ],
  },
  {
    tag: "GAME",
    title: "VocabQuest — Curriculum-Aligned Vocabulary World",
    category: "games",
    featured: true,
    description:
      "A 2.5D multi-town English-learning world built around Taiwan's official curriculum word lists, with a mini-game gym in each town and a spaced-repetition mechanic, shaped by testing with real classes. It later grew an adult track for TOEIC practice, with player profiles, daily goals and a weekly league against AI learners.",
    stackTags: ["Phaser 3", "three.js", "JavaScript", "Game Design"],
    hasMatrix: false,
    // Git history: 2026-07-02 to 2026-12-11, 18 commits.
    period: "2026",
    facts: [
      {
        label: "Scale",
        value:
          "From the project's auto-generated statistics (2026-12-15): 10 towns, 7 gyms, 3,801 words (1,315 child line plus 2,486 TOEIC), 495 graded short readings, 169 word-family groups, 23 collectible companions and 12 character looks.",
      },
      {
        label: "Features",
        value:
          "Local player profiles with optional PIN and no database; daily goals and streaks; a weekly league against 14 AI learners; a three.js TOEIC racing track where a correct answer opens each gate; 3D escape rooms with story-driven levels; TOEIC practice with per-question explanations; a word-card dungeon where mastered words hit harder; and an admin page with progress analytics and backup export and import.",
      },
      {
        label: "Tests",
        value:
          "1,307 tests covering the pure data logic: question engine, wrong-answer queue, badge thresholds, reading shuffles, character registry and reading levels. The README notes that the automated tests cover only this pure data logic.",
      },
    ],
    caseStudy: {
      problem:
        "Most gamified vocabulary apps let images do work they shouldn't — kids end up memorizing a picture, not the word underneath it.",
      constraints:
        "Had to track Taiwan's official elementary English curriculum word-for-word, work for kids who can't yet read fluently, and survive contact with an actual classroom rather than just internal review.",
      decision:
        "Burned through three rendering approaches (voxel 3D → 3D world with 2D cards → pure 2.5D top-down) after teachers testing the voxel version found the objects unrecognizable, and locked in a hard rule that every quiz has one textual right answer — images stay decorative, never the thing being graded.",
      result:
        "In-game phonetics are sourced from the CMU pronouncing dictionary and cover 99.9% of the vocabulary in play, not guessed from spelling rules. The TOEIC word list is adapted from the TOEIC Service List (CC BY-SA 4.0) and tracked separately from the child main line.",
    },
  },
  {
    tag: "APP",
    title: "Pokey — Desktop Companion Dog",
    category: "games",
    description:
      "A desktop companion dog for Windows: a small pet that lives on the desktop, it currently ships with one pet, a cream long-haired dachshund.",
    stackTags: ["Electron", "Win32 API", "koffi", "JavaScript"],
    hasMatrix: false,
    facts: [
      {
        label: "Tech",
        value:
          "Electron app that calls native Win32 functions through koffi. Separate renderer windows handle the pet, its bed, speech bubbles, a chat panel, effects and settings. About 3,900 lines of JavaScript, plus a build tool that packs the pet assets.",
      },
      {
        label: "Status",
        value:
          "Packaged as a Windows NSIS installer; version 1.0.8 is built. Local project, no public repository.",
      },
    ],
  },
  {
    tag: "WEB",
    title: "Course Catalog Page — 莫力美國學校",
    category: "web",
    description:
      "The public front door to 莫力美國學校's platform — a Flask CMS with a 2FA-protected admin panel, multi-branch info for all 5 locations, and a LINE-integrated AI assistant, sitting in front of the much larger operations platform (RetainEDU).",
    stackTags: ["Flask", "PostgreSQL", "LINE API"],
    hasMatrix: false,
  },
  {
    tag: "ENTERPRISE",
    title: "Oracle WebCenter Sites 14c Upgrade",
    category: "career",
    featured: true,
    description:
      "Upgraded a multi-node Oracle WebCenter Sites cluster to 14c. Details are kept private.",
    stackTags: ["Oracle WebCenter Sites"],
    hasMatrix: false,
    period: "2024 – 2026",
  },
  {
    tag: "INFRA",
    title: "Kubernetes Implementation & Evaluation",
    category: "career",
    featured: true,
    description:
      "Hands-on Kubernetes implementation and evaluation. Details are kept private.",
    stackTags: ["Kubernetes"],
    hasMatrix: false,
    period: "2026",
  },
  {
    tag: "DATABASE",
    title: "Database Optimization & Disaster-Recovery Drill",
    category: "career",
    featured: true,
    description:
      "Database performance optimization and a disaster-recovery drill. Details are kept private.",
    stackTags: ["SQL"],
    hasMatrix: false,
    period: "2025 – 2026",
  },
  {
    tag: "AUTOMATION",
    title: "Scheduling Automation Migration",
    category: "career",
    featured: true,
    description:
      "Migration of scheduled-job automation. Details are kept private.",
    stackTags: ["Python"],
    hasMatrix: false,
    period: "2026",
  },
];

export const decisionMatrix = {
  heading: "Embed vs. Reference — the decision matrix",
  subheading: "Click a criterion to see which way it pushes the schema.",
  criteria: [
    {
      name: "Read pattern",
      embed: "Data is almost always read together with its parent",
      reference: "Data is queried independently, on its own",
    },
    {
      name: "Growth",
      embed: "Bounded, small, rarely grows unbounded",
      reference: "Unbounded or fast-growing (e.g. logs, events)",
    },
    {
      name: "Write frequency",
      embed: "Written together, infrequently updated in isolation",
      reference: "Updated independently, high write concurrency",
    },
    {
      name: "Document size",
      embed: "Well under the 16MB document limit, stays small",
      reference: "Risks pushing the parent document toward the size limit",
    },
    {
      name: "Consistency needs",
      embed: "Strong consistency within a single document is enough",
      reference: "Needs to be shared/consistent across multiple parents",
    },
    {
      name: "Reusability",
      embed: "Only ever belongs to one parent",
      reference: "Reused across many different parent documents",
    },
  ],
};

export const contact = {
  heading: "Let's talk systems",
  body: "Open to architecture discussions, RAG/retrieval problems, and conversations about building teams that ship.",
  email: "s9606175@gmail.com",
  github: "https://github.com/s9606105",
  linkedin: "https://www.linkedin.com/in/%E7%A6%B9%E5%BB%B7-%E6%9E%97-24a104246/",
};

export type NavItem = {
  href: string;
  label: string;
  /**
   * True for side builds / demos (chem lab, tools) as
   * opposed to the pages that make the hire-me case directly (about, writing,
   * resume, contact). Rendered smaller and dimmer, set off by dividers, so a
   * visitor skimming the nav can tell "this is about me" from "this is
   * something I built" without having to click to find out.
   */
  secondary?: boolean;
  /**
   * True when the destination isn't a route in this Next app — currently only
   * the chemistry platform, which ships as its own pre-built static export in
   * `public/chem/`. These render as plain anchors so the browser does a real
   * navigation instead of asking the client router for a page it doesn't have.
   */
  standalone?: boolean;
};

export const nav: NavItem[] = [
  { href: "/", label: "home" },
  { href: "/about", label: "about" },
  { href: "/resume", label: "resume" },
  { href: "/contact", label: "contact" },
  // Side builds go last on purpose: the nav has no mobile menu and scrolls
  // sideways when it doesn't fit, so whatever is at the end is what gets cut
  // off first — that should be the demos, never `contact`. Nav.tsx draws a
  // divider wherever `secondary` flips.
  { href: "/chem/", label: "chem lab", standalone: true, secondary: true },
  { href: "/tools", label: "tools", secondary: true },
];

/**
 * Canonical origin, used for sitemap/robots/OG tags.
 *
 * Read from `SITE_URL` at **build time**: `/sitemap.xml` and `/robots.txt` are
 * prerendered and `metadataBase` is resolved while prerendering, so the value
 * is baked into the exported HTML. The GitHub Pages workflow sets it to
 * `https://s9606105.github.io`; local `npm run dev` / `npm run build` fall back
 * to localhost.
 *
 * Nothing on the site *functions* differently if this is wrong; it only
 * affects absolute URLs in social previews and the sitemap.
 */
export const siteUrl =
  process.env.SITE_URL?.replace(/\/+$/, "") || "http://localhost:3000";

// ---------------------------------------------------------------------------
// Self-hosted infrastructure.
//
// Every line below is drawn from Ting's actual repos and setup. Deliberately
// kept at the "what runs, and why" level: no IP addresses, hostnames, ports,
// or network topology. Those belong in a private runbook, not on a public
// page — publishing them turns a credibility section into an attack surface.
// ---------------------------------------------------------------------------
export const infrastructure = {
  heading: "I run my own stack",
  intro:
    "Designing for a data perimeter isn't theoretical for me — I operate the infrastructure I design against. Self-hosting is the reason constraints like \"this can never call a third-party API\" are something I've actually had to solve, not just specify.",
  items: [
    {
      title: "Source control",
      body: "GitHub is where my code lives and is published. I also run a self-hosted Gitea instance that keeps the full history of my earlier work, so the archive stays under my control — when the default assumption of your work is that data doesn't leave, your own source control is where that assumption starts.",
    },
    {
      title: "Local inference cluster",
      body: "A Mac mini M4 serves LLM inference behind an OpenAI-compatible API, with a 64GB machine handling the heavy end — container infrastructure, ETL, and embedding generation. Development runs on oMLX; production targets vLLM behind the same interface, so nothing upstream cares which is live.",
    },
    {
      title: "The full service layer",
      body: "PostgreSQL, Redis, MinIO and Milvus, orchestrated with Docker Compose behind a reverse proxy. Running these myself means backups, migrations, and upgrade paths are decisions I own rather than line items on someone else's status page.",
    },
    {
      title: "This site is the exception",
      body: "Everything above is what I run for my own work. This site is the opposite on purpose: a fully static export published through GitHub Pages, with no server, database or API behind it, so there is nothing here to keep patched or running.",
    },
  ],
};
