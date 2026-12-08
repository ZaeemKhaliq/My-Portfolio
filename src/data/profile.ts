/**
 * Single source of truth for all portfolio content.
 * Update this file to change what the site shows — components only render it.
 */

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "mail";
  handle: string;
}

export interface Project {
  name: string;
  period: string;
  summary: string;
  contribution: string;
  tags: string[];
}

export interface Role {
  title: string;
  company: string;
  /** Human-readable label plus ISO yyyy-mm value for <time datetime>. */
  start: { label: string; iso: string };
  end: { label: string; iso: string };
  projects: Project[];
  letterUrl?: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  result: string;
}

export interface Stat {
  value: string;
  label: string;
}

export const profile = {
  name: "Zaeem Khaliq",
  shortName: "Zaeem Khaliq",
  initials: "ZK",
  role: "Software Engineer",
  /** Path under /public, e.g. '/profile.jpg'. Leave empty to show the monogram. */
  photo: "",
  email: "zaeemkhaliq1@gmail.com",
  tagline:
    "Full stack engineer building fast, accessible web products — from the UI to the cloud.",
  summary:
    "I’m a software engineer with 4+ years of professional experience in web technologies, specialising in full stack development. Alongside building frontends and backends, I work on DevOps and Azure Cloud, CMS platforms (Strapi, Kontent AI), Stripe payments, Progressive Web Apps and AI-assisted programming. I also tinker with embedded systems in C, C++, Arduino, ESP-32 and Rust.",
  focus: [
    "Frontend performance, accessibility (WCAG / ADA) and Core Web Vitals",
    "Cloud deployments and CI/CD on Azure, GCP and AWS",
    "Observability with DataDog, ELK and Grafana",
    "Security compliance (HIPAA) and fixing Snyk / SonarQube findings",
    "AI-assisted and agentic development with Claude Code",
  ],
} as const;

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/ZaeemKhaliq",
    icon: "github",
    handle: "ZaeemKhaliq",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/zaeem-khaliq-462aa0190/",
    icon: "linkedin",
    handle: "zaeem-khaliq",
  },
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: "mail",
    handle: profile.email,
  },
];

export const stats: Stat[] = [
  { value: "4+", label: "Years of professional experience" },
  { value: "6", label: "Products built at ByteCorp" },
  { value: "3", label: "Cloud platforms: Azure, GCP and AWS" },
];

export const experience: Role[] = [
  {
    title: "Software Engineer",
    company: "ByteCorp Technologies",
    start: { label: "Sep 2022", iso: "2022-09" },
    end: { label: "Dec 2026", iso: "2026-12" },
    letterUrl:
      "https://drive.google.com/file/d/1PKSpIEFYVsrqTYoIbcGfPUUG_9WLCJJC/view?usp=drive_link",
    projects: [
      {
        name: "VMS by Bchex",
        period: "2026",
        summary: "A volunteer management system.",
        contribution:
          "Built the full stack application with AI-assisted development (Claude Code).",
        tags: ["Full stack", "Claude Code", "Agentic dev"],
      },
      {
        name: "AEC",
        period: "2026",
        summary: "A trucking fleet management system.",
        contribution:
          "Developed the frontend dashboard, with visualisations and charts for business KPIs.",
        tags: ["Dashboards", "Data viz", "Frontend"],
      },
      {
        name: "NXTSTIM",
        period: "2025 – 2026",
        summary: "A patient monitoring solution.",
        contribution:
          "Worked across frontend and backend, did the DevOps on Azure Web Apps, integrated observability with Elasticsearch + Kibana, and integrated Stripe payments.",
        tags: ["Azure", "ELK", "Stripe", "HIPAA"],
      },
      {
        name: "SHEAD",
        period: "2023 – 2025",
        summary: "A comprehensive solution for the automotive industry.",
        contribution:
          "Built frontend and backend features across multiple products, did the DevOps on Google Cloud Platform, and integrated DataDog observability.",
        tags: ["GCP", "DataDog", "Full stack"],
      },
      {
        name: "Truckistan",
        period: "2023",
        summary: "A logistics application.",
        contribution: "Developed the frontend with Vite + ReactJS.",
        tags: ["React", "Vite"],
      },
      {
        name: "Autilent",
        period: "2022",
        summary: "An AI-based driver behaviour monitoring product.",
        contribution: "Developed the product frontend with ReactJS.",
        tags: ["React", "AI product"],
      },
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    description: "Performant, accessible interfaces with modern frameworks.",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Vue",
      "Nuxt",
      "Next.js",
      "Gatsby",
      "Google Maps",
      "Mapbox",
      "OpenLayers",
    ],
  },
  {
    title: "Backend",
    description: "APIs and services in JavaScript and beyond.",
    items: [
      "Node.js",
      "Express",
      "NestJS",
      "TypeORM",
      "Prisma",
      "Django",
      "Spring Boot",
      "MongoDB",
      "PostgreSQL",
      "MSSQL",
      "Firebase",
    ],
  },
  {
    title: "Cloud & DevOps",
    description: "Shipping, scaling and running apps in production.",
    items: [
      "Azure Web Apps",
      "Azure Functions",
      "Azure Front Door",
      "Traffic Manager",
      "GCP / GKE",
      "AWS S3",
      "Docker",
      "Docker Swarm",
      "Kubernetes",
      "Helm",
      "CI/CD",
    ],
  },
  {
    title: "Observability & Security",
    description: "Seeing what runs, and keeping it compliant.",
    items: [
      "DataDog",
      "Elasticsearch",
      "Kibana",
      "Grafana",
      "HIPAA",
      "Snyk",
      "SonarQube",
    ],
  },
  {
    title: "Mobile & Platforms",
    description: "Apps beyond the browser tab.",
    items: [
      "React Native",
      "PWA",
      "Apache Cordova",
      "Quasar",
      "Strapi",
      "Kontent AI",
      "Stripe",
    ],
  },
  {
    title: "Languages & Craft",
    description: "Fundamentals, principles and tooling.",
    items: [
      "Python",
      "Java",
      "C / C++",
      "C#",
      "Rust",
      "Arduino / ESP-32",
      "Git",
      "SOLID",
      "Clean code",
      "AI-assisted dev",
    ],
  },
];

export const education: Education[] = [
  {
    degree: "B.E. Software Engineering",
    institution: "NED University of Engineering and Technology",
    period: "2018 – 2022",
    result: "CGPA 3.54",
  },
  {
    degree: "Pre-Engineering (Intermediate)",
    institution: "Government College for Men, Nazimabad",
    period: "2016 – 2018",
    result: "A Grade",
  },
  {
    degree: "Matriculation",
    institution: "St. Paul’s English High School, Saddar, Karachi",
    period: "2014 – 2016",
    result: "A-One Grade",
  },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navLinks)[number]["id"];
