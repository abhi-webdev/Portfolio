import type {
  AdditionalProjectItem,
  FeaturedProjectItem,
  ProjectFilterCategory,
} from "@/types/project";

export const projectFilterCategories: ProjectFilterCategory[] = [
  "All Projects",
  "Generative AI",
  "Agentic AI",
  "Full Stack",
  "Web Applications",
  "Mobile Applications",
];

export const featuredProjectsData: FeaturedProjectItem[] = [
  {
    slug: "sourcemind-ai",
    number: "01",
    title: "SourceMind AI",
    subtitle: "Full Stack RAG Knowledge Assistant",
    role: "Developer",
    duration: "November 2026 – December 2026",
    categoryLabel: "Generative AI · RAG · Full Stack",
    filterCategories: [
      "Generative AI",
      "Full Stack",
      "Web Applications",
      "Mobile Applications",
    ],
    shortDescription:
      "An intelligent knowledge assistant that enables context-aware conversations across web and Android platforms by retrieving relevant information from multiple knowledge sources.",
    problemStatement:
      "Information is often scattered across plain notes, PDF documents, web articles, and long YouTube videos, making it tedious to query and verify answers with exact source references.",
    solutionSummary:
      "Built a multi-platform Retrieval-Augmented Generation (RAG) system spanning Next.js Web and Expo Android clients, backed by an Express.js ingestion pipeline that extracts, deduplicates, chunks, embeds, and indexes content into Qdrant with PostgreSQL metadata tracking.",
    features: [
      "Full-stack RAG application supporting Web (Next.js) and Android (Expo).",
      "Automated ingestion of four source types: Text, PDF, Web, and YouTube.",
      "150-word timestamped chunks and source citations for video transcripts.",
      "Semantic search using OpenAI embeddings and Qdrant vector database.",
      "Content-hash deduplication and dynamic vector collections.",
      "Context-aware AI conversations grounded in retrieved sources.",
    ],
    technologies: [
      "Next.js",
      "Node.js",
      "Express.js",
      "Expo",
      "PostgreSQL",
      "Qdrant",
      "OpenAI API",
    ],
    highlights: [
      "Web & Android Platforms",
      "Four Supported Source Types",
      "150-Word Timestamped Chunks",
      "Source-Based AI Responses",
    ],
    architectureTitle: "SourceMind AI — RAG Ingestion & Retrieval Pipeline",
    architectureSubtitle:
      "Verified multi-source ingestion, embedding, and semantic retrieval flow from SourceMind-AI.",
    architectureNodes: [
      {
        id: "sources",
        label: "Text / PDF / Web / YouTube",
        detail: "Multi-source input",
        iconKey: "file",
      },
      {
        id: "processing",
        label: "Content Processing",
        detail: "Cheerio, PDF.js & Transcripts",
        iconKey: "cpu",
      },
      {
        id: "chunking",
        label: "Chunking",
        detail: "150-word chunks + hash dedup",
        iconKey: "layers",
      },
      {
        id: "embeddings",
        label: "OpenAI Embeddings",
        detail: "Vector representations",
        iconKey: "sparkles",
      },
      {
        id: "qdrant",
        label: "Qdrant Vector Database",
        detail: "Dynamic collections",
        iconKey: "database",
      },
      {
        id: "retrieval",
        label: "Semantic Retrieval",
        detail: "Top-k context match",
        iconKey: "search",
      },
      {
        id: "response",
        label: "AI Response with Citations",
        detail: "Grounded Web & Mobile chat",
        iconKey: "message",
      },
    ],
    architectureSupporting: [
      "Next.js Web App + Expo Android App",
      "Prisma + PostgreSQL Metadata Persistence",
      "Content-Hash Deduplication",
    ],
    screenshots: [
      {
        id: "sm-chat",
        title: "AI Conversation & Citations Interface",
        caption:
          "Context-aware RAG conversation view displaying grounded answers and clickable source citations.",
        alt: "SourceMind AI conversation interface placeholder (screenshot pending upload)",
      },
      {
        id: "sm-ingest",
        title: "Knowledge Source Ingestion",
        caption:
          "Multi-source upload and URL ingestion workspace supporting Text, PDF, Web, and YouTube sources.",
        alt: "SourceMind AI source ingestion placeholder (screenshot pending upload)",
      },
      {
        id: "sm-mobile",
        title: "Expo Android Mobile Screens",
        caption:
          "Cross-platform Expo React Native mobile experience connected to the shared RAG backend.",
        alt: "SourceMind AI Android app placeholder (screenshot pending upload)",
      },
    ],
    githubUrl: "https://github.com/abhi-webdev/SourceMind-AI",
    liveUrl: "https://source-mind-ai-theta.vercel.app/",
    verificationState: "verified",
  },
  {
    slug: "indx-ai",
    number: "02",
    title: "IndxAI",
    subtitle: "AI-Powered React App Generator",
    role: "Developer",
    categoryLabel: "Agentic AI · Generative AI · Full Stack",
    filterCategories: ["Agentic AI", "Generative AI", "Full Stack", "Web Applications"],
    shortDescription:
      "An AI-powered application generation platform that transforms natural language prompts into React applications through agentic coding workflows, real-time code editing and live previews.",
    problemStatement:
      "Going from an initial product idea to an interactive, multi-file React interface usually involves repetitive scaffolding, wiring, and manual iteration cycles.",
    solutionSummary:
      "Engineered a Next.js AI application builder pairing Gemini API generation and Cline SDK agentic coding workflows with an embedded Sandpack editor for real-time editing and live previews, backed by Clerk authentication, Prisma/Supabase persistence, and Arcjet rate limiting.",
    features: [
      "Natural language React application generation powered by Gemini API.",
      "Cline SDK integration for agentic coding workflows and autonomous improvements.",
      "Sandpack integration for real-time code editing and live application previews.",
      "Persistent chat history and image uploads for prompt context.",
      "Clerk user authentication, credit-based subscriptions, and Arcjet API rate limiting.",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "Gemini API",
      "Cline SDK",
      "Sandpack",
      "Prisma",
      "Supabase",
      "Clerk",
    ],
    highlights: [
      "Gemini + Cline SDK",
      "Live Sandpack Code & Preview",
      "Persistent Chat & Auth",
      "Credit & Rate-Limit Controls",
    ],
    architectureTitle: "IndxAI — Agentic Code Generation & Live Preview Flow",
    architectureSubtitle:
      "Verified workflow combining Gemini, Cline SDK, Sandpack, Clerk auth, and Prisma + Supabase.",
    architectureNodes: [
      {
        id: "prompt",
        label: "Natural Language Prompt",
        detail: "Text + optional image input",
        iconKey: "message",
      },
      {
        id: "gemini",
        label: "Gemini AI",
        detail: "@google/genai reasoning",
        iconKey: "sparkles",
      },
      {
        id: "agent",
        label: "Agentic Coding Workflow",
        detail: "Iterative planning & edits",
        iconKey: "bot",
      },
      {
        id: "cline",
        label: "Cline SDK",
        detail: "Autonomous code orchestration",
        iconKey: "cpu",
      },
      {
        id: "codegen",
        label: "React Code Generation",
        detail: "Multi-file component output",
        iconKey: "code",
      },
      {
        id: "sandpack",
        label: "Sandpack Code Editor",
        detail: "In-browser file editing",
        iconKey: "layers",
      },
      {
        id: "preview",
        label: "Live Application Preview",
        detail: "Instant interactive render",
        iconKey: "globe",
      },
    ],
    architectureSupporting: [
      "Clerk User Authentication",
      "Prisma + Supabase Persistent Conversations",
      "Credit Management & Arcjet API Rate Limiting",
    ],
    screenshots: [
      {
        id: "ix-prompt",
        title: "AI Prompt & Chat Workspace",
        caption:
          "Natural language prompt interface with persistent conversation history and image upload support.",
        alt: "IndxAI prompt interface placeholder (screenshot pending upload)",
      },
      {
        id: "ix-editor",
        title: "Sandpack Code Editor & Live Preview",
        caption:
          "Real-time generated React code alongside an interactive Sandpack browser preview.",
        alt: "IndxAI code editor and preview placeholder (screenshot pending upload)",
      },
      {
        id: "ix-credits",
        title: "Auth & Credit Management Flow",
        caption:
          "Authenticated workspace with Clerk user sessions, credit tracking, and rate limiting.",
        alt: "IndxAI auth and credits placeholder (screenshot pending upload)",
      },
    ],
    githubUrl: "https://github.com/abhi-webdev/ai-app-builder",
    liveUrl: "https://ai-app-builder-eta.vercel.app/",
    verificationState: "needs_confirmation",
    confirmationNote:
      "Project duration intentionally omitted pending chronological date confirmation; application screenshots pending upload.",
  },
];

