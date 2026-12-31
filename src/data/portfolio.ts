// Portfolio Data - Edit this file to update your portfolio content

export const personalInfo = {
  name: "Aman Lad",
  role: "Full Stack + DevOps Engineer",
  location: "Goa, India",
  experience: "3+ years",
  email: "aman.lad.dev@gmail.com",
  github: "https://github.com/amanlad97",
  linkedin: "https://www.linkedin.com/in/aman-lad-b2736a202",
  website: "https://www.amanlad.world",
  avatar: "/avatar.png",
  resume: "/Aman_Lad_resume.pdf",
};

export const seoConfig = {
  title: "Aman Lad | Full Stack + DevOps Engineer",
  description:
    "Full Stack + DevOps Engineer with 3+ years shipping production web and mobile apps. Builds Generative AI agents on Azure AI Foundry and owns Azure DevOps CI/CD and Expo EAS release pipelines.",
  keywords: [
    "Full Stack Developer",
    "DevOps Engineer",
    "React Native Developer",
    "Software Engineer",
    "Azure DevOps",
    "Generative AI",
    "AI Agents",
    "GraphQL",
    "TypeScript",
    "Aman Lad",
  ],
  ogImage: "/og-image.png",
  siteUrl: "https://www.amanlad.world",
};

export const objective = `I build Generative AI agents on Azure AI Foundry and AI-driven development workflows (Claude Code, Context7 MCP, Figma MCP), and I own Azure DevOps CI/CD, mobile release pipelines (Expo EAS), and container deployments to Azure Container Apps. Core stack: React Native, React, TypeScript, GraphQL, Node.js and Go.`;

export const education = {
  degree: "Bachelor of Engineering in Computer Engineering",
  school: "Don Bosco College of Engineering",
  duration: "July 2019 – June 2023",
  cgpa: "8.36 / 10",
  grade: "A",
};

export const experience = [
  {
    title: "Software Engineer",
    company: "BBD Software",
    duration: "July 2023 – Present",
    location: "Pune, Maharashtra",
    highlights: {
      ai: [
        "Built an **AI support-triage agent** solo on Azure AI Foundry + Azure Container Apps that **replaced L2 support**",
        "L1 staff chat with it; it pulls Dynatrace RUM logs and trace IDs to size user impact, sets severity and routes Azure DevOps tickets to the owning team",
        "**95% accuracy** over **3,000 automated, code-based evals** (triage, severity, routing, hallucination, prompt-injection resistance); investigation time cut from hours to seconds",
        "Architected the team's AI-driven dev environment with **Claude Code** (hooks, skills, subagents, context files), **Context7 MCP** for up-to-date library docs, and **Figma MCP** design-to-code",
        "Screen builds dropped from **4–5 days to a couple of hours**; new joiners shipped PRs within days, and other teams adopted the setup",
      ],
      devops: [
        "Owned **Azure DevOps CI/CD**: reusable multi-stage YAML pipeline templates, secret scanning, and lint / TypeScript / audit / Expo Doctor quality gates",
        "Deployed **GraphQL BFF** containers (Docker) to **Azure Container Apps** via Azure Container Registry; Nginx for web",
        "Automated mobile releases with **Expo EAS Build**: code signing, App Store, Google Play and Huawei AppGallery releases, dev / staging / prod configs, version bumps and OTA updates",
        "Cut app build time from **50 to 30 minutes** with parallel jobs, fewer redundant steps and Microsoft-hosted macOS agents",
        "Set up **Dynatrace** RUM, logs, metrics and distributed tracing via **OpenTelemetry**, with deploy and incident alerts",
      ],
      platform: [
        "**Sole founding engineer** of a leading bank's investment app: Turborepo + pnpm monorepo, GraphQL BFF, React Native app and a Storybook / Material UI component library",
        "Onboarded a team of **10–13 engineers**; live on iOS, Android, Huawei and web",
        "Implemented **certificate pinning** and **PKCE** authentication with Keycloak; integrated Intercom",
      ],
      web: [
        "Owned React frontend features end to end; lazy loading cut initial bundle size by **95%**",
        "Moved assets to SVGR, cutting backend asset calls by **25–30%**",
        "Set up **Grafana Faro** observability, cutting production debugging from hours to **20–30 minutes**; integrated Adobe Analytics",
        "Maintained Go BFF APIs on AWS S3, resolved DLQ failures and PostgreSQL production incidents, and fixed bugs in Spring Boot microservices",
      ],
    },
    techStack: [
      "React Native",
      "React",
      "TypeScript",
      "GraphQL",
      "Azure AI Foundry",
      "Azure DevOps",
      "Expo EAS",
      "Docker",
      "Go",
      "Dynatrace",
    ],
  },
];

