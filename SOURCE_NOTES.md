# Source Notes & Fact Verification Ledger

This file records the exact origin of every project, metric, credential, and asset displayed on **Shriram VS's Portfolio**, adhering strictly to **Section 0A** of *The Ultimate Portfolio Blueprint*.

---

## 1. Personal Identity & Contact

| Fact | Value Used | Source |
|---|---|---|
| Full Name | Shriram VS | Resume (p. 1) & GitHub Profile (`shribeingshri`) |
| Location | Bengaluru, Karnataka, India (`IST · UTC+5:30`) | Resume (p. 1: Medahalli, Bengaluru – 560049) |
| Primary Email | `vsshriram77@gmail.com` | Resume (p. 1) |
| Academic Email | `shriram.cse24@cmrit.ac.in` | Resume (p. 1) |
| Phone | `+91 9108628424` | Resume (p. 1) |
| GitHub | `https://github.com/shribeingshri` | Resume (p. 1) & GitHub API |
| LinkedIn | `https://www.linkedin.com/in/shriram-vs-4ba367270` | Resume (p. 1) |
| X / Twitter | *Omitted (`null` on GitHub, absent on Resume)* | Per Rule 3: not invented |
| Booking Link | Configurable constant in `src/data/profile.ts` (defaults to pre-filled 15-min intro call email until personal Cal.com/Calendly slug is confirmed — **TO CONFIRM**) | Per Rule 3: not invented |
| Spoken Languages | English (Fluent), Tamil (Fluent), Hindi (Fluent), Kannada (Professional Working Proficiency) | Resume (p. 3) |

---

## 2. Education & Work Experience

| Entry | Details | Source |
|---|---|---|
| **B.E. Computer Science & Engineering** | CMR Institute of Technology, Bengaluru · **CGPA: 8.5** · `2024 – 2028 (Pursuing)` | Resume (p. 1) |
| **12th Grade (Science)** | Lake Montfort School, Bengaluru · **88.4%** · `2024` | Resume (p. 1) |
| **10th Grade** | New Baldwin International School, Bengaluru · **86%** · `2022` | Resume (p. 1) |
| **Frontend Associate — EdAlpha** | `June 2025 – October 2025` · UI/UX design improvements, interactive frontend animations, modern layouts, navigation clarity, and public-facing brand representation. | Resume (p. 2) |

---

## 3. Master Project List & Cross-Check Notes (7 Real Projects)

### Featured Project 1 — ProofResearch (`proof-research`)
- **Sources:** Resume (p. 1: *"Proof Research | Gardenia 2K26 Hackathon — 🥇 Winner (First Prize)"*) + GitHub (`https://github.com/shribeingshri/ProofResearch`, description: *"GCU 2026 winning project"*, live deployment: `https://proofresearch.vercel.app`).
- **Verified Metrics:**
  - **1st Prize Winner** — Gardenia 2K26 Hackathon (Resume p. 1 & p. 2).
  - **32 PostgreSQL/Supabase tables & 14 migrations** (Resume p. 1).
  - **384-dim `all-MiniLM-L6-v2` embeddings + 6-view Random Forest ensemble** achieving **93.33% accuracy, 100% precision, and 0.80 F1** vs 0.50 F1 for raw cosine similarity (`ProofResearch/README.md`).
  - **128 / 128 passing Vitest tests** across 15 test suites covering SHA-256 hash-chain ledger tamper detection, Charter v1.0 RLS gating, deterministic reward splits, and ML fallback (`ProofResearch/README.md`).
- **Media:** Real repository cover (`assets/hero-banner.jpg`) and architecture diagram (`assets/system-architecture.jpg`), paired with custom interactive SVG architecture schematic.

