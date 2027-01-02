export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;

export const ROLES = [
  "Full-Stack Web Developer",
  "MCA Student @ Adamas University",
  "GenAI & Real-Time Systems Builder",
] as const;

export const QUICK_DETAILS = {
  location: "West Bengal, India",
  languages: "Bengali (Native), Hindi (Fluent), English (Proficient)",
  email: "hello@surajit.work",
  phone: "(+91) 9735976457",
  phoneHref: "tel:+919735976457",
  handle: "surajit-mondal",
  github: "https://github.com/Surajit1610",
  githubHandle: "@Surajit1610",
  linkedin: "https://www.linkedin.com/in/surajit-mondal-a0542b3b1/",
  previousPortfolio: "https://portfolio-sm-seven.vercel.app",
} as const;

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  score?: string;
  current?: boolean;
}

export const EDUCATION: EducationItem[] = [
  {
    period: "Pursuing",
    degree: "MCA",
    institution: "Adamas University",
    current: true,
  },
  {
    period: "2025",
    degree: "BSc in Pure Science",
    institution: "Gobardanga Hindu College",
    score: "CGPA: 8.7",
  },
  {
    period: "2022",
    degree: "XII (WBCHSE)",
    institution: "Charghat Milan Mandir Vidyapith",
    score: "90.2%",
  },
  {
    period: "2020",
    degree: "X (WBBSE)",
    institution: "Charghat Milan Mandir Vidyapith",
    score: "80.7%",
  },
];

export type SkillCategoryKey =
  | "All"
  | "Frontend"
  | "Backend"
  | "Deployment & Tools"
  | "AI & GenAI";

export interface SkillItem {
  name: string;
  tag?: string;
}

export interface SkillGroup {
  id: Exclude<SkillCategoryKey, "All">;
  title: string;
  index: string;
  accent: "cyan" | "emerald" | "amber" | "violet";
  description: string;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategoryKey[] = [
  "All",
  "Frontend",
  "Backend",
  "Deployment & Tools",
  "AI & GenAI",
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "Frontend",
    title: "Frontend",
    index: "01",
    accent: "cyan",
    description: "Responsive interfaces, typed component systems, and predictable state.",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "Zustand" },
    ],
  },
  {
    id: "Backend",
    title: "Backend",
    index: "02",
    accent: "emerald",
    description: "REST APIs, persistence layers, authentication, and real-time sockets.",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "MongoDB" },
      { name: "Appwrite" },
      { name: "Socket.io" },
    ],
  },
  {
    id: "Deployment & Tools",
    title: "Deployment & Tools",
    index: "03",
    accent: "amber",
    description: "Version control, containerized workflows, and production hosting.",
    skills: [
      { name: "Git/GitHub" },
      { name: "Docker" },
      { name: "VPS" },
      { name: "Vercel" },
    ],
  },
  {
    id: "AI & GenAI",
    title: "AI & GenAI",
    index: "04",
    accent: "violet",
    description: "Agentic workflows, retrieval pipelines, and Python-backed AI services.",
    skills: [
      { name: "OpenAI SDK" },
      { name: "LangChain" },
      { name: "LangGraph" },
      { name: "RAG" },
      { name: "VectorDB" },
      { name: "FastAPI" },
    ],
  },
];

export const BASIC_LANGUAGES: SkillItem[] = [
  { name: "Python", tag: "Basic" },
  { name: "C++", tag: "Basic" },
];

export interface ExperienceItem {
  company: string;
  role: string;
  mode: string;
  dates: string;
  highlights: string[];
  tags: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Self-Employed · Freelance",
    role: "Freelance Full-Stack Developer",
    mode: "Remote",
    dates: "Oct 2025 – Present",
    highlights: [
      "End-to-end architecture, development, and production deployment of client web applications using Next.js, TypeScript, Node.js, and FastAPI.",
      "Designed and shipped AI Trader, a 5-container Docker Compose market scanner with BullMQ/Redis scheduling, deterministic pandas-ta screening, Gemini 2.5 Flash validation, and automated email/push alerts.",
      "Manage Linux VPS hosting, Nginx reverse proxying, containerized services, and third-party API integrations (Resend, OneSignal, OpenRouter).",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "BullMQ & Redis",
      "Docker Compose",
      "Linux VPS",
    ],
  },
  {
    company: "CoreGen",
    role: "Full Stack Web Developer Intern",
    mode: "Remote",
    dates: "20 Jun 2026 – 20 Sept 2026",
    highlights: [
      "Worked on full-stack web development across frontend UI and backend APIs.",
      "Learned and implemented real-time communication using WebSockets (Socket.io).",
    ],
    tags: ["Frontend UI", "Backend APIs", "WebSockets", "Socket.io"],
  },
];