export const skills = {
  ai: [
    "Azure AI Foundry / AI Agents",
    "LLM Evals",
    "Claude Code / Context7 MCP",
    "Figma MCP",
  ],
  devops: [
    "Azure DevOps CI/CD",
    "Expo EAS Build & Releases",
    "Docker / Azure Container Apps",
    "Nginx",
  ],
  languages: [
    "TypeScript",
    "JavaScript (ES6+)",
    "Go",
    "SQL",
  ],
  frontend: [
    "React Native / Expo",
    "React",
    "Next.js",
    "Storybook / Material UI",
  ],
  backend: [
    "GraphQL",
    "Node.js / Express",
    "PostgreSQL / Prisma",
    "WebSockets",
  ],
  monitoring: [
    "Dynatrace",
    "OpenTelemetry",
    "Grafana Faro",
    "Cert Pinning / PKCE (Keycloak)",
  ],
};

export const additionalSkills = [
  "Turborepo",
  "pnpm",
  "Azure Container Registry",
  "AWS (S3)",
  "Spring Boot",
  "Redis",
  "MongoDB",
  "Firebase",
  "Tailwind CSS",
  "Redux",
  "JWT",
  "LangChain",
  "GitHub Copilot",
  "Intercom",
  "Adobe Analytics",
  "Loki",
  "Linux",
  "Agile / Scrum",
];

export const projects = [
  {
    title: "Let's Draw Together",
    description:
      "A real-time collaborative drawing app: multi-user WebSocket sync, room-based canvases, drawing history and JWT-authenticated REST APIs in a Turborepo monorepo. 40+ production deployments.",
    features: [
      "Real-time collaboration",
      "JWT authentication",
      "WebSocket sync",
    ],
    techStack: [
      "Express",
      "WebSocket",
      "PostgreSQL",
      "Prisma",
      "Turborepo",
      "TypeScript",
    ],
    github: "https://github.com/amanlad97/lets-draw-together/",
    featured: true,
  },
  {
    title: "Rydmate",
    description:
      "A carpooling platform with real-time routing, Razorpay payments and Twilio SMS notifications. Won 2nd place at TechMania 2023.",
    features: [
      "Google Maps integration",
      "Razorpay payments",
      "SMS notifications",
    ],
    techStack: [
      "Firebase",
      "Razorpay",
      "Google Maps API",
      "Twilio",
      "Fast2SMS",
    ],
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7092902271910387712/",
    award: "2nd place, TechMania 2023",
  },
];

