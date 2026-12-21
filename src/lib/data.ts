const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SkillItem {
  name: string;
  core?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: "code" | "layout" | "server" | "sparkles" | "database";
  accent: "cyan" | "indigo";
  items: SkillItem[];
}

export interface ProjectGalleryItem {
  src: string;
  label: string;
  width: number;
  height: number;
}

export type ProjectGroup = "fullstack" | "frontend" | "automation";

export interface ProjectItem {
  id: string;
  group: ProjectGroup;
  title: string;
  subtitle: string;
  problem: string;
  role: string;
  result: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  /** Optional demo video (muted, burned-in subtitles). `image` is used as its poster. */
  video?: string;
  gallery?: ProjectGalleryItem[];
  iconName?: "book" | "activity" | "ops";
  stack: string[];
  highlights: string[];
  category: string;
  featured?: boolean;
  isLive?: boolean;
  repoUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  duration: string;
  type: string;
  impact: string;
  stack: string[];
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  meta: string;
  compact?: boolean;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  credentialUrl: string;
}

export const SITE_URL = "https://sonkar8470.github.io/sonkarsonu/";

export const personalInfo = {
  name: "Sonu Sonkar",
  brand: "sonu.dev",
  initials: "SS",
  availability: "Open to freelance & full-time work",
  h1: "Full Stack Developer building HealthTech, Fintech & HRMS products.",
  subheadline:
    "I take products from database schema to deployed app with React, Next.js, NestJS and PostgreSQL. Right now that means healthcare software at Clinitech Laboratory.",
  location: "Ulhasnagar, Maharashtra, India",
  shortLocation: "Ulhasnagar, Maharashtra",
  // Split parts to deter basic static email/phone scrapers
  emailUser: "sonusonkar8407",
  emailDomain: "gmail.com",
  phoneCountry: "+91",
  phoneDigits: "8855092596",
  phoneDisplay: "+91-88550-92596",
  whatsappNumber: "918855092596",
  github: "https://github.com/Sonkar8470",
  linkedin: "https://linkedin.com/in/sonkarsonu",
  linkedinDisplay: "linkedin.com/in/sonkarsonu",
  educationHighlight: "B.Sc. IT, Wilson College (9.58 CGPA) · MCA, Kurukshetra University (2026–2028)",
  profileImage: asset("/assets/profile.webp"),
  heroBg: asset("/assets/hero-bg.webp"),
  resumeUrl: asset("/assets/Sonu-Sonkar-Resume.pdf"),
  // Replace with your Web3Forms access key (https://web3forms.com/) or Formspree endpoint
  formEndpoint: "https://api.web3forms.com/submit",
  web3formsAccessKey: "b6ff3ec6-73fd-478f-a66b-9e162554d5de",
} as const;

export const getEmailAddress = () =>
  `${personalInfo.emailUser}@${personalInfo.emailDomain}`;

export const getTelHref = () =>
  `tel:${personalInfo.phoneCountry}${personalInfo.phoneDigits}`;

export const getWhatsAppHref = () =>
  `https://wa.me/${personalInfo.whatsappNumber}?text=${encodeURIComponent(
    "Hi Sonu, I came across your portfolio and would like to connect."
  )}`;

export const navLinks: NavLinkItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  "1+ yr production",
  "3 live systems",
  "9.58 CGPA",
] as const;

export interface BioStatItem {
  label: string;
  value: string;
  numericTarget?: number;
  decimals?: number;
  suffix?: string;
}