export const additionalProjectsData: AdditionalProjectItem[] = [
  {
    slug: "quick-chat",
    title: "Quick Chat",
    categoryLabel: "Full Stack · Web Applications",
    filterCategories: ["Full Stack", "Web Applications"],
    shortDescription:
      "Real-time messaging and video calling web application built with Stream Chat & Video SDK, React, TanStack Query, Zustand, Express, and MongoDB.",
    technologies: ["React.js", "Express.js", "MongoDB", "Stream SDK", "Tailwind CSS"],
    githubUrl: "https://github.com/abhi-webdev/Quick-chat",
    liveUrl: "https://quick-chat-azure-phi.vercel.app/",
  },
  {
    slug: "job-portal",
    title: "Job Portal",
    categoryLabel: "Full Stack · Web Applications",
    filterCategories: ["Full Stack", "Web Applications"],
    shortDescription:
      "Full-stack recruitment platform featuring candidate/recruiter workflows, PDF resume parsing, JWT authentication, and analytics charts.",
    technologies: ["React.js", "Express.js", "MongoDB", "Recharts", "JWT"],
    githubUrl: "https://github.com/abhi-webdev/Job-portal",
  },
  {
    slug: "graph-agent-sdk",
    title: "Graph Agent SDK",
    categoryLabel: "Agentic AI",
    filterCategories: ["Agentic AI"],
    shortDescription:
      "Experimental backend exploration connecting agentic workflows with Neo4j graph database persistence.",
    technologies: ["JavaScript", "Node.js", "Neo4j"],
    githubUrl: "https://github.com/abhi-webdev/GRAPH_AGENT_SDK",
  },
];
