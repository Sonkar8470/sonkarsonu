export const personalInfo = {
  name: "Sonu Sonkar",
  title: "Full-Stack Software Developer",
  tagline: "Building scalable web apps, from HRMS platforms to fintech systems.",
  location: "Mumbai, Maharashtra",
  email: "sonusonkar8407@gmail.com",
  phone: "+91 8855092596",
  github: "https://github.com/Sonkar8470",
  linkedin: "https://linkedin.com/in/sonkarsonu/",
  roles: [
    "Full-Stack Developer",
    2000,
    "React & TypeScript Engineer",
    2000,
    "NestJS & Node.js Developer",
    2000,
  ],
};

export const stats = [
  { value: "9+", label: "Months Experience" },
  { value: "3", label: "Production Projects" },
  { value: "9.5", label: "CGPA · B.Sc. IT" },
];

export const aboutText = [
  "I'm a Full-Stack Developer with hands-on experience building production-grade platforms across HRMS, fintech, and analytics domains.",
  "I specialize in TypeScript, React, NestJS, and graph databases like Neo4j — delivering scalable systems that automate complex business workflows.",
  "I love turning ambiguous requirements into clean, performant interfaces backed by robust APIs and thoughtful data models.",
];

export const skills = [
  {
    category: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "Python", "HTML5", "CSS3"],
  },
  {
    category: "Frameworks",
    items: ["ReactJS", "Node.js", "Express.js", "NestJS", "Tailwind CSS"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MongoDB", "Neo4j", "MySQL"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Power BI", "MinIO", "MySQL Workbench"],
  },
  {
    category: "Concepts",
    items: ["REST API", "RBAC", "DBMS", "Agile", "Data Analytics"],
  },
];

export const experiences = [
  {
    role: "Software Developer Intern",
    company: "Trishvi Fintech Solutions Pvt. Ltd.",
    duration: "Jul 2025 – Apr 2026",
    location: "Mumbai",
    stack: ["NestJS", "Neo4j", "ReactJS", "TypeScript", "MinIO"],
    bullets: [
      "Built a production HRMS platform covering onboarding, attendance, payroll, and leave management.",
      "Reduced manual HR operations by ~50% through workflow automation and policy-driven approvals.",
      "Designed a scalable backend using Neo4j graph database supporting 100–200 employees.",
      "Built CCS Member Hub with real-time dashboards and transaction systems.",
      "Integrated KYC workflows including PAN, GST, and Aadhaar/DigiLocker verification.",
      "Implemented RBAC and token-based access for external user onboarding.",
    ],
  },
  {
    role: "Data Analyst Intern",
    company: "Postulate Info Tech Pvt. Ltd.",
    duration: "Feb 2025 – Mar 2025",
    location: "Remote",
    stack: ["Excel", "SQL", "Power BI"],
    bullets: [
      "Cleaned and transformed large datasets for stakeholder consumption.",
      "Built interactive Power BI dashboards surfacing key business KPIs.",
      "Collaborated with cross-functional teams to define analytics requirements.",
    ],
  },
];

export type ProjectCategory = "frontend" | "backend" | "mini";

export const projects: {
  title: string;
  url: string;
  stack: string[];
  description: string;
  category: ProjectCategory;
}[] = [
  {
    title: "HRMS Platform",
    url: "https://hrms-portal.trishvifintech.com",
    stack: ["NestJS", "Neo4j", "ReactJS", "TypeScript", "MinIO"],
    description:
      "Full employee lifecycle management — onboarding, attendance, payroll, leave approvals, and document management with RBAC and policy-driven workflows.",
    category: "backend",
  },
  {
    title: "CCS Member Hub",
    url: "http://ccs-member-uat.synra.in",
    stack: ["ReactJS", "TypeScript", "NestJS", "REST APIs"],
    description:
      "Role-based fintech app for agent collections and customer self-service, featuring real-time dashboards, transaction systems, and account sync.",
    category: "frontend",
  },
  {
    title: "TRMS CCS Admin",
    url: "http://ccs-admin-uat.synra.in",
    stack: ["ReactJS", "TypeScript", "NestJS", "KYC APIs"],
    description:
      "Multi-step admin onboarding with KYC verification (PAN, GST, Aadhaar), draft recovery, and token-based access for external users.",
    category: "frontend",
  },
  {
    title: "Portfolio Website",
    url: "https://github.com/Sonkar8470",
    stack: ["ReactJS", "TypeScript", "Tailwind CSS", "Framer Motion"],
    description:
      "Premium dark-themed personal portfolio with glassmorphism, fluid cursor effects, scroll-triggered animations, and interactive 3D backgrounds.",
    category: "frontend",
  },
  {
    title: "REST API Boilerplate",
    url: "https://github.com/Sonkar8470",
    stack: ["NestJS", "PostgreSQL", "JWT", "TypeScript"],
    description:
      "Production-ready Node.js API starter with RBAC, JWT authentication, request validation, modular architecture, and Swagger documentation.",
    category: "backend",
  },
  {
    title: "Weather Dashboard",
    url: "https://github.com/Sonkar8470",
    stack: ["JavaScript", "HTML5", "CSS3", "OpenWeather API"],
    description:
      "Lightweight weather app with city search, current conditions, and 5-day forecast powered by the OpenWeather API.",
    category: "mini",
  },
  {
    title: "Task Tracker",
    url: "https://github.com/Sonkar8470",
    stack: ["ReactJS", "TypeScript", "LocalStorage"],
    description:
      "Minimal kanban-style to-do tracker with drag-and-drop, filters, and persistent local storage — built to practice React state patterns.",
    category: "mini",
  },
  {
    title: "URL Shortener",
    url: "https://github.com/Sonkar8470",
    stack: ["Node.js", "Express", "MongoDB"],
    description:
      "Compact URL shortener service with custom aliases, click analytics, and base62 hash generation — a focused backend mini project.",
    category: "mini",
  },
];

export const education = [
  {
    degree: "B.Sc. Information Technology",
    institution: "Wilson College, University of Mumbai",
    year: "2025",
    score: "9.5 / 10 CGPA",
  },
  {
    degree: "HSC",
    institution: "Maharashtra State Board",
    year: "2022",
    score: "76.50%",
  },
  {
    degree: "SSC",
    institution: "Maharashtra State Board",
    year: "2020",
    score: "78.20%",
  },
];

export const certifications = [
  { name: "Responsive Web Design", issuer: "freeCodeCamp" },
  { name: "JavaScript Algorithms & Data Structures", issuer: "freeCodeCamp" },
  { name: "The Complete JavaScript Course 2025", issuer: "Udemy" },
  { name: "Node.js, Express, MongoDB & More", issuer: "Udemy" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
