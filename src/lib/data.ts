const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: "code" | "layout" | "server" | "sparkles" | "database";
  accent: "cyan" | "indigo";
  items: string[];
}

export interface ProjectGalleryItem {
  src: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  gallery?: ProjectGalleryItem[];
  iconName?: "book" | "activity" | "ops";
  stack: string[];
  highlights: string[];
  category: string;
  featured?: boolean;
  repoUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  duration: string;
  type: string;
  stack: string[];
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  meta: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export const personalInfo = {
  name: "Sonu Sonkar",
  brand: "sonu.dev",
  initials: "SS",
  availability: "Available for Full-Stack Roles",
  headlineRole: "Full Stack Developer",
  headlineSummary:
    "building scalable HealthTech, Fintech, HRMS & Retail systems.",
  subheadline:
    "Junior Full Stack Developer at CTL Lab (Airoli) with 1+ year of production experience building TWA/PWA apps, OPS portals, Fintech, and HRMS platforms with React, TypeScript, Node.js, and NestJS.",
  location: "Ulhasnagar, Maharashtra, India",
  shortLocation: "Ulhasnagar, Maharashtra",
  email: "sonusonkar8407@gmail.com",
  phone: "+91-8855092596",
  github: "https://github.com/Sonkar8470",
  linkedin: "https://linkedin.com/in/sonkarsonu",
  linkedinDisplay: "linkedin.com/in/sonkarsonu",
  educationHighlight: "B.Sc. IT, Wilson College, Mumbai — 9.56 CGPA",
} as const;

export const navLinks: NavLinkItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const bioHighlights = [
  { label: "Experience", value: "1+ Yr Production" },
  { label: "Current Role", value: "CTL Lab · Airoli" },
  { label: "Academic", value: "9.56 CGPA" },
  { label: "Focus", value: "HealthTech · Fintech · HRMS" },
] as const;

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    subtitle: "Type-safe & scripting foundations",
    iconName: "code",
    accent: "cyan",
    items: ["JavaScript", "TypeScript", "Python", "HTML", "CSS"],
  },
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "High-craft interfaces & state",
    iconName: "layout",
    accent: "indigo",
    items: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "shadcn/ui",
      "React Hook Form",
      "Zod",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    subtitle: "Scalable APIs, auth & automation",
    iconName: "server",
    accent: "cyan",
    items: [
      "Node.js",
      "NestJS",
      "REST APIs",
      "WebSockets",
      "JWT",
      "RBAC",
      "Scheduled Jobs",
    ],
  },
  {
    id: "databases-tools",
    title: "Databases & Tools",
    subtitle: "Graph, relational & DevOps tooling",
    iconName: "database",
    accent: "cyan",
    items: [
      "PostgreSQL",
      "Neo4j",
      "Prisma ORM",
      "MongoDB",
      "Redis",
      "SQL",
      "Docker",
      "Git",
      "GitHub Actions",
      "Cloudflare",
      "Hostinger",
      "Postman",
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
    image: asset("/assets/project-nurturist.png"),
    iconName: "activity",
    description:
      "Web application, Progressive Web App (PWA), and Android Trusted Web Activity (TWA) enabling patients to book doorstep blood sample collection and join Dietician & Yoga sessions via Zoom.",
    highlights: [
      "Doorstep blood sample collection & Zoom Dietician/Yoga",
      "Dual PostgreSQL DBs, Redis caching & Cloudflare edge",
      "Android TWA for Google Play Store & Hostinger deployment",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL (Dual DB)",
      "Redis",
      "PWA / TWA (Play Store)",
      "Cloudflare",
      "Hostinger",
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
    featured: true,
    image: asset("/assets/project-ops-portal.png"),
    iconName: "ops",
    description:
      "Dedicated internal operations portal built to manage doorstep blood sample collection requests, booking lifecycles, and patient wellness session coordination.",
    highlights: [
      "End-to-end sample collection management",
      "Dual PostgreSQL DB sync & operational workflows",
      "Dietician & Yoga Zoom session administration",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL (Dual DB)",
      "Redis",
      "RBAC",
      "Cloudflare",
      "Hostinger",
    ],
    repoUrl: "https://github.com/Sonkar8470",
  },
  {
    id: "freshmart-pos",
    title: "FreshMart POS",
    subtitle: "Retail POS & Store Management Suite",
    category: "Retail & Commerce",
    featured: true,
    image: asset("/assets/project-pos-landing.png"),
    gallery: [
      { src: asset("/assets/project-pos-landing.png"), label: "Landing" },
      { src: asset("/assets/project-pos.png"), label: "Dashboard" },
      { src: asset("/assets/project-pos-billing.png"), label: "POS Billing" },
      { src: asset("/assets/project-pos-inventory.png"), label: "Inventory" },
      { src: asset("/assets/project-pos-reports.png"), label: "Reports" },
      { src: asset("/assets/project-pos-analytics.png"), label: "Analytics" },
      { src: asset("/assets/project-pos-features.png"), label: "Features" },
    ],
    description:
      "Multi-module POS and retail operations suite for fresh-produce stores, unifying counter billing, perishable spoilage tracking, supplier ledgers, daily cash reconciliation, and financial analytics.",
    highlights: [
      "Interactive POS checkout with Cash/UPI/Card & receipt previews",
      "Spoilage logging, supplier purchase ledgers & cash reconciliation",
      "Recharts revenue, expense & profit analytics dashboards",
    ],
    stack: [
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Recharts",
      "React Router",
      "Zod",
    ],
    liveUrl: "https://sonkar8470.github.io/freshmart-pos/",
    repoUrl: "https://github.com/Sonkar8470",
  },
  {
    id: "ccs-hub",
    title: "CCS Agent & Member Hub",
    subtitle: "Collection Platform",
    category: "Fintech Systems",
    featured: true,
    image: asset("/assets/project-fintech.png"),
    description:
      "Role-based fintech app for cooperative societies featuring agent collection dashboards, multi-step onboarding, PAN/Aadhaar verification, and daily transaction management.",
    highlights: [
      "Agent collection & daily reconciliation",
      "Multi-step KYC (PAN & Aadhaar verification)",
      "Granular RBAC & audit-ready ledgers",
    ],
    stack: ["React", "TypeScript", "NestJS", "Neo4j", "RBAC"],
    repoUrl: "https://github.com/Sonkar8470",
  },
  {
    id: "hrms-platform",
    title: "HRMS",
    subtitle: "HR Management System",
    category: "Enterprise SaaS",
    image: asset("/assets/project-fintech.png"),
    description:
      "Full employee lifecycle platform with attendance, payroll, leave/WFH workflows, scheduled accrual jobs, and real-time approval notifications.",
    highlights: [
      "Automated leave accrual cron jobs",
      "Attendance, payroll & WFH approvals",
      "Real-time WebSocket notifications",
    ],
    stack: ["NestJS", "React.js", "TypeScript", "Neo4j", "WebSockets"],
    repoUrl: "https://github.com/Sonkar8470",
  },
  {
    id: "bhaktigurukul",
    title: "BhaktiGurukul",
    subtitle: "Spiritual Learning Platform & Admin CMS",
    category: "EdTech & CMS",
    image: asset("/assets/project-bhaktigurukul-landing.png"),
    gallery: [
      { src: asset("/assets/project-bhaktigurukul-landing.png"), label: "Landing" },
      { src: asset("/assets/project-bhaktigurukul-welcome.png"), label: "Teachings" },
      { src: asset("/assets/project-bhaktigurukul-courses.png"), label: "Courses" },
      { src: asset("/assets/project-bhaktigurukul-events.png"), label: "Events" },
      { src: asset("/assets/project-bhaktigurukul-admin-login.png"), label: "Admin Login" },
      { src: asset("/assets/project-bhaktigurukul-admin-dashboard.png"), label: "Admin Dashboard" },
      { src: asset("/assets/project-bhaktigurukul-admin-blogs.png"), label: "Blog CMS" },
      { src: asset("/assets/project-bhaktigurukul-admin-courses.png"), label: "Course CMS" },
    ],
    description:
      "Full-featured Vedic learning portal and role-gated Admin CMS with courses, teachings, events, a custom rich-text blog, and cookie-authenticated session management.",
    highlights: [
      "Multi-stage Super Admin auth (Mobile + PIN, Email OTP, 401 refresh)",
      "Custom rich-text blog editor, media library & course/event CMS",
      "Route-level lazy loading & hover/focus prefetching",
    ],
    stack: [
      "React 18",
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
    stack: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL (Dual DB)",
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
    stack: ["Python", "SQL", "Data Visualization", "Analytics"],
    bullets: [
      "Built Python data analytics and visualization dashboards to surface operational KPIs from structured datasets.",
      "Completed virtual industry simulations for Accenture, Tata, and Deloitte focused on data storytelling and business insights.",
    ],
  },
];

export const educationList: EducationItem[] = [
  {
    degree: "B.Sc. in Information Technology",
    institution: "Wilson College, Chowpatty, Mumbai",
    location: "Mumbai",
    meta: "2025 • 9.56 CGPA",
  },
  {
    degree: "12th – Commerce",
    institution: "Seva Sadan R K Talreja College, Ulhasnagar",
    location: "Ulhasnagar",
    meta: "Higher Secondary",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "Legacy Responsive Web Design V8",
    issuer: "freeCodeCamp",
    year: "2025",
  },
  {
    title: "Legacy JavaScript Algorithms and Data Structures V8",
    issuer: "freeCodeCamp",
    year: "2025",
  },
];
