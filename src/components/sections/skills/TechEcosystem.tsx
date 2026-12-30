"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Bot,
  Cloud,
  Cpu,
  Database,
  Layers,
  Search,
  Server,
  Workflow,
} from "lucide-react";

const ecosystemNodes = [
  { id: "llms", label: "LLMs", detail: "OpenAI & Gemini", icon: Cpu },
  { id: "rag", label: "RAG", detail: "Qdrant & Embeddings", icon: Search },
  { id: "agents", label: "AI Agents", detail: "LangGraph & MCP", icon: Bot },
  { id: "frontend", label: "Frontend", detail: "Next.js & React", icon: Layers },
  { id: "backend", label: "Backend", detail: "FastAPI & Node.js", icon: Server },
  {
    id: "databases",
    label: "Databases",
    detail: "Postgres, Mongo, Neo4j",
    icon: Database,
  },
  { id: "cloud", label: "Cloud", detail: "Azure, Vercel, Docker", icon: Cloud },
  { id: "automation", label: "Automation", detail: "n8n & Workflows", icon: Workflow },
];

/**
 * Lightweight SVG + Motion AI & Full-Stack ecosystem visualization.
 */
export function TechEcosystem() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="border-border bg-surface relative overflow-hidden rounded-3xl border p-5 shadow-xs sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <span className="text-primary-text dark:text-primary font-mono text-xs font-semibold tracking-wider uppercase">
          AI Developer Ecosystem
        </span>
        <span className="text-muted font-mono text-xs">
          Intelligent Applications Architecture
        </span>
      </div>

      {/* Central Hub */}
      <div className="mb-5 flex justify-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="border-primary bg-surface-dark inline-flex items-center gap-3 rounded-full border-2 px-6 py-3 text-[#F1F2E7] shadow-md"
        >
          <span className="bg-primary h-2.5 w-2.5 rounded-full" />
          <span className="font-heading text-sm font-bold sm:text-base">
            Intelligent Applications
          </span>
        </motion.div>
      </div>

      {/* Decorative Animated Connector Bar (Desktop) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 28"
        className="mx-auto mb-4 hidden h-6 w-full max-w-4xl lg:block"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M 400 0 L 400 14 M 50 14 L 750 14 M 50 14 L 50 28 M 150 14 L 150 28 M 250 14 L 250 28 M 350 14 L 350 28 M 450 14 L 450 28 M 550 14 L 550 28 M 650 14 L 650 28 M 750 14 L 750 28"
          stroke="#FFAA00"
          strokeWidth="1.6"
          strokeDasharray="4 4"
          fill="none"
          initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.3 }}
          whileInView={{ pathLength: 1, opacity: 0.85 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        />
      </svg>

      {/* Connected Nodes */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {ecosystemNodes.map((node) => {
          const Icon = node.icon;
          return (
            <div
              key={node.id}
              className="border-border bg-surface-elevated hover:border-primary flex flex-col items-center rounded-2xl border p-3 text-center transition-colors"
            >
              <div className="bg-primary/15 text-primary-text dark:text-primary mb-2 flex h-8 w-8 items-center justify-center rounded-full">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="font-heading text-foreground text-xs font-bold">
                {node.label}
              </p>
              <p className="text-muted mt-0.5 font-mono text-[10px]">{node.detail}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
