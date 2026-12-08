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
        "Core member of the company AI Special Interest Group",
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
    { name: "Azure AI Foundry / AI Agents", level: 85 },
    { name: "LLM Evals", level: 85 },
    { name: "Claude Code / Context7 MCP", level: 90 },
    { name: "Figma MCP", level: 85 },
  ],
  devops: [
    { name: "Azure DevOps CI/CD", level: 90 },
    { name: "Expo EAS Build & Releases", level: 85 },
    { name: "Docker / Azure Container Apps", level: 85 },
    { name: "Nginx", level: 70 },
  ],
  languages: [
    { name: "TypeScript", level: 90 },
    { name: "JavaScript (ES6+)", level: 95 },
    { name: "Go", level: 75 },
    { name: "SQL", level: 75 },
  ],
  frontend: [
    { name: "React Native / Expo", level: 90 },
    { name: "React", level: 95 },
    { name: "Next.js", level: 80 },
    { name: "Storybook / Material UI", level: 85 },
  ],
  backend: [
    { name: "GraphQL", level: 90 },
    { name: "Node.js / Express", level: 85 },
    { name: "PostgreSQL / Prisma", level: 80 },
    { name: "WebSockets", level: 80 },
  ],
  monitoring: [
    { name: "Dynatrace", level: 85 },
    { name: "OpenTelemetry", level: 80 },
    { name: "Grafana Faro", level: 80 },
    { name: "Cert Pinning / PKCE (Keycloak)", level: 80 },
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
      "A full-stack collaborative drawing application enabling multiple users to create on a shared canvas in real-time. Features room-based synchronization, low-latency WebSocket communication, and JWT-based authentication.",
    features: [
      { icon: "🎨", text: "Real-time Collaboration" },
      { icon: "🔐", text: "JWT Authentication" },
      { icon: "⚡", text: "WebSocket Sync" },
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
      "A full-stack carpooling web application with integrated payment processing, real-time maps, and instant notifications. Won 2nd place at TechMania 2023.",
    features: [
      { icon: "🗺️", text: "Google Maps Integration" },
      { icon: "💳", text: "Razorpay Payments" },
      { icon: "📱", text: "SMS Notifications" },
    ],
    techStack: [
      "Firebase",
      "Razorpay",
      "Google Maps API",
      "Twilio",
      "Fast2SMS",
    ],
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7092902271910387712/",
    award: "2nd Place - TechMania 2023",
  },
];

export const stats = [
  { icon: "🤖", value: "95%", label: "AI Agent Accuracy (3,000 Evals)" },
  { icon: "⚡", value: "95%", label: "Bundle Size Reduction" },
  { icon: "🚀", value: "50→30 min", label: "App Build Time" },
  { icon: "🎨", value: "Days→Hours", label: "Screen Builds with AI" },
];

export const navItems = [
  { id: "home", label: "home", icon: "~" },
  { id: "about", label: "about", icon: "/" },
  { id: "experience", label: "exp", icon: ">" },
  { id: "skills", label: "skills", icon: "#" },
  { id: "projects", label: "projects", icon: "$" },
  { id: "contact", label: "contact", icon: "@" },
];
