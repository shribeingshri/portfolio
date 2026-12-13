export interface SkillCategory {
  id: string;
  label: string;
  items: string[];
}

export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  organization: string;
  kind: "experience" | "hackathon" | "leadership" | "certification" | "education";
  impact: string;
  badge?: string;
}

export const PROFILE = {
  name: "Shriram VS",
  shortName: "Shriram",
  role: "Full-Stack & AI Systems Developer",
  location: "Bengaluru, India",
  timezone: "IST (UTC+5:30) · Overlap with EU, UK & US mornings",
  availability: "Available for Internships & Full-Stack / AI Engineering Roles",
  headline: "I build fast, verifiable AI and full-stack web products.",
  subline:
    "Engineering production web platforms, real-time voice pipelines, and calibrated ML microservices with React, Next.js, TypeScript, FastAPI, and PostgreSQL.",
  email: "vsshriram77@gmail.com",
  collegeEmail: "shriram.cse24@cmrit.ac.in",
  phone: "+91 9108628424",
  github: "https://github.com/shribeingshri",
  githubUsername: "shribeingshri",
  linkedin: "https://www.linkedin.com/in/shriram-vs-4ba367270",
  resumeUrl: "/Shriram_VS_Resume.pdf",
  // TO CONFIRM: Replace with personal Cal.com or Calendly link when ready (see SOURCE_NOTES.md)
  bookCallUrl:
    "mailto:vsshriram77@gmail.com?subject=15-Minute%20Intro%20Call%20%E2%80%94%20Shriram%20VS&body=Hi%20Shriram%2C%0A%0AI%20reviewed%20your%20portfolio%20and%20would%20love%20to%20schedule%20a%2015-minute%20call.%20Here%20are%20a%20couple%20of%20times%20that%20work%3A%0A",
  avatar: "/images/profile/avatar.webp",
  replyPromise: "I reply within 24 hours.",
  education: [
    {
      degree: "B.E. in Computer Science & Engineering",
      school: "CMR Institute of Technology, Bengaluru",
      period: "2024 – 2028 (Pursuing)",
      metric: "8.5 CGPA",
    },
    {
      degree: "12th Grade — Science",
      school: "Lake Montfort School, Bengaluru",
      period: "2024",
      metric: "88.4%",
    },
    {
      degree: "10th Grade",
      school: "New Baldwin International School, Bengaluru",
      period: "2022",
      metric: "86%",
    },
  ],
  spokenLanguages: [
    { name: "English", proficiency: "Fluent" },
    { name: "Tamil", proficiency: "Fluent" },
    { name: "Hindi", proficiency: "Fluent" },
    { name: "Kannada", proficiency: "Professional Working" },
  ],
  aboutStory: [
    "I'm Shriram VS, a Computer Science undergraduate at CMR Institute of Technology in Bengaluru (8.5 CGPA) who treats software engineering as applied systems design — where crisp interfaces meet deterministic backend guarantees.",
    "Whether it is streaming 16 kHz bilingual voice audio for rural ASHA health workers, chaining SHA-256 research provenance ledgers, or enforcing zero-float ACID financial invariants in a manufacturing ERP, I care deeply about building software that holds up under real-world pressure rather than just demo-day happy paths.",
    "Outside code, I served as Vice President of Take A Bow Productions at CMRIT, directing inter-college theatre productions with 100–150 participants and leading our team to NITK and VTU festivals. Stage direction taught me timing, pacing, and clarity — the exact instincts I bring to UI choreography and collaborative product shipping.",
  ],
  currently: [
    {
      label: "Building",
      value: "Real-time multimodal voice & deterministic verification workflows on FastAPI and Next.js.",
    },
    {
      label: "Exploring",
      value: "Calibrated ML uncertainty, entity resolution at scale, and WebGL shader interfaces.",
    },
    {
      label: "Seeking",
      value: "Software Engineering, Full-Stack, and Applied AI internships or product engineering roles.",
    },
  ],
  hireMeStrengths: [
    {
      title: "End-to-End Full-Stack Ownership",
      proof:
        "Architected 30-model Prisma/PostgreSQL ACID schemas, 32-table Supabase RLS systems, and 20-route typed React/Next.js frontends deployed live on Vercel.",
    },
    {
      title: "Applied AI With Deterministic Guardrails",
      proof:
        "Won 1st Prize at Gardenia 2K26 (384-D MiniLM + Random Forest, 93.3% accuracy) and built Saakshya's 16 kHz streaming voice assistant backed by 369 passing pytest contract tests.",
    },
    {
      title: "Battle-Tested Shipping & Team Leadership",
      proof:
        "Build Bangalore 2.0 Finalist (top tier out of 1,024 teams), former Frontend Associate at EdAlpha, and VP leading 100–150 participant inter-college productions.",
    },
  ],
  targetRoles: [
    "Full-Stack Software Engineer (Intern / Early Career)",
    "Applied AI & LLM Systems Engineer",
    "Frontend / Design Engineer (React, Next.js, TypeScript)",
    "Backend Systems Engineer (Node.js, FastAPI, PostgreSQL)",
  ],
};

