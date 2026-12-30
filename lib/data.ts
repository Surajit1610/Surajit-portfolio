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
  email: "surajitmondal2130@gmail.com",
  phone: "(+91) 9735976457",
  phoneHref: "tel:+919735976457",
  handle: "surajit-mondal",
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
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "CoreGen",
    role: "Full Stack Web Developer Intern",
    mode: "Remote",
    dates: "20 Jun 2026 – 20 Sept 2026",
    highlights: [
      "Worked on full-stack web development across frontend UI and backend APIs.",
      "Learned and implemented real-time communication using WebSockets (Socket.io).",
    ],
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
    accent: "violet",
    features: [
      "1-to-1 Messaging",
      "Group Chat Rooms",
      "Socket.io WebSockets",
      "Better Auth Sessions",
    ],
  },
];

export interface DemoWebsite {
  id: string;
  title: string;
  url: string;
  displayHost: string;
  variant: "ivora" | "ironform" | "motionyard" | "medicure" | "forma" | "aaven";
  palette: {
    accent: string;
    bgFrom: string;
    bgTo: string;
  };
}

export const DEMO_WEBSITES: DemoWebsite[] = [
  {
    id: "ivora",
    title: "IVORA",
    url: "https://denis01-omega.vercel.app",
    displayHost: "denis01-omega.vercel.app",
    variant: "ivora",
    palette: { accent: "#38BDF8", bgFrom: "#0D1622", bgTo: "#090A0F" },
  },
  {
    id: "ironform",
    title: "IRONFORM",
    url: "https://gym01-psi.vercel.app",
    displayHost: "gym01-psi.vercel.app",
    variant: "ironform",
    palette: { accent: "#F59E0B", bgFrom: "#1A1309", bgTo: "#090A0F" },
  },
  {
    id: "motionyard",
    title: "MOTIONYARD",
    url: "https://gym02.vercel.app",
    displayHost: "gym02.vercel.app",
    variant: "motionyard",
    palette: { accent: "#A3E635", bgFrom: "#10170A", bgTo: "#090A0F" },
  },
  {
    id: "medicure",
    title: "Medicure",
    url: "https://doctor01-ten.vercel.app",
    displayHost: "doctor01-ten.vercel.app",
    variant: "medicure",
    palette: { accent: "#2DD4BF", bgFrom: "#0A191A", bgTo: "#090A0F" },
  },
  {
    id: "forma",
    title: "FORMA",
    url: "https://interiordesigner01.vercel.app",
    displayHost: "interiordesigner01.vercel.app",
    variant: "forma",
    palette: { accent: "#E2C2A2", bgFrom: "#19130F", bgTo: "#090A0F" },
  },
  {
    id: "aaven",
    title: "AAVEN Living",
    url: "https://interior-designer02.vercel.app",
    displayHost: "interior-designer02.vercel.app",
    variant: "aaven",
    palette: { accent: "#818CF8", bgFrom: "#121324", bgTo: "#090A0F" },
  },
];
