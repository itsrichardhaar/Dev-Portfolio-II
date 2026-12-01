// data/site.ts
// Home page content: section nav and work experience.

export type SectionLink = { id: string; label: string };

export const homeSections: SectionLink[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
];

export type ExperienceItem = {
  role: string;
  org: string;
  time: string;
  bullets?: string[];
  href?: string;
  external?: boolean;
};

export const experience: ExperienceItem[] = [
  {
    role: "Full-Stack Engineer",
    org: "Springer Studios",
    time: "2022 — Present",
    bullets: [
      "Developed an internal analytics platform using TypeScript, React, Node.js, LLM APIs, Docker and CI/CD piplines to track LLM token usage and improve cost visibility and resources mamangement across engineering team.",
      "Built an AI Chatbot using TypeScript, Python, LangGraph and ChromaDB RAG pipelines over internal documents to improve employee onboarding and SOP research.",
      "Automated manual, labor-heavy business process with LLM APIs using Claude Code and Open AI Codex, replacing repetitive human steps and reducing turnaround time.",
      "Build, style, and ship high-quality websites, mobile apps, and design systems.",
      "Served as technical lead for client onboarding, implementations and training, gathered technical requirements from stakeholders and translated them to product managers, designers and other engineers.",
      "Engineered an AI workspace desktop application using TypeScript, React, SQL, HTML, CSS, integrated with Claude Code and Open AI Codex SDKs to organize code projects, agent sessions, manage agent orchestration, search session history, and resume past sessions in CLI.",
    ],
    href: "https://springerstudios.com",
    external: true,
  },
  {
    role: "Web Engineer",
    org: "Datagroup Technologies",
    time: "2019 — 2022",
    bullets: [
      "Shipped and maintained production code using TypeScript, JavaScript, React, HTML, CSS, PostgreSQL across client web applications, served as a senior IC other engineers relied on for technical direction.",
      "Diagnosed and resolved issues across AWS cloud instances and client apps, owned QA and cross-browser/accessibility testing, and improved monitoring through CloudWatch automated alerts and uptime monitoring.",
      "Collaborated directly with designers and stakeholders to gather requirements and deliver UI component updates, feature enhancements, and CMS improvements.",
      "Drove front-end architecture decisions for client websites and applications across performance, accessibility (WCAG 2.1 AA) standards to meet NC ADA compliance requirements.",
    ],
    href: "https://dtinetworks.com",
    external: true,
  },
];