// Focused 14 strongest skills grouped by category (Blueprint Section 8)
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "backend",
    label: "Backend",
    items: ["Node.js & Express", "Python & FastAPI", "WebSockets & REST"],
  },
  {
    id: "data",
    label: "Data",
    items: ["PostgreSQL & Supabase", "MongoDB", "MySQL & Prisma"],
  },
  {
    id: "ai",
    label: "AI & ML",
    items: ["PyTorch & scikit-learn", "Streaming STT/TTS & VAD", "LLM & Embedding Pipelines"],
  },
  {
    id: "tools",
    label: "Tools",
    items: ["Git, Linux & Vercel"],
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: "gardenia-2026",
    date: "2026",
    title: "1st Place Winner — Gardenia 2K26 Hackathon",
    organization: "ProofResearch (Research Provenance & Semantic Overlap Platform)",
    kind: "hackathon",
    badge: "First Prize",
    impact:
      "Won 1st Prize with a 32-table Supabase/PostgreSQL collaboration platform featuring a 384-D MiniLM + Random Forest overlap engine and SHA-256 hash-linked provenance ledger.",
  },
  {
    id: "build-bangalore-2026",
    date: "2026",
    title: "Grand Finalist — Build Bangalore 2.0",
    organization: "Selected among 1,024 Participating Teams",
    kind: "hackathon",
    badge: "Top Finalist / 1,024",
    impact:
      "Advanced to the final round out of 1,024 competing engineering teams in one of Bengaluru's largest builder hackathons.",
  },
  {
    id: "gnani-voice-2026",
    date: "2026",
    title: "Gnani Voice Hackathon 2026 — Saakshya ASHA Register",
    organization: "Voice-First Indic Clinical Field Assistant",
    kind: "hackathon",
    badge: "369 Tests Passing",
    impact:
      "Built a real-time 16 kHz FastAPI WebSocket voice pipeline with Gnani Prisma/Timbre, Silero ONNX barge-in VAD, and 44 MoHFW danger signs across a 10-language Next.js portal.",
  },
  {
    id: "edalpha-2025",
    date: "Jun 2025 – Oct 2025",
    title: "Frontend Associate",
    organization: "EdAlpha",
    kind: "experience",
    badge: "Internship",
    impact:
      "Designed and shipped interactive frontend animations, modern layout refinements, and intuitive navigation flows while representing EdAlpha in public-facing brand communications.",
  },
  {
    id: "take-a-bow",
    date: "2025 – 2026",
    title: "Vice President — Take A Bow Productions",
    organization: "CMR Institute of Technology (plus Sparda Organising Committee)",
    kind: "leadership",
    badge: "100–150 Participants",
    impact:
      "Led the college theatre organization, orchestrating inter-college productions with 100–150 participants and captaining teams to NITK and VTU festivals.",
  },
  {
    id: "certifications-2026",
    date: "2025 – 2026",
    title: "Verified Technical Certifications & Competitions",
    organization: "Copado · HackerRank · Infosys Springboard · SIH 2025 · Amazon ML 2026",
    kind: "certification",
    impact:
      "Earned Copado Salesforce DevOps (ID: 080991), HackerRank Problem Solving Intermediate (ID: E5C4D1946140), Infosys Java & Python DSA, and competed in SIH 2025 & Amazon ML Challenge 2026.",
  },
];