export interface FlagshipProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  liveUrl: string;
  githubUrl?: string;
  image?: string;
  accent: "cyan" | "violet";
  features: string[];
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "techstore",
    index: "01",
    title: "TechStore",
    subtitle: "E-Commerce Platform",
    description:
      "Full-stack e-commerce application with cart, wishlist, order history, address management, real-time notifications, admin dashboard, Shiprocket logistics APIs, and Cashfree payment gateway.",
    stack: [
      "Next.js 14",
      "TypeScript",
      "Zustand",
      "Appwrite",
      "Shiprocket",
      "Cashfree",
    ],
    liveUrl: "https://techstore.appwrite.network",
    githubUrl: "https://github.com/Surajit1610/TechStore",
    image: "/images/projects/techstore.jpg",
    accent: "cyan",
    features: [
      "Cart, Wishlist & Order History",
      "Cashfree Payment Gateway",
      "Shiprocket Logistics APIs",
      "Admin Dashboard & Notifications",
    ],
  },
  {
    id: "chatapp",
    index: "02",
    title: "ChatApp",
    subtitle: "Realtime Chat Application",
    description:
      "Real-time 1-to-1 and group chat application built with Socket.io and Better Auth authentication.",
    stack: [
      "Socket.io",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Better Auth",
    ],
    liveUrl: "https://chat-app-live-1-hbei.onrender.com",
    image: "/images/projects/chatapp.png",
    accent: "violet",
    features: [
      "1-to-1 Messaging",
      "Group Chat Rooms",
      "Socket.io WebSockets",
      "Better Auth Sessions",
    ],
  },
  {
    id: "aaven",
    index: "03",
    title: "AAVEN Living",
    subtitle: "Interior Design & Living Studio",
    description:
      "Modern, responsive interior design and architectural living showcase crafted with clean spatial layouts, refined dark-toned editorial typography, and smooth interactive transitions.",
    stack: ["Web Application", "Responsive UI", "Vercel"],
    liveUrl: "https://interior-designer02.vercel.app",
    image: "/images/projects/aaven-living.jpg",
    accent: "cyan",
    features: [
      "Editorial Layout Composition",
      "Responsive Across Devices",
      "Modern Visual Hierarchy",
      "Deployed on Vercel",
    ],
  },
];

export interface FreelanceServiceTier {
  id: string;
  label: string;
  directory: string;
  summary: string;
  tech: string[];
  accent: "cyan" | "emerald" | "violet";
}

export interface FreelancePipelineStep {
  step: string;
  title: string;
  detail: string;
  badge: string;
}

export interface FreelanceProject {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  githubUrl: string;
  displayHost: string;
  image: string;
  deploymentNote: string;
  pipeline: FreelancePipelineStep[];
  services: FreelanceServiceTier[];
  stack: string[];
  integrations: string[];
}

export const FREELANCE_PROJECTS: FreelanceProject[] = [
  {
    id: "ai-trader",
    title: "AI Trader",
    subtitle: "Multi-Container AI Trading Scanner",
    tagline: "AI-Powered Market Scanner for Active Traders",
    description:
      "Production multi-container market scanner engineered for a freelance client to automate technical screening and validate high-probability trade setups. Instead of sending raw chart lists straight to an LLM, it enforces a strict 2-stage verification funnel combining deterministic math indicators with low-temperature Gemini 2.5 Flash confluence analysis.",
    githubUrl: "https://github.com/Surajit1610/AI-Trading-Scanner",
    displayHost: "github.com/Surajit1610/AI-Trading-Scanner",
    image: "/images/projects/ai-trader.png",
    deploymentNote:
      "5-container Docker Compose stack on a Linux VPS behind Nginx over an isolated internal bridge network (scanner-network), with Redis and MongoDB bound strictly to localhost.",
    pipeline: [
      {
        step: "01",
        title: "Scheduled Trigger",
        detail:
          "BullMQ repeatable cron jobs on Redis 7 fetch OHLCV watchlist candles via yahoo-finance2.",
        badge: "Node.js · BullMQ",
      },
      {
        step: "02",
        title: "Stage 1 — Math Filter",
        detail:
          "FastAPI + pandas-ta evaluates EMA 200 tolerance, EMA 20/50 cross, S/R levels, RSI, MACD, VWAP & volume spikes. Failed tickers exit early.",
        badge: "FastAPI · pandas-ta",
      },
      {
        step: "03",
        title: "Stage 2 — AI Confluence",
        detail:
          "Passed candidates go to Gemini 2.5 Flash via OpenRouter (temp 0.1) returning strict JSON verdict: BUY, WATCH, or IGNORE with score & rationale.",
        badge: "Gemini 2.5 Flash",
      },
      {
        step: "04",
        title: "Alert Delivery",
        detail:
          "Signals persist in MongoDB 7; setups scoring ≥ 80 dispatch HTML email alerts (Resend) and push notifications (OneSignal) with one-click broker links.",
        badge: "Resend · OneSignal",
      },
    ],
    services: [
      {
        id: "frontend",
        label: "Frontend",
        directory: "/frontend",
        summary:
          "Strategy builder UI to toggle indicators, configure cron schedules, inspect alert history, and authenticate sessions with standalone Docker builds.",
        tech: ["Next.js 14", "TypeScript", "Tailwind CSS", "Better Auth", "OneSignal"],
        accent: "cyan",
      },
      {
        id: "backend",
        label: "Orchestrator & Scheduler",
        directory: "/backend-core",
        summary:
          "Manages repeatable BullMQ jobs, concurrency-controlled workers, Yahoo Finance OHLCV ingestion, auth middleware, MongoDB schemas, and alert delivery.",
        tech: ["Node.js", "Express 5", "BullMQ", "Redis 7", "MongoDB 7", "Resend"],
        accent: "emerald",
      },
      {
        id: "ai-service",
        label: "Math & AI Engine",
        directory: "/ai-service",
        summary:
          "Isolated Python microservice executing deterministic TA indicator math via pandas-ta before invoking Gemini 2.5 Flash for structured JSON trade validation.",
        tech: ["Python 3.11", "FastAPI", "Pydantic", "pandas-ta", "OpenRouter"],
        accent: "violet",
      },
    ],
    stack: [
      "Next.js 14",
      "Express 5",
      "TypeScript",
      "FastAPI",
      "Python 3.11",
      "BullMQ",
      "Redis 7",
      "MongoDB 7",
      "pandas-ta",
      "Gemini 2.5 Flash",
      "OpenRouter",
      "Better Auth",
      "Docker Compose",
      "Nginx",
      "Linux VPS",
    ],
    integrations: [
      "Zerodha",
      "Upstox",
      "Sahi",
      "Angel One",
      "TradingView",
      "yahoo-finance2",
    ],
  },
];