export const bioHighlights: BioStatItem[] = [
  { label: "Experience", value: "1+ Yr Production", numericTarget: 1, suffix: "+ Yr Production" },
  { label: "Live Systems", value: "3 Shipped", numericTarget: 3, suffix: " Shipped" },
  { label: "Academic", value: "9.58 CGPA", numericTarget: 9.58, decimals: 2, suffix: " CGPA" },
  { label: "Current Role", value: "Clinitech Laboratory · Thane" },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    subtitle: "Type-safe & scripting foundations",
    iconName: "code",
    accent: "cyan",
    items: [
      { name: "TypeScript", core: true },
      { name: "JavaScript" },
      { name: "Python" },
      { name: "SQL" },
      { name: "HTML5" },
      { name: "CSS3" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "High-craft interfaces & state",
    iconName: "layout",
    accent: "indigo",
    items: [
      { name: "React", core: true },
      { name: "Next.js", core: true },
      { name: "Tailwind CSS" },
      { name: "Framer Motion" },
      { name: "shadcn/ui" },
      { name: "React Hook Form" },
      { name: "Zod" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    subtitle: "Scalable APIs, auth & automation",
    iconName: "server",
    accent: "cyan",
    items: [
      { name: "NestJS", core: true },
      { name: "Node.js" },
      { name: "REST APIs" },
      { name: "WebSockets" },
      { name: "JWT & RBAC" },
      { name: "Scheduled Jobs" },
    ],
  },
  {
    id: "databases-tools",
    title: "Databases & Tools",
    subtitle: "Graph, relational & DevOps tooling",
    iconName: "database",
    accent: "indigo",
    items: [
      { name: "PostgreSQL", core: true },
      { name: "Neo4j", core: true },
      { name: "Prisma ORM" },
      { name: "MongoDB" },
      { name: "Redis" },
      { name: "Docker" },
      { name: "Git & GitHub Actions" },
      { name: "Cloudflare" },
      { name: "Hostinger" },
      { name: "Postman" },
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "ctl-patient-twa",
    group: "fullstack",
    title: "Nurturist",
    subtitle: "TWA & PWA Diagnostics & Wellness App",
    category: "HealthTech · TWA / PWA",
    featured: true,
    isLive: true,
    image: asset("/assets/project-nurturist.webp"),
    imageWidth: 1440,
    imageHeight: 700,
    iconName: "activity",
    problem:
      "Patients needed a unified mobile-first flow to schedule doorstep blood sample collection and attend live Dietician & Yoga consultations.",
    role: "Full-stack developer building the Next.js PWA, Android TWA wrapper, NestJS backend services, and Cloudflare/Hostinger delivery.",
    highlights: [
      "Doorstep blood sample booking & Zoom Dietician/Yoga session integration",
      "Dual PostgreSQL database architecture with Redis caching & Cloudflare edge",
      "Packaged as an Android TWA for Google Play Store alongside responsive web",
    ],
    result: "",
    stack: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Redis",
      "PWA / TWA",
      "Cloudflare",
      "Zoom API",
    ],
    liveUrl: "https://nurturist.ctllab.in/",
    repoUrl: "https://github.com/Sonkar8470",
  },
  {
    id: "ctl-ops-portal",
    group: "fullstack",
    title: "Nurturist OPS Portal",
    subtitle: "Operations & Dispatch Hub",
    category: "Operations SaaS",
    iconName: "ops",
    problem:
      "Internal ops teams lacked a centralized console to dispatch phlebotomists, track sample lifecycles, and coordinate wellness slots.",
    role: "Designed and shipped the RBAC-protected Next.js operations portal and NestJS sync pipelines across dual PostgreSQL databases.",
    highlights: [
      "End-to-end sample collection dispatch & status lifecycle management",
      "Dual PostgreSQL DB synchronization & Redis-backed queue processing",
      "Dietician & Yoga Zoom session scheduling administration",
    ],
    result: "",
    stack: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Redis",
      "RBAC",
      "Cloudflare",
    ],
    repoUrl: "https://github.com/Sonkar8470",
  },
  {
    id: "freshmart-pos",
    group: "frontend",
    title: "FreshMart POS",
    subtitle: "Retail POS & Store Management Suite",
    category: "Retail & Commerce",
    isLive: true,
    image: asset("/assets/project-pos-landing.webp"),
    imageWidth: 1440,
    imageHeight: 685,
    gallery: [
      { src: asset("/assets/project-pos-landing.webp"), label: "Landing", width: 1440, height: 685 },
      { src: asset("/assets/project-pos.webp"), label: "Dashboard", width: 1440, height: 685 },
      { src: asset("/assets/project-pos-billing.webp"), label: "POS Billing", width: 1440, height: 685 },
      { src: asset("/assets/project-pos-inventory.webp"), label: "Inventory", width: 1440, height: 685 },
      { src: asset("/assets/project-pos-reports.webp"), label: "Reports", width: 1440, height: 685 },
      { src: asset("/assets/project-pos-analytics.webp"), label: "Analytics", width: 1440, height: 685 },
      { src: asset("/assets/project-pos-features.webp"), label: "Features", width: 1440, height: 685 },
    ],
    problem:
      "Fresh-produce stores struggle to reconcile fast counter checkouts with perishable spoilage, supplier ledgers, and daily cash totals.",
    role: "Sole front-end & product architect building the multi-module React 18 + TypeScript POS interface and analytics dashboards.",
    highlights: [
      "Interactive POS checkout supporting Cash, UPI & Card with receipt previews",
      "Perishable spoilage logging, supplier purchase ledgers & cash reconciliation",
      "Recharts revenue, expense & profit margin analytics dashboards",
    ],
    result: "",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Recharts",
      "Zod",
    ],
    liveUrl: "https://sonkar8470.github.io/freshmart-pos/",
    repoUrl: "https://github.com/Sonkar8470/freshmart-pos",
  },
  {
    id: "ccs-hub",
    group: "fullstack",
    title: "CCS Agent & Member Hub",
    subtitle: "Cooperative Fintech Collection Platform",
    category: "Fintech Systems",
    problem:
      "Cooperative credit societies needed a tamper-evident digital workflow for field agent collections and member KYC verification.",
    role: "Built the Member Hub at Trishvi Fintech: dynamic dashboards and transaction modules tuned for large datasets, React onboarding flows, NestJS APIs and Neo4j ledgers.",
    highlights: [
      "Field agent collection dashboards & daily transaction reconciliation",
      "Multi-step member onboarding with PAN & Aadhaar KYC verification",
      "Granular role-based access control (RBAC) & audit-ready ledgers",
    ],
    result: "",
    stack: ["React", "TypeScript", "NestJS", "Neo4j", "RBAC", "JWT"],
    repoUrl: "https://github.com/Sonkar8470",
  },
  {
    id: "hrms-platform",
    group: "fullstack",
    title: "HRMS Platform",
    subtitle: "Enterprise HR Management System",
    category: "Enterprise SaaS",
    problem:
      "Growing teams were running onboarding, attendance, leave/WFH and payroll on spreadsheets, with approvals lost in chat threads.",
    role: "Built core HRMS features at Trishvi Fintech: onboarding, attendance, payroll processing and role-based approvals, plus leave-accrual cron jobs and WebSocket notifications.",
    highlights: [
      "Automated monthly leave accrual cron jobs & policy rules",
      "Attendance logs, payroll preparation & WFH approval workflows",
      "Real-time WebSocket notifications for managers and employees",
    ],
    result: "",
    stack: ["NestJS", "React", "TypeScript", "Neo4j", "WebSockets"],
    repoUrl: "https://github.com/Sonkar8470",
  },
  {
    id: "bhaktigurukul",
    group: "frontend",
    title: "BhaktiGurukul",
    subtitle: "Spiritual Learning Platform & Admin CMS",
    category: "EdTech & CMS",
    isLive: true,
    image: asset("/assets/project-bhaktigurukul-landing.webp"),
    imageWidth: 1440,
    imageHeight: 685,
    gallery: [
      { src: asset("/assets/project-bhaktigurukul-landing.webp"), label: "Landing", width: 1440, height: 685 },
      { src: asset("/assets/project-bhaktigurukul-welcome.webp"), label: "Teachings", width: 1440, height: 623 },
      { src: asset("/assets/project-bhaktigurukul-courses.webp"), label: "Courses", width: 1440, height: 648 },
      { src: asset("/assets/project-bhaktigurukul-events.webp"), label: "Events", width: 1440, height: 644 },
      { src: asset("/assets/project-bhaktigurukul-admin-login.webp"), label: "Admin Login", width: 1440, height: 564 },
      { src: asset("/assets/project-bhaktigurukul-admin-dashboard.webp"), label: "Admin Dashboard", width: 1440, height: 685 },
      { src: asset("/assets/project-bhaktigurukul-admin-blogs.webp"), label: "Blog CMS", width: 1440, height: 686 },
      { src: asset("/assets/project-bhaktigurukul-admin-courses.webp"), label: "Course CMS", width: 1440, height: 678 },
    ],
    problem:
      "Educators needed a fast public learning portal paired with a secure, multi-stage authenticated CMS for courses, events, and blogs.",
    role: "Lead frontend developer architecting the public portal, Super Admin CMS, TanStack Query caching, and silent 401 token refresh.",
    highlights: [
      "Multi-stage Super Admin auth (Mobile + PIN, Email OTP & 401 refresh)",
      "Custom rich-text blog editor, media library & course/event CMS",
      "Route-level code splitting & hover/focus prefetching",
    ],
    result: "",
    stack: [
      "React",
      "TypeScript",
      "TanStack Query",
      "Axios",
      "Tailwind CSS",
      "shadcn/ui",
      "Zod",
    ],
    liveUrl: "https://sonkar8470.github.io/BhaktiGurukul/",
    repoUrl: "https://github.com/Sonkar8470/BhaktiGurukul",
  },
  {
    id: "linkedin-autopilot",
    group: "automation",
    title: "LinkedIn Post Autopilot",
    subtitle: "Researches, writes, illustrates and publishes daily posts from a Google Sheet",
    category: "Automation · AI",
    isLive: true,
    video: asset("/assets/project-linkedin-autopilot.mp4"),
    image: asset("/assets/project-linkedin-autopilot-poster.webp"),
    imageWidth: 1440,
    imageHeight: 684,
    problem:
      "Posting good technical content on LinkedIn every day takes time for research, writing and design. This automates the whole process, and every claim is still fact-checked before it goes out.",
    role: "Designed the workflow and built a Google Apps Script publisher that posts approved rows from a Sheet through LinkedIn's API, paired with a nightly AI agent that researches topics, writes drafts and creates images.",
    highlights: [
      "Nightly AI agent researches a topic on the web and approves the draft only if every fact holds, with sources saved in the Sheet",
      "Topics rotate across 6 categories and 3 post styles: bold opinion, code before/after, and quiz",
      "Branded images are generated in code, saved to Google Drive and uploaded with the post; if an image fails, the post goes out as text only",
    ],
    result: "",
    stack: [
      "Google Apps Script",
      "Google Sheets",
      "Google Drive",
      "LinkedIn API",
      "OAuth 2.0",
      "Claude",
      "Python",
    ],
  },
  {
    id: "hcp-crm",
    group: "automation",
    title: "HCP CRM",
    subtitle: "AI-Assisted Interaction Logging for Field Reps",
    category: "AI & CRM",
    image: asset("/assets/project-hcp-crm.webp"),
    imageWidth: 1440,
    imageHeight: 810,
    problem:
      "Life-science field reps write up doctor meetings by hand, which is slow and leaves CRM records inconsistent.",
    role: "Built the full stack: a React and Redux interface, a FastAPI backend, and a LangGraph agent that turns a chat message into a structured CRM record.",
    highlights: [
      "Chat assistant that fills in the interaction form from plain-language notes",
      "LangGraph agent with tools to log, edit and summarize interactions, look up doctors and suggest follow-ups",
      "Groq-hosted models with an automatic fallback, and records saved to PostgreSQL through async SQLAlchemy",
    ],
    result: "",
    stack: ["Python", "FastAPI", "LangGraph", "Groq", "PostgreSQL", "SQLAlchemy", "React", "Redux Toolkit"],
    repoUrl: "https://github.com/Sonkar8470/hcp-crm",
  },
];

export interface PracticeProjectItem {
  title: string;
  description: string;
  stack: string;
  repoUrl: string;
  liveUrl?: string;
}

/** Small learning builds, listed separately from the main project work. */
export const practiceProjects: PracticeProjectItem[] = [
  {
    title: "Brainwave",
    description: "Animated landing page for an AI product.",
    stack: "React · Tailwind CSS",
    repoUrl: "https://github.com/Sonkar8470/Brainwave",
    liveUrl: "https://sonkar8470.github.io/Brainwave/",
  },
  {
    title: "Node Farm",
    description: "Product catalogue with HTML templates and a JSON API, on Node's built-in HTTP server.",
    stack: "Node.js",
    repoUrl: "https://github.com/Sonkar8470/NODE_FARM",
  },
  {
    title: "Pig Game",
    description: "Two-player dice game with turns and running scores.",
    stack: "JavaScript",
    repoUrl: "https://github.com/Sonkar8470/Roll-the-Dice",
    liveUrl: "https://sonkar8470.github.io/Roll-the-Dice/",
  },
  {
    title: "Guess My Number",
    description: "Number guessing game in the browser.",
    stack: "JavaScript",
    repoUrl: "https://github.com/Sonkar8470/Guess-My-Number",
    liveUrl: "https://sonkar8470.github.io/Guess-My-Number/",
  },
  {
    title: "Modal Window",
    description: "Modal dialog component built with plain DOM scripting.",
    stack: "JavaScript",
    repoUrl: "https://github.com/Sonkar8470/Show-Model",
    liveUrl: "https://sonkar8470.github.io/Show-Model/",
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: "Junior Full Stack Developer",
    company: "Clinitech Laboratory Ltd.",
    location: "Thane",
    duration: "Jun 2026 – Present",
    type: "Full-Time · Full-Stack & PWA",
    impact: "",
    stack: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Redis",
      "PWA / TWA",
      "Cloudflare",
      "Hostinger",
      "Zoom API",
    ],
    bullets: [
      "Building and maintaining Nurturist — a production Next.js + NestJS Web App, PWA, and Android TWA (slated for Google Play Store listing) for doorstep blood sample collection (since 8 June 2026).",
      "Built the Nurturist OPS Portal backed by dual PostgreSQL databases and Redis to manage sample collection bookings, dispatch coordination, and operational workflows.",
      "Integrated Zoom-powered Dietician and Yoga sessions, and configured Cloudflare and Hostinger for production delivery.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Trishvi Fintech Solutions Pvt. Ltd.",
    location: "Thane",
    duration: "Jul 2025 – Apr 2026",
    type: "Full-Stack Engineering",
    impact: "",
    stack: ["React", "TypeScript", "NestJS", "Neo4j", "RBAC", "WebSockets"],
    bullets: [
      "Architected and shipped production HRMS and cooperative fintech modules covering onboarding, attendance, payroll, and daily collection workflows.",
      "Implemented role-based access control (RBAC), JWT authentication, PAN/Aadhaar KYC verification flows, and scheduled background jobs.",
      "Built real-time notification pipelines and high-density operational dashboards with React, TypeScript, and NestJS.",
      "Improved frontend stability with service-layer data normalization, keeping data consistent across components.",
    ],
  },
  {
    role: "Data Science Intern",
    company: "Postulate Info Tech Pvt. Ltd.",
    location: "Remote",
    duration: "Feb 2025 – Mar 2025",
    type: "Analytics & BI",
    impact: "",
    stack: ["Python", "SQL", "Data Visualization", "Analytics"],
    bullets: [
      "Built Python data analytics and visualization dashboards to surface operational KPIs from structured datasets.",
      "Completed virtual industry simulations for Accenture, Tata, and Deloitte focused on data storytelling and business insights.",
    ],
  },
];

export const educationList: EducationItem[] = [
  {
    degree: "MCA, Computer Applications",
    institution: "Kurukshetra University",
    location: "Online",
    meta: "2026 – 2028 · in progress",
  },
  {
    degree: "B.Sc. Information Technology",
    institution: "Wilson College",
    location: "Mumbai",
    meta: "2022 – 2025 · 9.58 CGPA",
  },
  {
    degree: "12th – Commerce",
    institution: "Seva Sadan R K Talreja College, Ulhasnagar",
    location: "Ulhasnagar",
    meta: "Higher Secondary",
    compact: true,
  },
];

export const certifications: CertificationItem[] = [
  { title: "Vibe Coding: AI-Assisted Application Development (Gold)", issuer: "Certification", year: "", credentialUrl: "" },
  { title: "Responsive Web Design", issuer: "freeCodeCamp", year: "2025", credentialUrl: "" },
  { title: "JavaScript Algorithms and Data Structures", issuer: "freeCodeCamp", year: "2025", credentialUrl: "" },
  { title: "Data Visualisation: Empowering Business with Effective Insights", issuer: "Tata Group · Job simulation", year: "2025", credentialUrl: "" },
  { title: "Data Analytics & Visualization", issuer: "Accenture · Job simulation", year: "2025", credentialUrl: "" },
  { title: "Data Analytics", issuer: "Deloitte · Job simulation", year: "2025", credentialUrl: "" },
];

export interface ServiceItem {
  title: string;
  description: string;
  points: string[];
}

export const services: ServiceItem[] = [
  {
    title: "Web apps & SaaS",
    description: "Customer-facing products with auth, payments and bookings, plus an installable PWA or Android app from the same codebase.",
    points: ["Next.js / React", "NestJS APIs", "PWA & TWA"],
  },
  {
    title: "Internal tools",
    description: "Admin panels, ops consoles, POS and HR systems with role-based access, so your team stops running on spreadsheets.",
    points: ["Dashboards", "RBAC", "Approval flows"],
  },
  {
    title: "Automations",
    description: "Scheduled jobs, Google Apps Script, OAuth integrations and AI-assisted workflows that take repetitive work off your plate.",
    points: ["Cron jobs", "Apps Script", "Integrations"],
  },
  {
    title: "Data & reporting",
    description: "Cleaning, validating and reporting on your data with SQL, Python, Excel (pivots, VBA) and Power BI dashboards.",
    points: ["SQL & pandas", "Excel / VBA", "Power BI"],
  },
];

export const marqueeStack = [
  "TypeScript", "React", "Next.js", "NestJS", "Node.js", "PostgreSQL", "Prisma",
  "Redis", "MongoDB", "Neo4j", "Docker", "Cloudflare", "Power BI", "Apps Script",
];
