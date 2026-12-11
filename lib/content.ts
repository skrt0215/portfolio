// Single source of truth for everything the portfolio says.
// When the GitHub README or LinkedIn changes, update this file; components only render it.

export const profile = {
  name: "Steven Kurt",
  roles: ["Software Engineer", "Test Automation", "Full-Stack"],
  tagline: "I build software that holds up in production, and the tooling that proves it does.",
  currentRole: { title: "Junior Developer", company: "Ally Financial" },
  location: "Charlotte, NC",
  email: "stekurt215@gmail.com",
  github: "https://github.com/skrt0215",
  linkedin: "https://www.linkedin.com/in/stevenk1998",
  siteUrl: "https://skrt0215port.vercel.app",
} as const;

export const navItems = [
  { name: "About", href: "#about" },
  { name: "Work", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
] as const;

export const about = {
  paragraphs: [
    "I'm a Computer Science graduate from the New York Institute of Technology and a Junior Developer at Ally Financial, where I work on test automation. Before that, I designed and built a production operations platform on my own, from gathering requirements through deployment and ongoing maintenance, and it was adopted across the organization it was built for.",
  ],
  pullQuote:
    "I came to engineering from operations management, so I tend to judge a system by one question: does it actually work for the people relying on it?",
  stats: [
    { value: 40, suffix: "+", label: "Active OVERWATCH users" },
    { value: 250, suffix: "K+", label: "Records in daily operations" },
    { value: 44, suffix: "K+", label: "Records migrated, zero lost" },
  ],
  highlights: [
    {
      icon: "test",
      title: "Test Automation",
      description: "Playwright + Cucumber frameworks in TypeScript, built to run the same way locally and in CI.",
    },
    {
      icon: "stack",
      title: "Full-Stack Delivery",
      description: "FastAPI, PostgreSQL, and React, taken from first requirement to a production system people depend on.",
    },
    {
      icon: "ai",
      title: "Applied AI",
      description: "LLM pipelines with intent classification, retry logic, per-call telemetry, and safe escalation.",
    },
  ],
} as const;

export type FlowTone = "source" | "core" | "store" | "out" | "ai" | "warn" | "muted";

export interface FlowNode {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tone: FlowTone;
}

export interface FlowGroup {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface FlowSpec {
  title: string;
  width: number;
  height: number;
  nodes: FlowNode[];
  edges: Array<{ from: string; to: string; dashed?: boolean; tone?: "warn" }>;
  // Each route is a chain of node ids that animated packets travel along.
  routes: Array<{ path: string[]; tone?: "warn" | "muted" }>;
  groups?: FlowGroup[];
}

export interface Project {
  title: string;
  status: string;
  summary: string;
  /** Featured projects tell a short case study; earlier projects use a single description. */
  story?: { problem: string; built: string; result: string };
  description?: string;
  metrics: Array<{ value: string; label: string }>;
  tags: string[];
  github?: string;
  flow?: FlowSpec;
}

const SOURCE_Y = [18, 66, 114, 162, 210, 258];

const overwatchFlow: FlowSpec = {
  title: "OVERWATCH data flow: six external systems feed an ingestion layer, a FastAPI service with PostgreSQL on Azure, and a React dashboard.",
  width: 820,
  height: 310,
  nodes: [
    // The integrated applications are private to the client, so they are never named here.
    ...SOURCE_Y.map((y, i) => ({
      id: `src${i}`,
      label: `External system ${String(i + 1).padStart(2, "0")}`,
      x: 16,
      y,
      w: 150,
      h: 34,
      tone: "source" as FlowTone,
    })),
    { id: "ingest", label: "Ingestion", sub: "REST APIs · Selenium", x: 226, y: 126, w: 150, h: 58, tone: "core" },
    { id: "api", label: "FastAPI", sub: "SQLAlchemy · JWT", x: 440, y: 126, w: 150, h: 58, tone: "core" },
    { id: "db", label: "PostgreSQL", sub: "multi-tenant", x: 440, y: 232, w: 150, h: 58, tone: "store" },
    { id: "dash", label: "React dashboard", sub: "live health monitoring", x: 652, y: 126, w: 152, h: 58, tone: "out" },
  ],
  edges: [
    ...[0, 1, 2, 3, 4, 5].map((i) => ({ from: `src${i}`, to: "ingest" })),
    { from: "ingest", to: "api" },
    { from: "api", to: "db" },
    { from: "api", to: "dash" },
  ],
  routes: [
    ...[0, 1, 2, 3, 4, 5].map((i) => ({ path: [`src${i}`, "ingest", "api", "dash"] })),
    { path: ["api", "db"] },
  ],
  groups: [{ label: "Azure", x: 424, y: 100, w: 182, h: 204 }],
};

const meridianFlow: FlowSpec = {
  title: "Meridian dispatch flow: inbound SMS is classified by an LLM, then auto-dispatched or escalated to a human, reaching the dashboard and mobile app.",
  width: 820,
  height: 290,
  nodes: [
    { id: "sms", label: "Inbound SMS", sub: "field workers", x: 16, y: 104, w: 140, h: 58, tone: "source" },
    { id: "llm", label: "Intent classification", sub: "Claude API · retry/backoff", x: 206, y: 104, w: 190, h: 58, tone: "ai" },
    { id: "tel", label: "Per-call telemetry", x: 226, y: 226, w: 150, h: 40, tone: "muted" },
    { id: "dispatch", label: "Auto-dispatch", sub: "FastAPI · Celery · Redis", x: 446, y: 34, w: 168, h: 58, tone: "core" },
    { id: "escalate", label: "Escalate to human", sub: "safety-first", x: 446, y: 178, w: 168, h: 58, tone: "warn" },
    { id: "web", label: "Next.js dashboard", x: 662, y: 150, w: 142, h: 44, tone: "out" },
    { id: "app", label: "React Native app", x: 662, y: 42, w: 142, h: 44, tone: "out" },
  ],
  edges: [
    { from: "sms", to: "llm" },
    { from: "llm", to: "tel", dashed: true },
    { from: "llm", to: "dispatch" },
    { from: "llm", to: "escalate", tone: "warn" },
    { from: "dispatch", to: "app" },
    { from: "dispatch", to: "web" },
    { from: "escalate", to: "web", tone: "warn" },
  ],
  routes: [
    { path: ["sms", "llm", "dispatch", "app"] },
    { path: ["sms", "llm", "dispatch", "web"] },
    { path: ["sms", "llm", "escalate", "web"], tone: "warn" },
    { path: ["llm", "tel"], tone: "muted" },
  ],
};

export const featuredProjects: Project[] = [
  {
    title: "OVERWATCH",
    status: "Acquired · Private",
    summary: "Production operations platform that became the foundation of daily operations at the organization that acquired it.",
    story: {
      problem:
        "Daily operations depended on six separate external systems, and a team spent 23 hours of review work every day pulling them together by hand.",
      built:
        "A full-stack platform that brings all six systems into one dashboard through REST APIs and automated Selenium pipelines. I built it end to end: a FastAPI backend with SQLAlchemy and PostgreSQL, a modular React frontend with JWT authentication and multi-tenant architecture, and real-time health monitoring that surfaces backend failures the moment they happen. I also ran its zero-data-loss migration from DigitalOcean to Azure.",
      result:
        "Daily review work dropped from 23 hours to 15 minutes for 40+ users. The company acquired the code and IP, and I continue to build and maintain it as its engineer.",
    },
    metrics: [
      { value: "23h → 15m", label: "Daily review work" },
      { value: "40+", label: "Active users" },
      { value: "0", label: "Records lost in Azure migration" },
    ],
    tags: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "React", "Selenium", "Azure", "Docker"],
    flow: overwatchFlow,
  },
  {
    title: "Meridian",
    status: "Private",
    summary: "Multi-tenant SaaS for field workforce operations, with an LLM-powered SMS dispatch pipeline.",
    story: {
      problem:
        "Field workers report in by text message. Every message has to be understood and routed, and anything that might be a safety issue has to reach a person.",
      built:
        "A multi-tenant SaaS platform with a FastAPI backend, a Next.js dashboard and a React Native mobile app. Inbound SMS runs through an LLM pipeline on the Claude API that classifies intent, then dispatches automatically or escalates to a person, with retry/backoff and per-call telemetry.",
      result:
        "One platform across API, web and mobile, with per-tenant data isolation across roughly 22 domain entities and a safety-first path to a human.",
    },
    metrics: [
      { value: "3", label: "Surfaces: API, web, mobile" },
      { value: "~22", label: "Tenant-isolated domain entities" },
    ],
    tags: ["Python", "FastAPI", "PostgreSQL", "Celery", "Redis", "Claude API", "Next.js", "React Native"],
    flow: meridianFlow,
  },
];

export const earlierProjects: Project[] = [
  {
    title: "AttendEase",
    status: "Open source",
    summary: "NFC-based mobile attendance app.",
    description:
      "Mobile attendance application using NFC for one-tap check-ins, with real-time analytics and automated reporting. Reduced data entry errors by 70%+.",
    metrics: [{ value: "70%+", label: "Fewer data entry errors" }],
    tags: ["Kotlin", "Python", "Firebase"],
    github: "https://github.com/skrt0215/AttendEase",
  },
  {
    title: "Gridiron Prophet",
    status: "Open source",
    summary: "Machine learning NFL game predictions.",
    description:
      "Machine learning NFL game prediction platform trained on 34,000+ historical records, reaching 68.87% accuracy through statistical modeling and data visualization.",
    metrics: [{ value: "68.87%", label: "Prediction accuracy" }],
    tags: ["Python", "NumPy", "Pandas", "MySQL"],
    github: "https://github.com/skrt0215/gridiron-prophet",
  },
];

export interface Role {
  title: string;
  company: string;
  type: string;
  period: string;
  location: string;
  badge?: string;
  summary: string;
  bullets: string[];
}

export const experience: Role[] = [
  {
    title: "Junior Developer",
    company: "Ally Financial",
    type: "Contract",
    period: "Nov 2026 – Present",
    location: "Charlotte, NC · Hybrid",
    badge: "Current",
    summary: "Maintaining and improving a Playwright + Cucumber test automation framework written in TypeScript.",
    bullets: [
      "Focused on the framework itself: refactoring how credentials and environments are resolved for local and CI runs.",
      "Cleaning up test data and making the suite more reliable, so failures point at real problems instead of flaky setup.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Strategic Security Corporation",
    type: "Contract",
    period: "Aug 2025 – Present",
    location: "Remote",
    badge: "Contract",
    summary: "Designed, built, and still maintain OVERWATCH, the company's production operations platform.",
    bullets: [
      "Designed, built, and deployed OVERWATCH, a full-stack operations platform that integrates six external systems into a single dashboard through REST APIs and automated Selenium pipelines. Cut a team's daily review work from 23 hours to 15 minutes for 40+ active users.",
      "Built it end to end: FastAPI backend, PostgreSQL with SQLAlchemy ORM, and a modular React frontend with JWT authentication and multi-tenant architecture.",
      "Executed a zero-data-loss production migration from DigitalOcean to Azure across 44,000+ records, resolving schema mismatches and an integer-overflow edge case. The platform now runs daily operations across 250,000+ records.",
      "Built real-time frontend health monitoring that surfaces backend failures immediately, giving live visibility into production issues.",
      "The platform's code and IP were acquired by the company under contract; I continue to build and maintain it as its engineer.",
    ],
  },
  {
    title: "Operations Manager",
    company: "Strategic Security Corporation",
    type: "Full-time",
    period: "Dec 2024 – Nov 2026",
    location: "New York, NY · On-site",
    summary: "Bridged operations and engineering while running day-to-day operations for a federal-contract security firm.",
    bullets: [
      "Drove full-company adoption of OVERWATCH across 40 users by leading onboarding, configuring role-based access, and supporting both technical and non-technical stakeholders until the platform replaced all legacy processes.",
      "Served as the bridge between operations and engineering: gathered requirements from daily operational pain points and translated them into technical specifications that shaped the platform's features and priorities.",
      "Built workforce data models and automated KPI dashboards that surfaced staffing inefficiencies, cutting overtime costs 20% and accelerating executive decision-making.",
      "Managed day-to-day operations for a federal-contract security firm, ensuring compliance, accountability, and reliability in an environment where accuracy carried real stakes.",
    ],
  },
  {
    title: "Operations Analyst",
    company: "Strategic Security Corporation",
    type: "Full-time",
    period: "Dec 2022 – Dec 2024",
    location: "New York, NY · On-site",
    summary: "Turned workforce, scheduling, and compliance data into operational decisions.",
    bullets: [
      "Analyzed workforce, scheduling, and compliance data to support operational decisions across a federal-contract security firm, identifying inefficiencies and surfacing patterns that informed staffing and cost decisions.",
      "Defined the access-control and compliance requirements later engineered into OVERWATCH (role-based access, company-level data isolation, JWT authentication, audit logging) to satisfy federal contract obligations.",
      "Built and maintained reporting workflows that reduced manual cross-referencing and improved data accuracy, work that directly exposed the operational gaps OVERWATCH was later built to solve.",
      "Developed the deep operational domain knowledge that made building the right software possible, the foundation of my transition from operations into engineering.",
    ],
  },
];

export const education = {
  degree: "B.S. Computer Science",
  school: "New York Institute of Technology",
  period: "Jan 2022 – May 2026",
  coursework: ["Operating Systems", "Database Management", "Computer Networks", "Data Structures", "Algorithms"],
} as const;

export const skillGroups = [
  { title: "Testing & Automation", featured: true, skills: ["Playwright", "Cucumber", "Selenium", "pytest"] },
  { title: "Languages", skills: ["Python", "TypeScript", "JavaScript", "Java", "SQL"] },
  { title: "Frontend", skills: ["React", "Next.js", "React Native", "Tailwind CSS"] },
  { title: "Backend & Data", skills: ["FastAPI", "Node.js", "PostgreSQL", "SQLAlchemy", "Redis", "Celery"] },
  { title: "Infrastructure & Tools", skills: ["Docker", "GitHub Actions", "Git", "Linux", "Azure", "Vercel"] },
] as const;

export const currentlyLearning = ["Salesforce platform", "GitLab CI"] as const;

export const certifications = [
  { name: "Red Hat Academy", subtitle: "Linux Systems" },
  { name: "Coursera", subtitle: "Cybersecurity Foundations" },
] as const;
