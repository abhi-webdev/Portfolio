import type { SkillFilterId, SkillItem } from "@/types/portfolio";

export const skillFilterTabs: { id: SkillFilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "languages", label: "Languages" },
  { id: "generative-ai", label: "Generative AI" },
  { id: "full-stack", label: "Full Stack" },
  { id: "databases", label: "Databases" },
  { id: "automation-cloud", label: "Automation & Cloud" },
];

export const skillsData: SkillItem[] = [
  // Programming Languages
  {
    id: "javascript",
    name: "JavaScript",
    category: "Programming Languages",
    filterKey: "languages",
    description: "Dynamic full-stack web engineering across React, Node.js, and Express.",
    iconKey: "javascript",
  },
  {
    id: "python",
    name: "Python",
    category: "Programming Languages",
    filterKey: "languages",
    description:
      "AI pipelines, FastAPI services, LangChain, and LangGraph orchestration.",
    iconKey: "python",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Programming Languages",
    filterKey: "languages",
    description: "Strict type safety across Next.js frontends, SDKs, and API contracts.",
    iconKey: "typescript",
  },
  {
    id: "java",
    name: "Java",
    category: "Programming Languages",
    filterKey: "languages",
    description:
      "Object-oriented programming, backend foundations, and core software engineering.",
    iconKey: "java",
  },

  // Generative AI & Agentic AI
  {
    id: "langchain",
    name: "LangChain",
    category: "Generative AI & Agentic AI",
    filterKey: "generative-ai",
    description:
      "Composing LLM chains, retrievers, structured outputs, and document workflows.",
    iconKey: "langchain",
    featured: true,
  },
  {
    id: "langgraph",
    name: "LangGraph",
    category: "Generative AI & Agentic AI",
    filterKey: "generative-ai",
    description:
      "Stateful multi-step agentic workflows, branching logic, and tool execution.",
    iconKey: "langgraph",
    featured: true,
  },
  {
    id: "huggingface",
    name: "Hugging Face",
    category: "Generative AI & Agentic AI",
    filterKey: "generative-ai",
    description: "Open-weight model ecosystems, transformers, and inference tooling.",
    iconKey: "sparkles",
  },
  {
    id: "rag",
    name: "RAG",
    category: "Generative AI & Agentic AI",
    filterKey: "generative-ai",
    description:
      "Retrieval-Augmented Generation pipelines grounded in verified knowledge sources.",
    iconKey: "rag",
    featured: true,
  },
  {
    id: "embeddings",
    name: "Embeddings",
    category: "Generative AI & Agentic AI",
    filterKey: "generative-ai",
    description:
      "Dense vector representations for semantic similarity search and chunk retrieval.",
    iconKey: "embeddings",
  },
  {
    id: "ai-agents",
    name: "AI Agents",
    category: "Generative AI & Agentic AI",
    filterKey: "generative-ai",
    description:
      "Autonomous tool-using agents for coding, research, and task automation.",
    iconKey: "bot",
    featured: true,
  },
  {
    id: "mcp",
    name: "MCP",
    category: "Generative AI & Agentic AI",
    filterKey: "generative-ai",
    description:
      "Model Context Protocol integrations connecting agents to tools and data.",
    iconKey: "workflow",
  },
  {
    id: "prompt-engineering",
    name: "Prompt Engineering",
    category: "Generative AI & Agentic AI",
    filterKey: "generative-ai",
    description:
      "Structured system prompting, few-shot patterns, and reliable output formatting.",
    iconKey: "terminal",
  },
  {
    id: "context-engineering",
    name: "Context Engineering",
    category: "Generative AI & Agentic AI",
    filterKey: "generative-ai",
    description:
      "Curating retrieval windows, citations, and memory state for accurate LLM answers.",
    iconKey: "layers",
  },
  {
    id: "openai-sdk",
    name: "OpenAI SDK",
    category: "Generative AI & Agentic AI",
    filterKey: "generative-ai",
    description:
      "Chat completions, embeddings, and streaming AI responses in production apps.",
    iconKey: "cpu",
  },
  {
    id: "google-genai-sdk",
    name: "Google Gen AI SDK",
    category: "Generative AI & Agentic AI",
    filterKey: "generative-ai",
    description: "Gemini model integration for multimodal and code-generation workflows.",
    iconKey: "sparkles",
  },

  // Full Stack Development
  {
    id: "nextjs",
    name: "Next.js",
    category: "Full Stack Development",
    filterKey: "full-stack",
    description:
      "App Router, Server Components, SSR/SSG, and full-stack web applications.",
    iconKey: "nextjs",
  },
  {
    id: "reactjs",
    name: "React.js",
    category: "Full Stack Development",
    filterKey: "full-stack",
    description:
      "Interactive component interfaces, state flows, and dynamic AI frontends.",
    iconKey: "react",
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Full Stack Development",
    filterKey: "full-stack",
    description: "Scalable JavaScript runtime for APIs, ingestion workers, and services.",
    iconKey: "nodejs",
  },
  {
    id: "expressjs",
    name: "Express.js",
    category: "Full Stack Development",
    filterKey: "full-stack",
    description: "RESTful routing, middleware, authentication, and backend endpoints.",
    iconKey: "express",
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "Full Stack Development",
    filterKey: "full-stack",
    description: "High-performance Python APIs with async execution and OpenAPI schemas.",
    iconKey: "fastapi",
  },
  {
    id: "pydantic",
    name: "Pydantic",
    category: "Full Stack Development",
    filterKey: "full-stack",
    description:
      "Runtime data validation and strict schema parsing for Python & AI apps.",
    iconKey: "braces",
  },
  {
    id: "laravel",
    name: "Laravel",
    category: "Full Stack Development",
    filterKey: "full-stack",
    description:
      "Structured PHP MVC web apps with Blade templating and database migrations.",
    iconKey: "laravel",
  },
  {
    id: "tailwind-css",
    name: "Tailwind CSS",
    category: "Full Stack Development",
    filterKey: "full-stack",
    description: "Utility-first design systems, custom tokens, and responsive UI craft.",
    iconKey: "tailwind",
  },
  {
    id: "rest-apis",
    name: "REST APIs",
    category: "Full Stack Development",
    filterKey: "full-stack",
    description:
      "Clean resource endpoints, validation, rate limiting, and client integrations.",
    iconKey: "workflow",
  },
  {
    id: "react-native",
    name: "React Native",
    category: "Full Stack Development",
    filterKey: "full-stack",
    description:
      "Cross-platform Android/mobile apps connected to shared AI & REST backends.",
    iconKey: "smartphone",
  },

  // Databases & ORM
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "Databases & ORM",
    filterKey: "databases",
    description:
      "Reliable relational data modeling, joins, and structured application state.",
    iconKey: "postgresql",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "Databases & ORM",
    filterKey: "databases",
    description:
      "Flexible document persistence for Node.js and Express web applications.",
    iconKey: "mongodb",
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "Databases & ORM",
    filterKey: "databases",
    description: "Relational schemas and transactional SQL queries for web software.",
    iconKey: "mysql",
  },
  {
    id: "redis",
    name: "Redis",
    category: "Databases & ORM",
    filterKey: "databases",
    description: "In-memory caching, rate limiting, and fast session/state lookups.",
    iconKey: "database",
  },
  {
    id: "qdrant",
    name: "Qdrant",
    category: "Databases & ORM",
    filterKey: "databases",
    description:
      "Vector database for dynamic collections, filtering, and semantic RAG search.",
    iconKey: "database",
  },
  {
    id: "pgvector",
    name: "pgvector",
    category: "Databases & ORM",
    filterKey: "databases",
    description: "Vector similarity indexing directly inside PostgreSQL.",
    iconKey: "database",
  },
  {
    id: "neo4j",
    name: "Neo4j",
    category: "Databases & ORM",
    filterKey: "databases",
    description: "Graph database modeling for connected entities and knowledge graphs.",
    iconKey: "network",
  },
  {
    id: "prisma-orm",
    name: "Prisma ORM",
    category: "Databases & ORM",
    filterKey: "databases",
    description: "Type-safe database schema, migrations, and queries in TypeScript.",
    iconKey: "prisma",
  },

  // Automation & Cloud
  {
    id: "n8n",
    name: "n8n",
    category: "Automation & Cloud",
    filterKey: "automation-cloud",
    description: "Workflow automation connecting APIs, webhooks, and AI agent steps.",
    iconKey: "workflow",
  },
  {
    id: "docker",
    name: "Docker",
    category: "Automation & Cloud",
    filterKey: "automation-cloud",
    description: "Containerized local environments and reproducible service deployments.",
    iconKey: "server",
  },
  {
    id: "microsoft-azure",
    name: "Microsoft Azure",
    category: "Automation & Cloud",
    filterKey: "automation-cloud",
    description:
      "AZ-900 certified foundation across core cloud services, security, and cost.",
    iconKey: "azure",
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "Automation & Cloud",
    filterKey: "automation-cloud",
    description: "Production deployments and preview environments for Next.js apps.",
    iconKey: "globe",
  },
  {
    id: "render",
    name: "Render",
    category: "Automation & Cloud",
    filterKey: "automation-cloud",
    description: "Managed cloud hosting for Python, Node.js, and backend API services.",
    iconKey: "cloud",
  },
  {
    id: "git",
    name: "Git",
    category: "Automation & Cloud",
    filterKey: "automation-cloud",
    description:
      "Version control, branching workflows, and collaborative source history.",
    iconKey: "git",
  },
  {
    id: "github",
    name: "GitHub",
    category: "Automation & Cloud",
    filterKey: "automation-cloud",
    description:
      "Repository hosting, pull requests, and open-source project collaboration.",
    iconKey: "github",
  },
  {
    id: "postman",
    name: "Postman",
    category: "Automation & Cloud",
    filterKey: "automation-cloud",
    description: "API endpoint verification, payload testing, and collection workflows.",
    iconKey: "postman",
  },
];
