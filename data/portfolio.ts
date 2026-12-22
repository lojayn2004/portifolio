/**
 * ============================================================================
 * PORTFOLIO DATA — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Populated with Lojayn Elkashif's resume and GitHub profile details.
 * Edit this file to update any section, terminal command, SEO tag, or project.
 */

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
  icon: "github" | "linkedin" | "mail" | "codeforces" | "leetcode";
  group: "social" | "cp";
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string[];
  highlights: string[];
  metrics: { label: string; value: string }[];
  tech: string[];
  category: "AI & Testing" | "Backend" | "Full-Stack";
  year: string;
  status?: string;
  award?: string;
  role: string;
  liveUrl?: string;
  githubUrl: string;
  /** Selects the minimalist procedural SVG artwork used as the project thumbnail */
  artwork: "testly" | "donation" | "ecommerce";
  featured?: boolean;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  type: "work" | "education";
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  tech: string[];
}

export const portfolio = {
  /** Identity & SEO */
  name: "Lojayn Elkashif",
  firstName: "Lojayn",
  username: "lojayn",
  hostname: "lojayn.dev",
  role: "Backend Developer · C# & .NET",
  roleSubtitle: "API Design & AI-Powered Workflows",
  tagline:
    "Fresh CS graduate (3.94 GPA, Ranked #1 at Cairo University) building reliable .NET APIs, clean backend architectures, and AI-powered workflows.",
  location: "Cairo, Egypt",
  timezone: "EET (UTC+2)",
  availability: "Open to Backend & Full-Stack opportunities",
  email: "lojaynk@gmail.com",
  phone: "01060909223",
  siteUrl: "https://github.com/lojayn2004",
  resumePath: "/resume.pdf",
  resumeRoute: "/resume",

  /** Terminal prompt configuration */
  prompt: {
    user: "visitor",
    host: "lojayn.dev",
    symbol: "$",
  },

  /** Animated hero welcome lines (from GitHub README) */
  welcomeLines: [
    "Fresh CS Graduate @ Cairo University — GPA 3.94/4.0, Ranked #1.",
    "Backend / API Developer · Building with .NET, FastAPI & AI.",
    "Always learning, always shipping. Type `help` to explore.",
  ],

  /** Short intro shown in the Hero */
  heroBio:
    "Backend-focused developer with practical experience in C#, ASP.NET Core, FastAPI, and React — combining solid computer science fundamentals with AI-powered workflows (RAG, CrewAI, Gemini & Mistral).",

  /** About section */
  about: {
    heading: "Clean architecture, solid APIs, and practical AI.",
    paragraphs: [
      "I'm Lojayn Elkashif, a Computer Science graduate from the Faculty of Computers & Artificial Intelligence at Cairo University, where I finished with a 3.94/4.0 GPA — ranked 1st in the CS Department and 1st across Cairo University.",
      "I specialize in backend development with C#, ASP.NET Core, and Entity Framework, with hands-on experience designing REST APIs, Clean Architecture (Vertical Slices), JWT authentication with refresh-token rotation, Redis caching, and PostgreSQL/SQL Server persistence.",
      "Beyond core backend engineering, I enjoy building full-stack React applications and integrating AI-powered workflows using CrewAI, RAG with pgvector, Gemini, Mistral, and Groq — always focused on writing clean, maintainable code that solves real problems.",
    ],
    facts: [
      { label: "Education", value: "B.S. CS, Cairo University (FCAI)" },
      { label: "Standing", value: "3.94 GPA · #1 CS Dept & University" },
      { label: "Focus", value: "C# / .NET · REST APIs · AI Workflows" },
      { label: "Award", value: "2nd Place — ITIDA Testing Day 2026" },
    ],
    coursework: [
      "Data Structures & Algorithms",
      "Software Engineering",
      "Database Systems",
      "Operating Systems",
      "Software Testing",
      "Problem Solving",
    ],
  },

  /** Technical skills grouped cleanly for both About section and `skills` command */
  skills: [
    {
      category: "Languages",
      items: ["C#", "Python", "C++", "Java", "JavaScript", "TypeScript"],
    },
    {
      category: "Backend & Databases",
      items: [
        "ASP.NET Core",
        "FastAPI",
        "Entity Framework",
        "SQL Server",
        "PostgreSQL",
        "pgvector",
        "Redis",
        "Ocelot",
        "RabbitMQ",
        "SignalR",
      ],
    },
    {
      category: "Frontend",
      items: ["React", "Tailwind CSS", "HTML", "CSS"],
    },
    {
      category: "AI & Tools",
      items: [
        "CrewAI",
        "RAG",
        "Gemini",
        "Mistral",
        "Groq",
        "Selenium",
        "Git",
        "Docker",
        "Linux",
        "CI/CD",
        "AWS basics",
        "GitHub Actions",
      ],
    },
  ] satisfies SkillGroup[],

  /** Social + Competitive Programming links */
  socials: [
    {
      label: "GitHub",
      handle: "@lojayn2004",
      url: "https://github.com/lojayn2004",
      icon: "github",
      group: "social",
    },
    {
      label: "LinkedIn",
      handle: "in/lojayn-elkashif",
      url: "https://www.linkedin.com/in/lojayn-elkashif-4b3200312/",
      icon: "linkedin",
      group: "social",
    },
    {
      label: "Email",
      handle: "lojaynk@gmail.com",
      url: "mailto:lojaynk@gmail.com",
      icon: "mail",
      group: "social",
    },
    {
      label: "Codeforces",
      handle: "lojayn_khaled",
      url: "https://codeforces.com/profile/lojayn_khaled",
      icon: "codeforces",
      group: "cp",
    },
    {
      label: "LeetCode",
      handle: "u/lojayn",
      url: "https://leetcode.com/u/lojayn/",
      icon: "leetcode",
      group: "cp",
    },
  ] satisfies SocialLink[],

  /**
   * Real projects from Lojayn's resume.
   * TODO: Replace each `githubUrl` with the direct repository URL when ready.
   */
  projects: [
    {
      slug: "testly",
      title: "Testly",
      tagline: "AI-powered automated API testing platform with multi-agent test generation.",
      description:
        "Won 2nd place in the Software Testing Day Competition (4th Edition, 2026) organized by ITIDA, Egypt. Turns user stories and OpenAPI specs into executable functional and integration test cases.",
      longDescription: [
        "Testly streamlines API QA by analyzing user stories alongside OpenAPI specifications to identify relevant endpoints automatically and generate executable test suites.",
        "I built the React 19 + TypeScript frontend (project dashboard, team management, and test execution history) as well as the API dependency-based endpoint selection module.",
        "Under the hood, CrewAI-powered Functional & Integration testing agents pull semantic API docs from a pgvector RAG pipeline, paired with a Groq + Redis-backed AI chatbot assistant.",
      ],
      highlights: [
        "Won 2nd place in the Software Testing Day Competition (4th Edition, 2026) organized by ITIDA, Egypt",
        "Built the React/TypeScript frontend for project dashboard, team management, and test execution history",
        "Created the API selection module that identifies relevant endpoints for user story testing via dependency analysis",
        "Developed Functional & Integration testing agents using CrewAI backed by a pgvector RAG pipeline",
        "Integrated an AI chatbot assistant using Groq API with Redis-based conversation memory",
      ],
      metrics: [
        { label: "Competition", value: "2nd Place" },
        { label: "Agents", value: "CrewAI + RAG" },
        { label: "Memory", value: "Redis + Groq" },
      ],
      tech: [
        "React 19",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "FastAPI",
        "Redis",
        "CrewAI",
        "pgvector",
        "Gemini",
        "Mistral",
      ],
      category: "AI & Testing",
      year: "2026",
      award: "2nd Place · ITIDA 2026",
      role: "Frontend & AI Pipeline Developer",
      // TODO: Replace with exact Testly repository URL
      githubUrl: "https://github.com/lojayn2004",
      artwork: "testly",
      featured: true,
    },
    {
      slug: "donation-hub",
      title: "DonationHub",
      tagline: "Clean Architecture donation management platform built with Vertical Slices.",
      description:
        "A modular ASP.NET Core backend modeling rich domain invariants, CQRS with MediatR, EF Core soft-delete interceptors, and hardened JWT identity with hashed refresh-token rotation.",
      longDescription: [
        "DonationHub is an ongoing exploration into maintainable enterprise architecture in .NET, structured around Clean Architecture and Vertical Slices so each feature stays cohesive and easy to reason about.",
        "The domain layer encapsulates business invariants and value objects directly, while EF Core Fluent API configurations and a custom soft-delete interceptor handle persistence cleanly.",
        "Its Identity module enforces JWT access tokens, hashed refresh-token rotation, role-based authorization, and deterministic admin seeding, documented interactively with Scalar.",
      ],
      highlights: [
        "Architected a Clean Architecture solution (Vertical Slices) with a rich domain model, encapsulated invariants, and value objects",
        "Implemented EF Core persistence with Fluent API configurations and a soft-delete interceptor",
        "Built a secure Identity module with JWT access tokens, hashed refresh-token rotation, RBAC, and admin seeding",
        "Documented endpoints with Scalar and structured application flows with CQRS & MediatR",
      ],
      metrics: [
        { label: "Architecture", value: "Vertical Slices" },
        { label: "Auth", value: "JWT + Rotation" },
        { label: "Status", value: "In Progress" },
      ],
      tech: [
        "ASP.NET Core",
        "ASP.NET Identity",
        "CQRS",
        "MediatR",
        "EF Core",
        "JWT",
        "Scalar",
      ],
      category: "Backend",
      year: "2026",
      status: "In Progress",
      role: "Backend Architect & Developer",
      // TODO: Replace with exact DonationHub repository URL
      githubUrl: "https://github.com/lojayn2004",
      artwork: "donation",
      featured: true,
    },
    {
      slug: "ecommerce-api",
      title: "Ecommerce API",
      tagline: "Production-style .NET backend with Stripe payments and Redis caching.",
      description:
        "RESTful e-commerce API built with C# and ASP.NET Core covering JWT authentication, product catalog filtering, basket management, order processing, and Stripe checkout.",
      longDescription: [
        "Built to practice real-world e-commerce backend workflows end-to-end using C#, ASP.NET Core, Entity Framework Core, and PostgreSQL.",
        "Redis caches high-read product responses and manages fast basket state, keeping catalog queries crisp while PostgreSQL handles durable order and payment records.",
        "Integrates Stripe payment processing alongside JWT-protected endpoints so customers can authenticate, manage baskets, and complete orders securely.",
      ],
      highlights: [
        "Implemented JWT authentication and authorization across protected account and order routes",
        "Built product catalog, shopping basket logic, and end-to-end order processing",
        "Integrated Stripe payments for checkout handling and Redis caching for fast catalog/basket reads",
        "Backed by PostgreSQL with Entity Framework Core migrations and clean relational modeling",
      ],
      metrics: [
        { label: "Stack", value: "C# · .NET" },
        { label: "Payments", value: "Stripe" },
        { label: "Cache", value: "Redis" },
      ],
      tech: ["C#", "ASP.NET Core", "PostgreSQL", "Redis", "EF Core", "Stripe"],
      category: "Backend",
      year: "2025",
      role: "Backend Developer",
      // TODO: Replace with exact Ecommerce API repository URL
      githubUrl: "https://github.com/lojayn2004",
      artwork: "ecommerce",
      featured: true,
    },
  ] satisfies Project[],

  /** Vertical timeline — experience + education */
  experience: [
    {
      id: "samsung-ai",
      type: "work",
      role: "AI Intern",
      organization: "Samsung",
      location: "Egypt",
      period: "Aug 2025 — Nov 2025",
      summary:
        "Worked on applied machine learning pipelines and interactive reporting dashboards for internal projects.",
      highlights: [
        "Built data preprocessing pipelines and machine learning models for internal projects.",
        "Created interactive dashboards using Power BI for clear data visualization and stakeholder insights.",
      ],
      tech: ["Python", "Power BI", "Machine Learning"],
    },
    {
      id: "pylon-swe",
      type: "work",
      role: "Software Engineering Intern",
      organization: "Pylon",
      location: "Egypt",
      period: "July 2025",
      summary:
        "Developed and tested internal REST APIs using ASP.NET, Entity Framework, and SQL Server.",
      highlights: [
        "Developed internal REST APIs using ASP.NET with Entity Framework and wrote NUnit tests.",
        "Documented APIs using Swagger/OpenAPI and validated endpoints with Postman.",
      ],
      tech: ["C#", ".NET", "Entity Framework", "SQL Server", "NUnit", "Postman"],
    },
    {
      id: "cairo-university",
      type: "education",
      role: "B.S. in Computer Science",
      organization: "Faculty of Computers & Artificial Intelligence, Cairo University",
      location: "Cairo, Egypt",
      period: "Sept 2022 — June 2026",
      summary:
        "GPA: 3.94 / 4.0 — Ranked 1st in the CS Department and 1st across Cairo University.",
      highlights: [
        "Relevant coursework: Data Structures & Algorithms, Software Engineering, Database Systems, Operating Systems, Software Testing, Problem Solving.",
        "Active in competitive programming on Codeforces (lojayn_khaled) and LeetCode (lojayn).",
      ],
      tech: ["C++", "C#", "Python", "Algorithms", "Databases", "Testing"],
    },
  ] satisfies ExperienceItem[],
} as const;

export type PortfolioData = typeof portfolio;
