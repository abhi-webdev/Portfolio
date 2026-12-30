import type { CapabilityItem } from "@/types/portfolio";

export const capabilitiesData: CapabilityItem[] = [
  {
    id: "generative-ai",
    number: "01",
    title: "Generative AI Development",
    description:
      "Building intelligent applications using large language models, modern AI frameworks and advanced prompt engineering techniques.",
    technologies: [
      "Python",
      "LangChain",
      "Hugging Face",
      "OpenAI SDK",
      "Google Gen AI SDK",
    ],
  },
  {
    id: "rag-knowledge",
    number: "02",
    title: "RAG & Knowledge Systems",
    description:
      "Developing retrieval-augmented generation systems that deliver context-aware responses using documents, web content and structured knowledge sources.",
    technologies: ["RAG", "Embeddings", "Qdrant", "pgvector", "LangChain"],
  },
  {
    id: "agentic-ai",
    number: "03",
    title: "Agentic AI & Automation",
    description:
      "Creating intelligent agent workflows that connect AI models, tools, APIs and automated processes.",
    technologies: ["LangGraph", "AI Agents", "MCP", "n8n", "Context Engineering"],
  },
  {
    id: "full-stack",
    number: "04",
    title: "Full Stack Web Development",
    description:
      "Building responsive, scalable and user-friendly web applications with modern frontend and backend technologies.",
    technologies: ["Next.js", "React.js", "Node.js", "Express.js", "FastAPI", "Laravel"],
  },
  {
    id: "backend-db",
    number: "05",
    title: "Backend & Database Development",
    description:
      "Developing structured backend systems, REST APIs, database integrations and reliable application workflows.",
    technologies: ["FastAPI", "Express.js", "PostgreSQL", "MongoDB", "MySQL", "Redis"],
  },
  {
    id: "mobile-dev",
    number: "06",
    title: "Mobile Application Development",
    description:
      "Building cross-platform mobile experiences and integrating mobile applications with modern backend services.",
    technologies: ["React Native", "Expo", "REST APIs"],
  },
];
