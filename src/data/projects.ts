export interface ProjectMetric {
  value: string;
  numericValue?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ArchitectureNode {
  id: string;
  title: string;
  subtitle: string;
  layer: "input" | "core" | "engine" | "storage";
}

export interface ProjectEntry {
  slug: string;
  featured: boolean;
  featuredOrder?: number;
  name: string;
  shortName: string;
  category: string;
  filterTag: "AI & ML" | "Full-Stack Systems" | "Voice & Security";
  oneLiner: string;
  badge: string;
  year: string;
  role: string;
  overview: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  techStack: {
    Frontend?: string[];
    Backend?: string[];
    Data?: string[];
    AI?: string[];
    Infra?: string[];
  };
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
  results: ProjectMetric[];
  learnings: string[];
  links: {
    github: string;
    live?: string;
    video?: string;
    videoSecondary?: string;
  };
  palette: {
    primary: string;
    secondary: string;
    accent: string;
  };
  coverImage: string;
  coverAlt: string;
  screenshots: ProjectScreenshot[];
  githubMeta: {
    repoName: string;
    primaryLanguage: string;
    languages: { name: string; pct: number; color: string }[];
    stars: number;
    pinned?: boolean;
  };
}

export const PROJECTS: ProjectEntry[] = [
  {
    slug: "proof-research",
    featured: true,
    featuredOrder: 1,
    name: "ProofResearch",
    shortName: "ProofResearch",
    category: "Semantic AI & Cryptographic Provenance",
    filterTag: "AI & ML",
    oneLiner:
      "Detects paraphrased research overlap with 384-D transformer embeddings and records team contributions in a SHA-256 hash-linked ledger so R&D teams collaborate without IP leakage.",
    badge: "1st Prize · Gardenia 2K26",
    year: "2026",
    role: "Team Lead & Full-Stack / ML Architect (Gardenia 2K26 Winner)",
    overview:
      "Academic and student R&D teams frequently lose credit or duplicate existing proposals because idea screening relies on keyword search and informal spreadsheets. ProofResearch pairs a FastAPI 384-dimensional MiniLM + Random Forest semantic overlap service with a 32-table Supabase/PostgreSQL workspace, Charter-gated confidential briefs, and an append-only SHA-256 provenance ledger—winning 1st Prize at the Gardenia 2K26 Hackathon.",
    problem:
      "Distributed research teams face three structural trust gaps: keyword similarity completely misses paraphrased conceptual overlap (0.00 F1 on paraphrased benchmarks), confidential project briefs leak before contributors accept IP terms, and contribution logs or reward splits can be silently altered after milestones ship.",
    solution:
      "Engineered a three-layer architecture guided by the principle 'AI proposes, humans approve, the ledger records.' Built a FastAPI microservice extracting PDF/DOCX/TXT documents into sliding-window 384-dim MiniLM embeddings across six structured views (title, problem, methodology, technology, domain, full text) scored by a Random Forest classifier. Backed the workspace with 32 PostgreSQL tables (14 migrations), Row-Level Security gating confidential briefs behind Charter v1.0 acceptance, a PostgreSQL sequence-locked SHA-256 hash chain, and an escrow-checked deterministic reward engine.",
    keyFeatures: [
      "384-D MiniLM-L6-v2 sliding-window embeddings + 6-view Random Forest overlap detector flagging conceptual duplication for human review.",
      "Multipart PDF, DOCX, and TXT extraction pipeline paired with an explainable researcher-matching engine (50% skills, 20% experience, 20% availability, 10% interest).",
      "Append-only SHA-256 hash-linked provenance ledger chaining project creation, Charter acceptance, contributions, and live tamper verification.",
      "32-table, 14-migration Supabase/PostgreSQL schema decoupling public discovery from RLS-protected confidential technical briefs.",
      "Deterministic reward-allocation engine enforcing escrow-first checks and contribution-weighted charter percentage splits.",
    ],
    techStack: {
      Frontend: ["React 18", "TypeScript 5", "Vite", "Tailwind CSS"],
      Backend: ["Python", "FastAPI", "Uvicorn", "REST APIs"],
      Data: ["PostgreSQL", "Supabase", "PL/pgSQL", "Row-Level Security"],
      AI: ["Sentence-Transformers (MiniLM-L6-v2)", "scikit-learn Random Forest", "pypdf & python-docx"],
      Infra: ["Vitest (128/128 Passing)", "Vercel"],
    },
    architectureSummary:
      "Typed React/TypeScript workspace communicates with Supabase/PostgreSQL (32 tables + RLS + PL/pgSQL sequence allocator) while offloading multi-view semantic overlap scoring to an isolated FastAPI + MiniLM/Random-Forest ML service.",
    architectureNodes: [
      {
        id: "client",
        title: "React + TS Workspace",
        subtitle: "Charter UI, Matching & Client SHA-256 Verifier",
        layer: "input",
      },
      {
        id: "ml",
        title: "FastAPI Semantic Engine",
        subtitle: "PDF/DOCX Parse -> 384-D MiniLM -> 6-View RF",
        layer: "engine",
      },
      {
        id: "rls",
        title: "Charter RLS & Reward Gate",
        subtitle: "Escrow-First Split & Candidate Scorer",
        layer: "core",
      },
      {
        id: "db",
        title: "PostgreSQL Provenance Chain",
        subtitle: "32 Tables · 14 Migrations · Hash-Linked Events",
        layer: "storage",
      },
    ],
    results: [
      {
        value: "1st",
        numericValue: 1,
        suffix: "st",
        label: "Prize Winner at Gardenia 2K26 Hackathon",
      },
      {
        value: "93.3%",
        numericValue: 93.3,
        suffix: "%",
        decimals: 1,
        label: "Semantic Overlap Accuracy (1.00 Precision)",
      },
      {
        value: "32",
        numericValue: 32,
        label: "PostgreSQL Tables Across 14 Migrations",
      },
      {
        value: "128",
        numericValue: 128,
        suffix: "/128",
        label: "Automated Vitest Ledger & Security Tests",
      },
    ],
    learnings: [
      "Combining global cosine similarity with section-aligned Random Forest features lifted overlap F1 from 0.50 (raw MiniLM cosine) and 0.00 (Jaccard tokens) to 0.80.",
      "Allocating per-project ledger sequence numbers inside a PostgreSQL function eliminated race conditions when concurrent contributors logged milestones.",
      "Next step: anchor periodic Merkle roots of the SHA-256 project chains onto a public L2 testnet for external third-party timestamp audits.",
    ],
    links: {
      github: "https://github.com/shribeingshri/ProofResearch",
      live: "https://proofresearch.vercel.app",
    },
    palette: {
      primary: "#4f46e5",
      secondary: "#7c3aed",
      accent: "#22d3ee",
    },
    coverImage: "/images/projects/proof-research/cover.webp",
    coverAlt: "ProofResearch platform hero showcase displaying semantic integrity and SHA-256 provenance",
    screenshots: [
      {
        src: "/images/projects/proof-research/cover.webp",
        alt: "ProofResearch collaborative research workspace banner",
        caption: "Verifiable research collaboration workspace with Charter-gated IP protection.",
      },
      {
        src: "/images/projects/proof-research/screen-1.webp",
        alt: "ProofResearch three-layer system architecture diagram",
        caption: "Three-layer system topology linking React 18, FastAPI 384-D semantic ML, and PostgreSQL hash-chain RLS.",
      },
    ],
    githubMeta: {
      repoName: "ProofResearch",
      primaryLanguage: "TypeScript",
      languages: [
        { name: "TypeScript", pct: 78.6, color: "#3178c6" },
        { name: "Jupyter", pct: 13.5, color: "#da5b0b" },
        { name: "Python", pct: 3.9, color: "#3572A5" },
        { name: "PLpgSQL", pct: 3.8, color: "#336790" },
      ],
      stars: 0,
    },
  },
  {
    slug: "saakshya",
    featured: true,
    featuredOrder: 2,
    name: "Saakshya — Voice-First ASHA Register",
    shortName: "Saakshya",
    category: "Streaming Voice AI & Clinical Field Systems",
    filterTag: "Voice & Security",
    oneLiner:
      "Streams 16 kHz code-mixed Indic voice notes into validated maternal and newborn health records with 44 MoHFW emergency danger-sign checks so ASHA workers cut paperwork and escalate urgent referrals faster.",
    badge: "Gnani Voice Hackathon 2026",
    year: "2026",
    role: "Core Full-Stack & Voice Pipeline Engineer (Team Project)",
    overview:
      "Accredited Social Health Activists (ASHAs) spend hours transcribing maternal and newborn home-visit notes into paper registers across multilingual households. Built for the Gnani Voice Hackathon 2026, Saakshya streams live 16 kHz audio over FastAPI WebSockets to Gnani Prisma STT and Timbre TTS with Silero ONNX barge-in detection, turning spoken Indic/English notes into confirmed NHM visit records while deterministically flagging 44 MoHFW danger signs.",
    problem:
      "Community health workers conduct household visits in noisy environments speaking natural Tamil, Hindi, Kannada, and English code-mixed phrases. Manual paperwork delays Primary Health Centre (PHC) emergency referrals, while free-form LLM medical chatbots hallucinate clinical numbers or miss negated danger signs.",
    solution:
      "Built a strict hybrid pipeline where LLMs handle only brief conversational phrasing—never clinical decisions. Streamed 16 kHz PCM frames over FastAPI WebSockets to Gnani Prisma STT and Timbre TTS with dual-gate ONNX Silero VAD (>=192 ms barge-in) and turn-ID cancellation so speech stops immediately when the worker interrupts. Paired a deterministic 44-sign MoHFW rule engine (with Unicode negation and historical context handling) and exact Decimal weight/vaccine/date parsers with an offline-first 10-language Next.js/TypeScript portal using IndexedDB drafts and supervisor alert views.",
    keyFeatures: [
      "16 kHz mono PCM WebSocket streaming with Gnani Prisma STT, Gnani Timbre TTS, and ONNX Silero VAD mid-utterance barge-in cancellation.",
      "Deterministic 44-sign MoHFW clinical danger-sign engine handling Unicode Indic scripts, negation ('no fever'), and past-history exclusions.",
      "9-state voice confirmation state machine with spoken read-back, single-field voice patching, and exact Decimal gram/kilogram & vaccine extraction.",
      "10-language Next.js + TypeScript web workspace with IndexedDB offline drafts, Supabase sync fallback, printable NHM reports, and GPS visit routing.",
      "PHC Supervisor triage dashboard highlighting high-risk/VLBW referrals, backed by 369 offline pytest unit and OpenAPI/JSON-Schema contract tests.",
    ],
    techStack: {
      Frontend: ["Next.js 14", "TypeScript", "Tailwind CSS", "IndexedDB", "Web Audio API"],
      Backend: ["Python", "FastAPI", "WebSockets", "Pydantic v2"],
      Data: ["Supabase", "IndexedDB Offline Queue", "JSON Schema v1 Contracts"],
      AI: ["Gnani Prisma STT & Timbre TTS", "Silero VAD (ONNX)", "Gemini API (Conversational Prompts Only)"],
      Infra: ["pytest (369 Passing)", "Vercel", "Cross-Platform CLI Launcher"],
    },
    architectureSummary:
      "16 kHz PCM audio streams from Web Audio / Android hardware mic into a FastAPI WebSocket orchestrator running ONNX Silero VAD, Gnani STT/TTS, deterministic MoHFW danger-sign rules, and a 9-state confirmation loop synced to Next.js IndexedDB and Supabase.",
    architectureNodes: [
      {
        id: "mic",
        title: "16 kHz Web / Field Audio",
        subtitle: "32 ms PCM Frames + IndexedDB Offline Portal",
        layer: "input",
      },
      {
        id: "ws",
        title: "FastAPI WS + Silero VAD",
        subtitle: ">=192 ms Barge-In & Turn-ID TTS Cancel",
        layer: "core",
      },
      {
        id: "clinical",
        title: "Gnani STT/TTS + 44 MoHFW Rules",
        subtitle: "Negation-Aware Referral & 9-State Read-Back",
        layer: "engine",
      },
      {
        id: "portal",
        title: "10-Language PHC Workspace",
        subtitle: "Supervisor Alerts, Route Map & NHM PDF",
        layer: "storage",
      },
    ],
    results: [
      {
        value: "44",
        numericValue: 44,
        label: "MoHFW-Cited Maternal & Newborn Danger Signs",
      },
      {
        value: "369",
        numericValue: 369,
        label: "Passing Pytest Unit & Schema Contract Tests",
      },
      {
        value: "10",
        numericValue: 10,
        label: "Supported Indic & English Interface Languages",
      },
      {
        value: "192ms",
        numericValue: 192,
        suffix: "ms",
        label: "Dual-Gate ONNX VAD Barge-In Response Threshold",
      },
    ],
    learnings: [
      "Separating conversational prompting (Gemini) from deterministic clinical extraction and MoHFW danger-sign rules gave zero clinical hallucination risk while keeping dialogue natural.",
      "Tracking monotonic turn IDs across WebSocket audio chunks prevented stale TTS buffers from playing after a worker interrupted mid-readback.",
      "Next step: add hardware acoustic echo cancellation presets for hands-free speakerphone visits on low-cost field tablets.",
    ],
    links: {
      github: "https://github.com/shribeingshri/Saakshya-web",
      live: "https://sakshya-web.vercel.app",
      video: "https://www.youtube.com/watch?v=95zhO-07A8E",
      videoSecondary: "https://www.youtube.com/watch?v=sJQvE8ixwz0",
    },
    palette: {
      primary: "#0d9488",
      secondary: "#0284c7",
      accent: "#34d399",
    },
    coverImage: "/images/projects/saakshya/cover.webp",
    coverAlt: "Saakshya voice-first ASHA field register live English voice visit workspace",
    screenshots: [
      {
        src: "/images/projects/saakshya/cover.webp",
        alt: "Saakshya live voice visit workspace in English",
        caption: "Live 16 kHz WebSocket voice visit session streaming spoken notes into structured maternal/newborn fields.",
      },
      {
        src: "/images/projects/saakshya/screen-1.webp",
        alt: "Saakshya auto-filled NHM ASHA field report and PDF export",
        caption: "Schema-validated NHM visit report with deterministic danger-sign referral banners and one-click PDF export.",
      },
      {
        src: "/images/projects/saakshya/screen-2.webp",
        alt: "Saakshya ASHA daily priority route map generator UI",
        caption: "Daily household visit route planner prioritizing high-risk and VLBW newborn homes from the PHC.",
      },
      {
        src: "/images/projects/saakshya/screen-3.webp",
        alt: "Saakshya Tamil voice visit demonstration interface",
        caption: "Multilingual Tamil (தமிழ்) and code-mixed Indic voice capture with spoken read-back confirmation.",
      },
    ],
    githubMeta: {
      repoName: "Saakshya-web",
      primaryLanguage: "Python",
      languages: [
        { name: "Python", pct: 52.4, color: "#3572A5" },
        { name: "TypeScript", pct: 46.3, color: "#3178c6" },
        { name: "JavaScript", pct: 1.1, color: "#f1e05a" },
      ],
      stars: 1,
      pinned: true,
    },
  },
  {
    slug: "apex-precision",
    featured: true,
    featuredOrder: 3,
    name: "Apex Precision — Manufacturing ERP",
    shortName: "Apex Precision",
    category: "Enterprise Full-Stack ERP & ACID FinTech",
    filterTag: "Full-Stack Systems",
    oneLiner:
      "Unifies CNC batch production, metrology quality gates, consignment dispatch, and zero-float 18% GST invoicing inside PostgreSQL ACID transactions so discrete manufacturers eliminate stock and ledger drift.",
    badge: "Pinned Repo · Live ERP",
    year: "2026",
    role: "Solo Full-Stack Systems Architect",
    overview:
      "Discrete batch manufacturers often run shop-floor production, quality inspection, logistics dispatch, and GST billing across disconnected spreadsheets—allowing uninspected stock to ship and IEEE-754 floating-point rounding errors to corrupt tax ledgers. Apex Precision is a full-stack TypeScript monorepo enforcing mathematical cross-module invariants across 30 Prisma/PostgreSQL models, 21 REST domain routers, and 20 role-scoped React views.",
    problem:
      "Standard CRUD back-offices treat production logs, QC inspections, deliveries, and invoices as independent tables. Without transactional cross-table invariants, operators can log unlimited production overruns, dispatch rejected units, or accumulate paise-level floating-point discrepancies across GST, TDS, and partial settlements.",
    solution:
      "Architected an npm-workspaces TypeScript monorepo pairing React 18 + React Router v7 with an Express + Prisma + PostgreSQL ACID engine. Enforced domain rules inside `prisma.$transaction`: a 115% cumulative batch overrun cap, strict metrology reconciliation (`Inspected == Approved + Rejected + Rework`), quality-gated stock reservation on dispatch, idempotent cash settlement with atomic reversal, and arbitrary-precision `Decimal.js` arithmetic mapped to PostgreSQL `DECIMAL(12,2)` columns across a 7-role × 47-permission RBAC matrix.",
    keyFeatures: [
      "Zero-float financial ledger using Decimal.js and PostgreSQL DECIMAL(12,2) across line items, 18% GST, TDS deductions, retainers, and confidential payroll.",
      "Strict QC metrology invariant (`Inspected == Approved + Rejected + Rework`) capping inspections at uninspected produced stock.",
      "Quality-gated consignment dispatch locking approved batch inventory inside PostgreSQL ACID transactions to prevent over-allocation.",
      "7-Role × 47-Permission granular RBAC separating VIEW, MANAGE, APPROVE, REVERSE, ARCHIVE, and EXPORT capabilities across all 21 API routers.",
      "20 responsive React command views with Recharts cash-vs-invoiced telemetry, append-only audit streams, and Vitest + Supertest workflow verification.",
    ],
    techStack: {
      Frontend: ["React 18.3", "TypeScript 5", "React Router v7", "Tailwind CSS", "Recharts"],
      Backend: ["Node.js", "Express 4.22", "Decimal.js", "Zod / Middleware Hardening"],
      Data: ["PostgreSQL (ACID)", "Prisma ORM 5.22 (30 Models, 18 Enums)"],
      Infra: ["Vitest + Supertest", "npm Workspaces Monorepo", "Vercel"],
    },
    architectureSummary:
      "20 role-aware React Router v7 views connect to 21 Express REST domain modules guarded by a 7×47 RBAC authorization layer, executing state transitions and Decimal.js accounting inside Prisma PostgreSQL ACID transactions.",
    architectureNodes: [
      {
        id: "ui",
        title: "20 React Command Views",
        subtitle: "Role-Scoped ERP Shell & Recharts KPIs",
        layer: "input",
      },
      {
        id: "rbac",
        title: "7 × 47 Granular RBAC Guard",
        subtitle: "Session Hardening & Permission Audit Log",
        layer: "core",
      },
      {
        id: "invariants",
        title: "21 Domain Invariant Routers",
        subtitle: "115% Batch Cap · QC Gate · Decimal.js GST",
        layer: "engine",
      },
      {
        id: "pg",
        title: "PostgreSQL + Prisma ACID",
        subtitle: "30 Relational Models & 18 Strict Enums",
        layer: "storage",
      },
    ],
    results: [
      {
        value: "30",
        numericValue: 30,
        label: "PostgreSQL Relational Models & 18 Enums",
      },
      {
        value: "21",
        numericValue: 21,
        label: "Transactional REST API Domain Modules",
      },
      {
        value: "47",
        numericValue: 47,
        label: "Scoped RBAC Permissions Across 7 Roles",
      },
      {
        value: "0",
        numericValue: 0,
        label: "IEEE-754 Float Drift via Decimal.js Ledger",
      },
    ],
    learnings: [
      "Encoding accounting and metrology equations as server-side transactional invariants caught subtle multi-user race conditions that UI validation alone can never prevent.",
      "Designing atomic payment-reversal entries instead of mutating historical ledger balances preserved a clean, auditable financial trail.",
      "Next step: add barcode/QR shop-floor batch travellers and automated e-Invoice JSON export.",
    ],
    links: {
      github: "https://github.com/shribeingshri/Apex-Precision",
      live: "https://apex-precision-teal.vercel.app",
    },
    palette: {
      primary: "#0284c7",
      secondary: "#1d4ed8",
      accent: "#2dd4bf",
    },
    coverImage: "/images/projects/apex-precision/cover.webp",
    coverAlt: "Apex Precision Enterprise Manufacturing ERP telemetry and ACID invariants showcase",
    screenshots: [
      {
        src: "/images/projects/apex-precision/cover.webp",
        alt: "Apex Precision ACID invariant architecture and Decimal.js ledger overview",
        caption: "Cross-module ACID transaction invariants uniting CNC production, metrology QC, and Decimal.js GST billing.",
      },
      {
        src: "/images/projects/apex-precision/screen-1.webp",
        alt: "Apex Precision quality metrology reconciliation and consignment dispatch gate",
        caption: "Metrology QC reconciliation (`Inspected == Approved + Rejected + Rework`) gating consignment dispatch.",
      },
    ],
    githubMeta: {
      repoName: "Apex-Precision",
      primaryLanguage: "TypeScript",
      languages: [
        { name: "TypeScript", pct: 99.8, color: "#3178c6" },
        { name: "HTML/CSS", pct: 0.2, color: "#e34c26" },
      ],
      stars: 0,
      pinned: true,
    },
  },
  {
    slug: "skincare-ai",
    featured: true,
    featuredOrder: 4,
    name: "SkinCare AI — Adaptive Dermatology Screening",
    shortName: "SkinCare AI",
    category: "Explainable Computer Vision & Bayesian Triage",
    filterTag: "AI & ML",
    oneLiner:
      "Combines calibrated PyTorch lesion vision, Grad-CAM++ heatmaps, and an entropy-ranked Bayesian symptom consultation so users get explainable dermatological triage rather than an opaque black-box label.",
    badge: "93.6% Top-3 Accuracy",
    year: "2026",
    role: "Solo Full-Stack & Deep Learning Developer",
    overview:
      "Single-shot skin lesion classifiers often return overconfident predictions on blurry uploads without asking a single clinical symptom question. SkinCare AI (Skin Disease Detection) runs image quality and skin-presence gates, calibrated PyTorch CNN transfer learning across 10 dermatological classes, Grad-CAM++ visual heatmaps, ABCDE morphological descriptors, and an adaptive 19-question Bayesian consultation persisted across 6 Mongoose models.",
    problem:
      "Consumers uploading skin photos face two failure modes: poor-quality or non-skin images produce meaningless neural network outputs, and visually similar conditions require patient history (onset, itching, fever, progression) to separate benign rashes from red-flag escalations.",
    solution:
      "Built a full-stack React/Vite + Node/Express API (12 route declarations, Multer MIME/size validation, optional Cloudinary storage, Google OAuth/JWT, and rate limiting) orchestrating a Python/PyTorch vision and transfer-learning pipeline. Added post-hoc temperature calibration, Grad-CAM++ explainability, ABCDE border/asymmetry metrics, and an adaptive Bayesian consultation engine that ranks follow-up questions by Shannon entropy and information gain, logs an audit trail across 6 Mongoose schemas, and uses Gemini strictly for plain-language summaries.",
    keyFeatures: [
      "Pre-inference quality and skin-presence gates checking resolution, blur, brightness, and lesion framing before running PyTorch inference.",
      "Calibrated 10-class PyTorch CNN & EfficientNet transfer-learning pipeline achieving 93.62% Top-3 held-out test accuracy across 1,629 test images.",
      "Visual explainability suite generating Grad-CAM++ saliency heatmaps, ABCDE morphological descriptors, and cosine-similar reference embeddings.",
      "Adaptive Bayesian symptom consultation selecting high-information-gain questions from a 19-question clinical bank with contradiction and red-flag detection.",
      "12 Express API routes backed by 6 Mongoose models, Google OAuth/JWT authentication, guest usage tracking, and 11 Node/Python automated test suites.",
    ],
    techStack: {
      Frontend: ["React 19", "Vite", "React Router 7", "Lucide Icons"],
      Backend: ["Node.js", "Express.js (12 Routes)", "Multer", "Google OAuth & JWT"],
      Data: ["MongoDB", "Mongoose (6 Schemas)", "Cloudinary"],
      AI: ["PyTorch & torchvision", "EfficientNet / ResNet CNN", "Grad-CAM++ & ABCDE", "Bayesian Info-Gain", "Gemini API"],
      Infra: ["Node Test Runner (7 Suites)", "Python unittest (4 Suites)"],
    },
    architectureSummary:
      "React SPA uploads lesion imagery through hardened Express/Multer routes to a Python PyTorch vision subprocess (quality gate -> calibrated CNN -> Grad-CAM++/ABCDE), then iterates through an information-gain Bayesian consultation stored in MongoDB.",
    architectureNodes: [
      {
        id: "upload",
        title: "React SPA + Multer Gate",
        subtitle: "MIME/Size Check, OAuth/JWT & Quality Gate",
        layer: "input",
      },
      {
        id: "vision",
        title: "PyTorch CNN + Grad-CAM++",
        subtitle: "Temperature Calibration & ABCDE Descriptors",
        layer: "engine",
      },
      {
        id: "bayes",
        title: "Bayesian Info-Gain Consult",
        subtitle: "19-Question Entropy Ranker & Red-Flag Stop",
        layer: "core",
      },
      {
        id: "mongo",
        title: "MongoDB Audit & Guidance",
        subtitle: "6 Mongoose Models + Gemini Plain Explanation",
        layer: "storage",
      },
    ],
    results: [
      {
        value: "93.6%",
        numericValue: 93.6,
        suffix: "%",
        decimals: 1,
        label: "Top-3 Accuracy on 1,629 Held-Out Test Images",
      },
      {
        value: "19",
        numericValue: 19,
        label: "Clinical Questions Ranked by Information Gain",
      },
      {
        value: "12",
        numericValue: 12,
        label: "Hardened Express API Routes & 6 Mongoose Models",
      },
      {
        value: "11",
        numericValue: 11,
        label: "Automated Node & Python ML Verification Suites",
      },
    ],
    learnings: [
      "Rejecting out-of-focus or low-contrast images before CNN inference improved downstream calibration far more than tweaking classifier heads alone.",
      "Ranking symptom questions dynamically by expected entropy reduction shortened consultations to 4–6 targeted questions instead of forcing all 19.",
      "Next step: convert the calibrated PyTorch checkpoint to quantized ONNX Runtime for sub-200ms persistent worker inference without subprocess cold-starts.",
    ],
    links: {
      github: "https://github.com/shribeingshri/SkinCare",
    },
    palette: {
      primary: "#db2777",
      secondary: "#7c3aed",
      accent: "#fb7185",
    },
    coverImage: "/images/projects/skincare/cover.webp",
    coverAlt: "SkinCare AI explainable dermatological vision and adaptive Bayesian consultation overview",
    screenshots: [
      {
        src: "/images/projects/skincare/cover.webp",
        alt: "SkinCare AI multi-stage vision and Bayesian consultation summary",
        caption: "Four-stage dermatology screening pipeline uniting quality gates, Grad-CAM++, and entropy-driven Bayesian Q&A.",
      },
      {
        src: "/images/projects/skincare/screen-1.webp",
        alt: "10-class held-out test set confusion matrix from SkinCare AI training run",
        caption: "Verified 10-class confusion matrix evaluated across 1,629 held-out dermatological test images.",
      },
      {
        src: "/images/projects/skincare/screen-2.webp",
        alt: "Validation and training accuracy progression curve across epochs",
        caption: "Training and validation accuracy progression reaching 94.2% validation Top-3 accuracy.",
      },
      {
        src: "/images/projects/skincare/screen-3.webp",
        alt: "Cross-entropy loss convergence curve during PyTorch training",
        caption: "Calibrated cross-entropy loss convergence across training and validation splits.",
      },
    ],
    githubMeta: {
      repoName: "SkinCare",
      primaryLanguage: "Python",
      languages: [
        { name: "Python", pct: 47.7, color: "#3572A5" },
        { name: "JavaScript", pct: 42.6, color: "#f1e05a" },
        { name: "CSS", pct: 9.6, color: "#563d7c" },
      ],
      stars: 0,
    },
  },
  {
    slug: "pause",
    featured: false,
    name: "PAUSE — Multi-Surface AI Scam Shield",
    shortName: "PAUSE",
    category: "Consumer Cybersecurity & Multi-Surface ML",
    filterTag: "Voice & Security",
    oneLiner:
      "Detects psychological scam hooks and malicious URLs across Web, Gmail, WhatsApp Web, and Android—paired with a 100% browser-local 1930 cybercrime rescue workflow.",
    badge: "5 Surfaces · 75 Tests",
    year: "2026",
    role: "Full-Stack, ML & Browser Extension Developer",
    overview:
      "Modern scams in India—digital arrest threats, fake KYC freezes, UPI collect traps, and task-deposit frauds—exploit urgency before victims can think. PAUSE embeds a hybrid risk engine (14-tactic manipulation rules + 4 scikit-learn TF-IDF classifiers trained on ~39,000 curated messages + live URLhaus malware lookups) across five surfaces, including a Chrome Manifest V3 extension and a Kotlin/Jetpack Compose Android share sheet.",
    problem:
      "Scammers weaponize panic across SMS, WhatsApp, email, and Hinglish phone calls simultaneously. Cloud-only LLM detectors leak sensitive personal messages, fabricate uncalibrated confidence percentages, and offer zero actionable help if a victim has already transferred money.",
    solution:
      "Engineered one FastAPI hybrid risk engine serving five surfaces: a Web Checker, a 100% client-side 1930 / bank emergency Rescue Flow (zero server data transmission), an interactive 10-scenario WhatsApp Simulator, a Manifest V3 Chrome Extension injecting inline verdicts into Gmail & WhatsApp Web, and a native Kotlin + Jetpack Compose Android `Share to PAUSE` companion app. Stripped ungrounded LLM quotes to block prompt injection and verified everything with 75 offline automated tests.",
    keyFeatures: [
      "Hybrid 3-layer risk engine fusing 14 psychological manipulation tactic rules, 4 word/char TF-IDF LogisticRegression pipelines, and URLhaus threat feeds.",
      "Chrome Manifest V3 extension scanning live Gmail threads and WhatsApp Web chats inline without remote code execution.",
      "Native Kotlin + Jetpack Compose Android app registering `ACTION_SEND` so users share suspicious text from any app in two taps.",
      "100% browser-only Emergency Rescue Flow guiding victims through India's 1930 helpline, cybercrime.gov.in, and local incident report generation.",
      "Leak-free deduplicated training pipeline (~39k messages) and 75 offline tests (43 pytest + 32 Node/jsdom).",
    ],
    techStack: {
      Frontend: ["Vanilla ES6+", "Chrome Manifest V3", "Kotlin & Jetpack Compose"],
      Backend: ["Python 3.12", "FastAPI", "Uvicorn"],
      Data: ["39k Deduplicated Scam/SMS Corpus", "URLhaus Threat Feed"],
      AI: ["scikit-learn (4 TF-IDF + LogisticRegression Models)", "14-Tactic Rule Engine", "Grounded Gemini Adapter"],
      Infra: ["43 Pytest + 32 Node/jsdom Tests", "Docker", "Vercel"],
    },
    architectureSummary:
      "Web Checker, WhatsApp Simulator, Chrome MV3 Extension, and Kotlin Android Share target all query a unified FastAPI hybrid verdict router combining 14 tactic rules, 4 TF-IDF classifiers, URLhaus lookups, and quote-verified explanations.",
    architectureNodes: [
      {
        id: "surfaces",
        title: "5 User Surfaces",
        subtitle: "Web · Chrome MV3 · Android Kotlin · Simulator",
        layer: "input",
      },
      {
        id: "rules",
        title: "14-Tactic Manipulation Rules",
        subtitle: "Digital Arrest, KYC Freeze, OTP & Remote App Hooks",
        layer: "core",
      },
      {
        id: "ml",
        title: "4 TF-IDF + URLhaus Engine",
        subtitle: "SMS, 4-Class Category, Hinglish Call & Malware URLs",
        layer: "engine",
      },
      {
        id: "rescue",
        title: "Verdict & 1930 Rescue Flow",
        subtitle: "Zero-Server Incident Report & Safe Next Steps",
        layer: "storage",
      },
    ],
    results: [
      {
        value: "5",
        numericValue: 5,
        label: "Integrated Surfaces (Web, MV3, Android, Sim, Rescue)",
      },
      {
        value: "39k",
        numericValue: 39,
        suffix: "k",
        label: "Curated & Deduplicated Training Messages",
      },
      {
        value: "14",
        numericValue: 14,
        label: "Psychological Scam Manipulation Tactic Detectors",
      },
      {
        value: "75",
        numericValue: 75,
        label: "Offline Automated Backend & Extension Tests",
      },
    ],
    learnings: [
      "Refusing to display uncalibrated logistic-regression probabilities—and instead surfacing the exact manipulation hooks triggered—made warnings far clearer for non-technical users.",
      "Stripping any optional LLM quote that is not an exact substring of the input eliminated prompt-injection spoofing inside hostile scam messages.",
      "Next step: connect the WhatsApp prototype flow to a forward-to-check WhatsApp Business Cloud API helpline.",
    ],
    links: {
      github: "https://github.com/shribeingshri/Pause",
      live: "https://pause-sandy-phi.vercel.app",
    },
    palette: {
      primary: "#e11d48",
      secondary: "#9333ea",
      accent: "#fb923c",
    },
    coverImage: "/images/projects/pause/cover.webp",
    coverAlt: "PAUSE AI scam detection landing page and Gmail Chrome extension showcase",
    screenshots: [
      {
        src: "/images/projects/pause/cover.webp",
        alt: "PAUSE home hero and inline Gmail Chrome extension preview",
        caption: "PAUSE landing showcase demonstrating inline Gmail scam tactic detection.",
      },
      {
        src: "/images/projects/pause/screen-1.webp",
        alt: "PAUSE web scam checker verdict breakdown",
        caption: "Explainable risk verdict highlighting manipulation tactics, URLhaus checks, and calm protective actions.",
      },
      {
        src: "/images/projects/pause/screen-2.webp",
        alt: "PAUSE 100% browser-local 1930 emergency rescue flow",
        caption: "Zero-server Emergency Rescue Flow generating an actionable 1930 cybercrime complaint summary locally.",
      },
      {
        src: "/images/projects/pause/screen-3.webp",
        alt: "PAUSE interactive WhatsApp scam detection simulator",
        caption: "Interactive WhatsApp-style simulator streaming Hinglish, courier, and digital-arrest scam scenarios.",
      },
    ],
    githubMeta: {
      repoName: "Pause",
      primaryLanguage: "JavaScript",
      languages: [
        { name: "JavaScript", pct: 41.0, color: "#f1e05a" },
        { name: "Python", pct: 36.2, color: "#3572A5" },
        { name: "Kotlin", pct: 8.8, color: "#A97BFF" },
        { name: "HTML/CSS", pct: 13.8, color: "#e34c26" },
      ],
      stars: 0,
    },
  },
  {
    slug: "solvendo",
    featured: false,
    name: "Solvendo — Entity Reconciler & Claim Verifier",
    shortName: "Solvendo",
    category: "High-Performance ML & Adversarial Verification",
    filterTag: "AI & ML",
    oneLiner:
      "Links 50,000 × 50,000 noisy corporate records in under 90 seconds on a single CPU core at 99.01% precision, paired with an adversarial Prosecutor-vs-Defense primary-source verifier.",
    badge: "99.01% Precision · 0.958 F1",
    year: "2026",
    role: "ML Systems & Applied Verification Engineer",
    overview:
      "Built for the Solvendo Internship 2026 Challenge, this repository contains two rigorous offline verification systems: Problem A ('The Reconciler'), a single-core two-stage gradient-boosted entity-resolution engine reconciling 2.5 billion potential corporate registry pairs in under 90 seconds with zero network access; and Problem B ('The Verifier'), an artifact-gated Prosecutor-vs-Defense geopolitical claim auditing pipeline with Brier calibration.",
    problem:
      "Comparing 50,000 × 50,000 noisy corporate entities (2.5×10⁹ pairs) directly on 1 CPU core within 90 seconds is computationally impossible, while exact-key joins miss transliterations, historical city aliases ('Bombay'/'SIN'), legal-form variants ('Kabushiki Kaisha' vs 'KK'), and 55–72% missing address/registry metadata.",
    solution:
      "Separated retrieval, pairwise scoring, and graph competition. Built NFKD + legal-suffix + alias normalization feeding a 3-channel bidirectional blocker (exact keys, rare-IDF inverted index, sparse char 3-gram TF-IDF) that prunes 99.97% of pairs to 742,983 candidates (93.09% recall ceiling). Scored pairs with 65 float32 features in Stage 1 (`HistGradientBoostingClassifier`), then constructed 9 bidirectional rival-competition features in Stage 2 to hit 99.01% precision and 0.9577 F1—alongside Problem B's dual-pass Prosecutor/Defense primary-source auditor.",
    keyFeatures: [
      "99.97% Cartesian space pruning (2.5B -> 742,983 pairs) across exact, rare-token IDF, and sparse character 3-gram TF-IDF channels.",
      "Two-stage HistGradientBoosting architecture combining 65 pairwise lexical/date/IDF features with 9 graph-level rival competition features.",
      "99.01% precision and 0.9577 end-to-end F1 across leakage-safe 3-seed outer 5-fold nested cross-validation (~99.6% of reachable matches recovered).",
      "Strict <=90-second, 1-CPU-core, zero-network offline execution with adaptive wall-clock time guard and vendored Linux wheels.",
      "Problem B Adversarial Verifier: SHA-256 cached primary registries, Prosecutor-vs-Defense dual audit, substring guardrails, and standalone HITL workbench.",
    ],
    techStack: {
      Frontend: ["Standalone Zero-Backend HITL Workbench (HTML/JS)"],
      Backend: ["Python", "Deterministic Offline CLI Runner"],
      Data: ["Sparse CSR Inverted Indexes", "SHA-256 Primary Artifact Cache"],
      AI: ["scikit-learn HistGradientBoosting", "Char 3-Gram TF-IDF", "3-Class Brier Calibration"],
      Infra: ["Leakage & Determinism Pytest Suite", "1-CPU <90s Runtime Guard"],
    },
    architectureSummary:
      "NFKD/legal-alias normalizer feeds a 3-channel sparse blocker (2.5B -> 743k pairs), scored by Stage-1 pairwise HistGradientBoosting (65 features) and Stage-2 bidirectional rival re-ranking (9 graph features) before constrained F1 thresholding.",
    architectureNodes: [
      {
        id: "norm",
        title: "50k × 50k Normalizer",
        subtitle: "Legal Forms, City Aliases & Date Disambiguation",
        layer: "input",
      },
      {
        id: "block",
        title: "3-Channel Sparse Blocker",
        subtitle: "2.5B -> 742,983 Pairs (99.97% Pruned)",
        layer: "core",
      },
      {
        id: "hgb",
        title: "Two-Stage HistGradientBoost",
        subtitle: "65 Pairwise + 9 Graph Competition Features",
        layer: "engine",
      },
      {
        id: "audit",
        title: "F1 Selector & HITL Verifier",
        subtitle: "99.01% Precision (<90s, 1 CPU, Offline)",
        layer: "storage",
      },
    ],
    results: [
      {
        value: "99.0%",
        numericValue: 99.01,
        suffix: "%",
        decimals: 2,
        label: "3-Seed Nested CV Precision (0.9577 F1)",
      },
      {
        value: "99.97%",
        numericValue: 99.97,
        suffix: "%",
        decimals: 2,
        label: " pruning of 2.5 Billion Potential Entity Pairs",
      },
      {
        value: "<90s",
        numericValue: 90,
        prefix: "<",
        suffix: "s",
        label: "Single-Core Zero-Network Runtime Budget",
      },
      {
        value: "74",
        numericValue: 74,
        label: "Engineered Pairwise & Graph Rival Features",
      },
    ],
    learnings: [
      "Adding Stage-2 candidate-competition features (gap to best rival on both A and B sides) eliminated almost all false positives on common corporate prefixes.",
      "Computing IDF and alias maps strictly inside each outer cross-validation fold prevented subtle transductive data leakage.",
      "Next step: compile the string-similarity kernel with Cython/Numba to free extra runtime budget for soft phonetic blocking.",
    ],
    links: {
      github: "https://github.com/shribeingshri/Solvendo-Challenge",
    },
    palette: {
      primary: "#059669",
      secondary: "#0284c7",
      accent: "#34d399",
    },
    coverImage: "/images/projects/solvendo/cover.webp",
    coverAlt: "Solvendo two-stage entity resolution pipeline metrics and single-core architecture",
    screenshots: [
      {
        src: "/images/projects/solvendo/cover.webp",
        alt: "Solvendo Problem A Reconciler 50k x 50k entity resolution telemetry",
        caption: "Problem A: 2.5B corporate pair space pruned 99.97% and scored by two-stage HistGradientBoosting at 99.01% precision.",
      },
      {
        src: "/images/projects/solvendo/screen-1.webp",
        alt: "Solvendo Problem B Prosecutor vs Defense primary-source claim verifier",
        caption: "Problem B: Artifact-gated Prosecutor-vs-Defense dual audit with 3-class Brier calibration and HITL workbench.",
      },
    ],
    githubMeta: {
      repoName: "Solvendo-Challenge",
      primaryLanguage: "Python",
      languages: [
        { name: "HTML (HITL Bundle)", pct: 85.8, color: "#e34c26" },
        { name: "Python", pct: 10.2, color: "#3572A5" },
        { name: "JavaScript", pct: 3.8, color: "#f1e05a" },
      ],
      stars: 0,
    },
  },
  {
    slug: "buildmore-stock",
    featured: false,
    name: "Buildmore — Concurrency-Safe Stock Ledger",
    shortName: "Buildmore Stock",
    category: "Real-Time Inventory & Transactional Backend",
    filterTag: "Full-Stack Systems",
    oneLiner:
      "Prevents negative-stock race conditions for Buildmore Ventures LLP using MySQL InnoDB row-level locking, immutable movement ledgers, and live Socket.IO replenishment alerts.",
    badge: "Live Client System",
    year: "2026",
    role: "Full-Stack Developer (Built for Buildmore Ventures LLP)",
    overview:
      "Built for Buildmore Ventures LLP, this full-stack inventory and stock-updating platform replaces error-prone manual stock sheets with concurrency-safe MySQL InnoDB transactions, RBAC-enforced Admin/Staff permissions, instant Socket.IO low-stock alerts across connected terminals, QR code item tags, and multi-format audit exports.",
    problem:
      "When multiple warehouse staff record Stock-Out dispatches simultaneously without database row locks, race conditions create negative stock counts and overwrite movement history—while hard-deleting old SKUs destroys financial audit trails.",
    solution:
      "Engineered a Node.js + Express + MySQL InnoDB backend executing every Stock-In, Stock-Out, and adjustment inside `SELECT ... FOR UPDATE` row-locked transactions with soft-archive protection for items carrying ledger history. Added HttpOnly JWT cookie auth, Helmet/rate-limit hardening, real-time Socket.IO threshold alerts that auto-resolve on restock, QR code generation, and CSV/ExcelJS/PDFKit report pipelines.",
    keyFeatures: [
      "MySQL InnoDB `SELECT ... FOR UPDATE` row-level locking making negative stock mathematically impossible under concurrent requests.",
      "Immutable stock transaction ledger recording previous stock, new stock, actor, reference number, and timestamp with archive-only SKU retirement.",
      "Real-time Socket.IO low-stock and out-of-stock alert broadcasts that automatically resolve upon replenishment.",
      "Role-based `ADMIN` and `STAFF` access control with `bcrypt` hashing, `HttpOnly` JWT cookies, rate-limited login, and Helmet headers.",
      "One-click inventory and movement exports to CSV, Excel (`.xlsx` via ExcelJS), and PDF (`.pdf` via PDFKit) plus instant item QR generation.",
    ],
    techStack: {
      Frontend: ["ES6+ Modular SPA", "Chart.js", "Socket.IO Client", "CSS Design Tokens"],
      Backend: ["Node.js", "Express.js", "Socket.IO", "ExcelJS & PDFKit", "QRCode"],
      Data: ["MySQL (InnoDB)", "mysql2/promise Connection Pool"],
      Infra: ["Concurrency & Integration Tests", "Vercel"],
    },
    architectureSummary:
      "9-module ES6 SPA and Socket.IO client connect to an Express RBAC backend executing row-locked MySQL InnoDB stock transactions, broadcasting threshold events in real time, and streaming Excel/PDF/QR artifacts.",
    architectureNodes: [
      {
        id: "spa",
        title: "9-Module Inventory SPA",
        subtitle: "Chart.js KPIs, QR Modal & Live Socket Feed",
        layer: "input",
      },
      {
        id: "auth",
        title: "Express RBAC & Security",
        subtitle: "HttpOnly JWT, Rate Limit & ADMIN/STAFF Guards",
        layer: "core",
      },
      {
        id: "tx",
        title: "Transactional Stock Service",
        subtitle: "SELECT ... FOR UPDATE Row-Locked Ledger",
        layer: "engine",
      },
      {
        id: "mysql",
        title: "MySQL InnoDB & Exporters",
        subtitle: "Audit Trail + CSV / ExcelJS / PDFKit Reports",
        layer: "storage",
      },
    ],
    results: [
      {
        value: "0",
        numericValue: 0,
        label: "Negative-Stock Race Conditions via Row Locking",
      },
      {
        value: "9",
        numericValue: 9,
        label: "Modular Real-Time Operations & Analytics Views",
      },
      {
        value: "3",
        numericValue: 3,
        label: "Audit Export Pipelines (CSV, XLSX, PDF)",
      },
      {
        value: "100%",
        numericValue: 100,
        suffix: "%",
        label: "Immutable Before/After Stock Audit Coverage",
      },
    ],
    learnings: [
      "Enforcing `SELECT ... FOR UPDATE` inside explicit InnoDB transactions passed concurrent stock-out stress tests where optimistic application checks failed.",
      "Archiving SKUs with historical movements instead of hard-deleting rows preserved 100% referential integrity for monthly reconciliation reports.",
      "Next step: add camera-based mobile barcode/QR scanning for rapid warehouse receiving.",
    ],
    links: {
      github: "https://github.com/shribeingshri/WEB-BASED-STOCK-UPDATING-SYSTEM",
      live: "https://web-based-stock-updating-system.vercel.app",
    },
    palette: {
      primary: "#d97706",
      secondary: "#b45309",
      accent: "#fbbf24",
    },
    coverImage: "/images/projects/buildmore-stock/cover.webp",
    coverAlt: "Buildmore Ventures LLP concurrency-safe stock updating and MySQL InnoDB ledger showcase",
    screenshots: [
      {
        src: "/images/projects/buildmore-stock/cover.webp",
        alt: "Buildmore Ventures LLP transactional stock ledger overview",
        caption: "Row-locked MySQL InnoDB inventory transactions paired with real-time Socket.IO threshold alerts.",
      },
    ],
    githubMeta: {
      repoName: "WEB-BASED-STOCK-UPDATING-SYSTEM",
      primaryLanguage: "JavaScript",
      languages: [
        { name: "JavaScript", pct: 89.2, color: "#f1e05a" },
        { name: "CSS", pct: 6.3, color: "#563d7c" },
        { name: "HTML", pct: 4.5, color: "#e34c26" },
      ],
      stars: 0,
    },
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured).sort(
  (a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99)
);

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(currentSlug: string): ProjectEntry {
  const idx = PROJECTS.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return PROJECTS[0];
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
