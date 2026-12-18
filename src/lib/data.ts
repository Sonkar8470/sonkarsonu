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

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  problem: string;
  role: string;
  result: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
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
  availability: "Available for Full-Stack Roles",
  h1: "Full Stack Developer building HealthTech, Fintech & HRMS products.",
  subheadline:
    "Junior Full Stack Developer at CTL Lab (Airoli) with 1+ year of production experience building TWA/PWA apps, OPS portals, Fintech, and HRMS platforms with React, Next.js, TypeScript, Node.js, and NestJS.",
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
  educationHighlight: "B.Sc. IT, Wilson College (9.58 CGPA) · MCA, Kurukshetra University (Jan 2027)",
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
  { label: "Current Role", value: "CTL Lab · Airoli" },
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
    result: "[Placeholder: e.g., Serving X+ active patients with Y% booking completion]",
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
    title: "Nurturist OPS Portal",
    subtitle: "Operations & Dispatch Hub",
    category: "Operations SaaS",
    image: asset("/assets/project-ops-portal-dashboard.webp"),
    imageWidth: 1280,
    imageHeight: 800,
    iconName: "ops",
    problem:
      "Internal ops teams lacked a centralized console to dispatch phlebotomists, track sample lifecycles, and coordinate wellness slots.",
    role: "Designed and shipped the RBAC-protected Next.js operations portal and NestJS sync pipelines across dual PostgreSQL databases.",
    highlights: [
      "End-to-end sample collection dispatch & status lifecycle management",
      "Dual PostgreSQL DB synchronization & Redis-backed queue processing",
      "Dietician & Yoga Zoom session scheduling administration",
    ],
    result: "[Placeholder: e.g., Reduced manual dispatch coordination time by X%]",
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
    result: "[Placeholder: e.g., Streamlined 7 store workflows into a single 60fps interface]",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Recharts",
      "Zod",
    ],
    liveUrl: "https://sonkar8470.github.io/freshmart-pos/",
    repoUrl: "https://github.com/Sonkar8470",
  },
  {
    id: "ccs-hub",
    title: "CCS Agent & Member Hub",
    subtitle: "Cooperative Fintech Collection Platform",
    category: "Fintech Systems",
    image: asset("/assets/project-fintech.webp"),
    imageWidth: 1344,
    imageHeight: 756,
    problem:
      "Cooperative credit societies needed a tamper-evident digital workflow for field agent collections and member KYC verification.",
    role: "Full-stack developer implementing React onboarding flows, NestJS REST APIs, Neo4j graph ledgers, and granular RBAC.",
    highlights: [
      "Field agent collection dashboards & daily transaction reconciliation",
      "Multi-step member onboarding with PAN & Aadhaar KYC verification",
      "Granular role-based access control (RBAC) & audit-ready ledgers",
    ],
    result: "[Placeholder: e.g., Automated daily reconciliation for X+ member accounts]",
    stack: ["React", "TypeScript", "NestJS", "Neo4j", "RBAC", "JWT"],
    repoUrl: "https://github.com/Sonkar8470",
  },
  {
    id: "hrms-platform",
    title: "HRMS Platform",
    subtitle: "Enterprise HR Management System",
    category: "Enterprise SaaS",
    image: asset("/assets/project-fintech.webp"),
    imageWidth: 1344,
    imageHeight: 756,
    problem:
      "Growing teams needed automated leave accruals, attendance tracking, and real-time approval notifications without spreadsheet overhead.",
    role: "Full-stack engineer building NestJS cron jobs, WebSocket notification gateways, Neo4j relationship models, and React dashboards.",
    highlights: [
      "Automated monthly leave accrual cron jobs & policy rules",
      "Attendance logs, payroll preparation & WFH approval workflows",
      "Real-time WebSocket notifications for managers and employees",
    ],
    result: "[Placeholder: e.g., Cut monthly HR leave & payroll prep time by X%]",
    stack: ["NestJS", "React", "TypeScript", "Neo4j", "WebSockets"],
    repoUrl: "https://github.com/Sonkar8470",
  },
  {
    id: "bhaktigurukul",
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
    result: "[Placeholder: e.g., Achieved X+ Lighthouse score with instant route prefetching]",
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
    repoUrl: "https://github.com/Sonkar8470",
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: "Junior Full Stack Developer",
    company: "CTL Lab",
    location: "Airoli, Navi Mumbai",
    duration: "Jun 2026 – Present",
    type: "Full-Time · Full-Stack & PWA",
    impact: "[Placeholder: e.g., Launched Nurturist PWA/TWA & OPS portal serving X+ bookings with Y% uptime]",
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
    role: "Software Developer Intern (Full Stack)",
    company: "Trishvi Fintech Solutions Pvt. Ltd.",
    location: "Thane",
    duration: "Jul 2025 – Apr 2026",
    type: "Full-Stack Engineering",
    impact: "[Placeholder: e.g., Shipped 2 production platforms (HRMS & CCS Hub) reducing manual ops by X%]",
    stack: ["React", "TypeScript", "NestJS", "Neo4j", "RBAC", "WebSockets"],
    bullets: [
      "Architected and shipped production HRMS and cooperative fintech modules covering onboarding, attendance, payroll, and daily collection workflows.",
      "Implemented role-based access control (RBAC), JWT authentication, PAN/Aadhaar KYC verification flows, and scheduled background jobs.",
      "Built real-time notification pipelines and high-density operational dashboards with React, TypeScript, and NestJS.",
    ],
  },
  {
    role: "Data Science Intern",
    company: "Postulate Info Tech Pvt. Ltd.",
    location: "Remote",
    duration: "Feb 2025 – Mar 2025",
    type: "Analytics & BI",
    impact: "[Placeholder: e.g., Delivered X interactive KPI dashboards across 3 enterprise simulations]",
    stack: ["Python", "SQL", "Data Visualization", "Analytics"],
    bullets: [
      "Built Python data analytics and visualization dashboards to surface operational KPIs from structured datasets.",
      "Completed virtual industry simulations for Accenture, Tata, and Deloitte focused on data storytelling and business insights.",
    ],
  },
];

export const educationList: EducationItem[] = [
  {
    degree: "Master of Computer Applications (Online MCA)",
    institution: "Kurukshetra University",
    location: "Online",
    meta: "Starting Jan 2027",
  },
  {
    degree: "B.Sc. in Information Technology",
    institution: "Wilson College, Chowpatty, Mumbai",
    location: "Mumbai",
    meta: "2025 · 9.58 CGPA",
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
  {
    title: "Legacy Responsive Web Design V8",
    issuer: "freeCodeCamp",
    year: "2025",
    credentialUrl: "https://www.freecodecamp.org/certification/YOUR_USERNAME/responsive-web-design",
  },
  {
    title: "Legacy JavaScript Algorithms and Data Structures V8",
    issuer: "freeCodeCamp",
    year: "2025",
    credentialUrl: "https://www.freecodecamp.org/certification/YOUR_USERNAME/javascript-algorithms-and-data-structures-v8",
  },
];