### Featured Project 2 — Saakshya: Voice-First ASHA Field Register (`saakshya`)
- **Sources:** Resume (p. 2: *"Saakshya – Voice-First ASHA Field Register | Gnani Voice Hackathon 2026"*) + GitHub (`https://github.com/shribeingshri/Saakshya-web`, pinned repo, live deployment: `https://sakshya-web.vercel.app`).
- **Verified Metrics:**
  - **44 MoHFW-cited maternal & newborn danger signs** with deterministic Unicode-aware negation and history handling (Resume p. 2 & `Saakshya-web/README.md`).
  - **16 kHz mono PCM WebSocket streaming** to Gnani Prisma STT & Timbre TTS with **ONNX Silero VAD barge-in (>= 192 ms)** and turn-ID cancellation (Resume p. 2 & `Saakshya-web/README.md`).
  - **10-language Next.js/TypeScript clinical portal** with 9-state voice confirmation flow, IndexedDB offline drafts, and PHC supervisor alert view (Resume p. 2).
  - **369 passing pytest unit & contract tests** (`Saakshya-web/README.md`).
- **Media:** Real repository screenshots (`docs/media/english-player.jpg`, `docs/media/report-screenshot.png`, `docs/media/route-map-ui.png`, `docs/media/tamil-player.jpg`, `asha-route-map.jpg`) and YouTube demos (`https://www.youtube.com/watch?v=95zhO-07A8E` English, `https://www.youtube.com/watch?v=sJQvE8ixwz0` Tamil).

### Featured Project 3 — Apex Precision: Enterprise Manufacturing ERP (`apex-precision`)
- **Sources:** GitHub (`https://github.com/shribeingshri/Apex-Precision`, pinned repo, live deployment: `https://apex-precision-teal.vercel.app`).
- **Verified Metrics & Cross-Check Flag:**
  - **21 REST API domain modules** and **20 React Router v7 views** (`Apex-Precision/README.md`).
  - **7-Role × 47-Permission RBAC** matrix and zero-float `Decimal.js` + PostgreSQL `DECIMAL(12,2)` financial & 18% GST invoicing ledger (`Apex-Precision/README.md`).
  - *Cross-check note:* `README.md` Section "System Architecture / Relational Database Topology" states **30 relational models and 18 strict enums**, whereas a file-tree comment line says `26 relational models & 18 enums`. We display **30 Prisma/PostgreSQL models & 18 enums** from the topology table and record the discrepancy here.
- **Media:** Stylised liquid-gradient cover and structured UI previews generated per Blueprint Section 0B ("If a project has no screenshots: generate a stylised cover...").

### Featured Project 4 — SkinCare AI / Skin Disease Detection (`skincare-ai`)
- **Sources:** Resume (p. 1–2: *"Skin Disease Detection | 2026"*) + GitHub (`https://github.com/shribeingshri/SkinCare`).
- **Verified Metrics & Cross-Check Flag:**
  - **12 Express API route declarations** & **6 Mongoose models** with Multer MIME/size checks, Cloudinary support, Google OAuth/JWT, and rate limiting (Resume p. 1–2).
  - **19-question adaptive Bayesian symptom consultation** ranking follow-up questions by entropy & information gain with stopping conditions, audit trail, and Gemini explanations (Resume p. 1 & `SkinCare/README.md`).
  - **93.62% Top-3 test accuracy (72.13% Top-1)** across **1,629 held-out test images** across 10 dermatological classes, plus Grad-CAM++ visual explainability and ABCDE morphological extraction (`SkinCare/README.md`).
  - *Cross-check note (Rule 2):* Resume notes an **EfficientNet transfer-learning pipeline** in PyTorch, while `SkinCare/README.md` also reports baseline benchmark numbers from a **10-class ResNet-18** run. Per Rule 2, the Resume's EfficientNet transfer-learning architecture is prioritized in the primary summary while the repository's verified 1,629-image held-out evaluation charts and numbers are explicitly attributed.
- **Media:** Real repository ML evaluation artifacts (`confusion_matrix.png`, `accuracy_curve.png`, `loss_curve.png`) + stylised clinical cover artwork.