export const stats = [
  { value: "95%", label: "Triage agent accuracy over 3,000 evals", highlight: true },
  { value: "−95%", label: "Initial web bundle size" },
  { value: "30 min", label: "App build time, down from 50 min" },
  { value: "Hours", label: "Screen builds with AI tooling, down from 4–5 days" },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

// Selected work shown as equal cards on the home page
export const selectedWork = [
  {
    area: "Platform",
    project: "Investment platform",
    title: "Founding engineer, bank investment app",
    summary:
      "Bootstrapped the whole stack before the team joined: Turborepo + pnpm monorepo, GraphQL BFF, React Native app and a Storybook component library. Live on iOS, Android, Huawei and web.",
    metric: "10–13",
    metricLabel: "engineers onboarded",
    tags: ["React Native", "Expo", "GraphQL", "Turborepo"],
  },
  {
    area: "AI",
    project: "Solo build",
    title: "Support-triage agent",
    summary:
      "L1 support chats with it. It pulls Dynatrace logs and traces, counts affected users, sets severity and files a routed Azure DevOps ticket. It replaced L2 support.",
    metric: "95%",
    metricLabel: "accuracy over 3,000 evals",
    tags: ["Azure AI Foundry", "Node.js", "Container Apps"],
  },
  {
    area: "DevOps",
    project: "Investment platform",
    title: "CI/CD and mobile releases",
    summary:
      "Reusable multi-stage Azure DevOps templates with secret scanning and quality gates. Expo EAS builds, code signing and automated store releases.",
    metric: "50→30",
    metricLabel: "minutes per app build",
    tags: ["Azure DevOps", "Expo EAS", "Docker", "ACR"],
  },
  {
    area: "AI tooling",
    project: "Investment platform",
    title: "AI-driven dev environment",
    summary:
      "Claude Code hooks, skills, subagents and context files, plus Figma and Context7 MCP. New joiners shipped PRs within days, and other teams adopted it.",
    metric: "Days→hrs",
    metricLabel: "to build a screen from Figma",
    tags: ["Claude Code", "Figma MCP", "Context7 MCP"],
  },
  {
    area: "Web",
    project: "Trade finance portal",
    title: "Frontend performance",
    summary:
      "Owned React features end to end on a trade finance portal. Code splitting shrank the initial bundle, and moving to SVGR cut asset calls by 25–30%.",
    metric: "−95%",
    metricLabel: "initial bundle size",
    tags: ["React", "Go BFF", "AWS S3"],
  },
  {
    area: "Observability",
    project: "Both projects",
    title: "Monitoring and tracing",
    summary:
      "Grafana Faro on the trade finance portal. Dynatrace RUM, logs, metrics and OpenTelemetry tracing on the investment app, with deploy and incident alerts.",
    metric: "20–30 min",
    metricLabel: "to debug prod, down from hours",
    tags: ["Dynatrace", "OpenTelemetry", "Grafana Faro"],
  },
];

// Full detail per project at BBD Software, shown in the expandable list
export const workProjects = [
  {
    id: "investment",
    label: "Investment platform",
    blurb: "Leading bank · React Native, Expo, GraphQL, Azure",
    items: [
      "**Sole founding engineer**: bootstrapped the Turborepo + pnpm monorepo, GraphQL BFF, React Native app, Storybook / Material UI component library and code-quality standards",
      "Onboarded a team of **10–13 engineers**; in production on **iOS, Android, Huawei AppGallery and web**",
      "Built the **Azure DevOps CI/CD**: reusable multi-stage YAML templates, secret scanning, lint / TypeScript / audit / Expo Doctor gates",
      "Owned mobile releases with **Expo EAS**: code signing, App Store, Google Play and AppGallery releases, dev / staging / prod configs, version bumps and OTA updates",
      "Cut app build time from **50 to 30 minutes** with parallel jobs and Microsoft-hosted macOS agents",
      "Deployed the GraphQL BFF containers to **Azure Container Apps** via ACR; Nginx for web",
      "Full **Dynatrace** integration: RUM, logs, metrics and distributed tracing via **OpenTelemetry**, plus deploy and incident alerts",
      "**Certificate pinning** and **PKCE** authentication with Keycloak; Intercom for in-app support",
      "Architected the team's AI dev environment (**Claude Code**, **Figma MCP**, **Context7 MCP**): screen builds went from **4–5 days to a couple of hours**",
    ],
  },
  {
    id: "triage",
    label: "AI triage agent",
    blurb: "Solo build, in production · Azure AI Foundry",
    items: [
      "Built **solo, end to end**; it **replaced second-line (L2) support**",
      "L1 staff chat with it and share screenshots; it gathers the evidence and files a complete **Azure DevOps** ticket",
      "Pulls **Dynatrace RUM logs and trace IDs** to work out how many users are affected",
      "Sets **severity** and **routes the ticket** to the team that owns the issue",
      "**95% accuracy** over **3,000 automated, code-based evals**: triage, severity, routing, evidence quality, hallucination, prompt-injection resistance",
      "Investigation time cut from **hours to seconds**; onboarding new L1 staff became negligible",
    ],
  },
  {
    id: "tradefinance",
    label: "Trade finance portal",
    blurb: "React, Go BFF, Spring Boot, PostgreSQL, AWS",
    items: [
      "Owned frontend features end to end",
      "Lazy loading and code splitting cut the initial bundle by **95%**",
      "Moved icons and assets to **SVGR**, cutting backend asset calls by **25–30%**",
      "Set up **Grafana Faro** with Loki, cutting production debugging from hours to **20–30 minutes**",
      "Maintained **Go BFF APIs** on AWS S3; resolved **DLQ** failures and **PostgreSQL** production incidents",
      "Integrated Adobe Analytics; bug fixes in Spring Boot microservices",
    ],
  },

];