### Project 5 — PAUSE: Multi-Surface AI Scam Shield (`pause`)
- **Sources:** GitHub (`https://github.com/shribeingshri/Pause`, live deployment: `https://pause-sandy-phi.vercel.app`).
- **Verified Metrics:**
  - **5 integrated surfaces:** Web Checker, 100% browser-only 1930 Cybercrime Rescue Flow, Interactive WhatsApp Simulator (`/whatsapp-demo`), Chrome Manifest V3 Extension (Gmail & WhatsApp Web), and Kotlin + Jetpack Compose Android app (`Share to PAUSE`).
  - **14-tactic psychological manipulation rules engine** + **4 TF-IDF & LogisticRegression classifiers** trained across ~39k curated messages + live **URLhaus** threat intelligence (`Pause/README.md`).
  - **75 automated offline tests** (`43 pytest` backend/Playwright + `32 Node/jsdom` extension & UI tests).
- **Media:** Real repository screenshots (`01_home_hero_gmail_showcase.png`, `02_web_checker_scam_verdict.png`, `03_rescue_flow.png`, `04_whatsapp_simulator_scam.png`, `07_model_evaluation.png`).

### Project 6 — Solvendo: Entity Reconciler & Claim Verifier (`solvendo`)
- **Sources:** GitHub (`https://github.com/shribeingshri/Solvendo-Challenge`, Solvendo Internship 2026 Challenge).
- **Verified Metrics:**
  - **Problem A (The Reconciler):** Offline, single-core entity resolution across **50,000 × 50,000** noisy corporate records (`2.5B` pair space pruned 99.97% to `742,983` candidates) using 65 pairwise + 9 graph-competition features and two-stage `HistGradientBoostingClassifier` under a **90-second, 1-CPU, zero-network** budget — achieving **99.01% precision, 92.74% recall, and 0.9577 F1** across leakage-safe 3-seed nested CV (`problemA/README.md`).
  - **Problem B (The Verifier):** Artifact-gated **Prosecutor vs. Defense** dual-pass claim verification across 30 geopolitical/treaty claims with 3-class Brier calibration and a zero-backend HITL workbench (`problemB/README.md`).

### Project 7 — Buildmore Stock & Inventory Ledger (`buildmore-stock`)
- **Sources:** GitHub (`https://github.com/shribeingshri/WEB-BASED-STOCK-UPDATING-SYSTEM`, live deployment: `https://web-based-stock-updating-system.vercel.app`).
- **Verified Metrics:**
  - Built for **Buildmore Ventures LLP** (VTU BCS586).
  - Concurrency-safe MySQL InnoDB transactions with `SELECT ... FOR UPDATE` row-level locking, immutable stock movement audit ledger, Socket.IO real-time low-stock alerts, product QR generation, and CSV / `.xlsx` (ExcelJS) / `.pdf` (PDFKit) exports.

---

## 4. Hackathons, Leadership & Certifications

- **Gardenia Hackathon 2026:** 1st Place Winner (First Prize) with team (`ProofResearch`) — Resume (p. 1, p. 2).
- **Build Bangalore 2.0 (2026):** Finalist among **1,024 participating teams**; advanced to final round — Resume (p. 2).
- **Gnani Voice Hackathon 2026:** Built `Saakshya` Voice-First ASHA Field Register — Resume (p. 2).
- **Smart India Hackathon (SIH) 2025 & Amazon ML Challenge 2026:** Participated — Resume (p. 2).
- **Vice President, Take A Bow Productions (2025–2026):** Led CMRIT theatre organization, coordinating inter-college events with **100–150 participants**, leading teams to NITK & VTU fests — Resume (p. 2).
- **Organising Committee Member, Sparda:** Inter-college sports fest at CMRIT — Resume (p. 2).
- **Certifications (Resume p. 2–3):**
  1. Copado Salesforce DevOps Certification (Sept 2026, ID: `080991`) — Copado
  2. Problem Solving (Intermediate) Certificate (Nov 2026, ID: `E5C4D1946140`) — HackerRank
  3. Programming Using Java (Jan 2026) — Infosys Springboard
  4. Data Structures & Algorithms using Python — Infosys Springboard
  5. Generative AI — Udemy
  6. Explainable AI — CMR Institute of Technology
