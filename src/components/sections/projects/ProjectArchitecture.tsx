"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  Bot,
  Code2,
  Cpu,
  Database,
  FileText,
  Globe,
  Layers,
  MessageSquare,
  Search,
  Sparkles,
} from "lucide-react";
import type { ArchitectureNode } from "@/types/project";

function NodeIcon({ iconKey }: { iconKey: string }) {
  const props = { className: "h-4 w-4", "aria-hidden": true as const };

  switch (iconKey) {
    case "file":
      return <FileText {...props} />;
    case "cpu":
      return <Cpu {...props} />;
    case "layers":
      return <Layers {...props} />;
    case "sparkles":
      return <Sparkles {...props} />;
    case "database":
      return <Database {...props} />;
    case "search":
      return <Search {...props} />;
    case "message":
      return <MessageSquare {...props} />;
    case "bot":
      return <Bot {...props} />;
    case "code":
      return <Code2 {...props} />;
    case "globe":
      return <Globe {...props} />;
    default:
      return <Cpu {...props} />;
  }
}

interface ProjectArchitectureProps {
  title: string;
  subtitle: string;
  nodes: ArchitectureNode[];
  supporting?: string[];
}

/**
 * Lightweight animated SVG/Motion architecture diagram with horizontal flow on desktop
 * and compact vertical flow on mobile devices.
 */
export function ProjectArchitecture({
  title,
  subtitle,
  nodes,
  supporting,
}: ProjectArchitectureProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="border-border bg-surface-elevated rounded-3xl border p-5 sm:p-6">
      <div className="mb-5">
        <p className="text-primary-text dark:text-primary font-mono text-[11px] font-semibold tracking-wider uppercase">
          System Architecture
        </p>
        <h4 className="font-heading text-foreground mt-1 text-lg font-bold">{title}</h4>
        <p className="text-foreground-secondary mt-1 text-xs sm:text-sm">{subtitle}</p>
      </div>

      {/* Responsive Pipeline Flow */}
      <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:flex-wrap lg:items-center lg:gap-2.5">
        {nodes.map((node, index) => (
          <div key={node.id} className="flex flex-col items-center gap-2 lg:flex-row">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="border-border bg-surface hover:border-primary flex w-full items-center gap-3 rounded-2xl border px-3.5 py-2.5 shadow-xs transition-colors lg:w-auto"
            >
              <span className="bg-primary/15 text-primary-text dark:text-primary flex h-8 w-8 shrink-0 items-center justify-center rounded-xl">
                <NodeIcon iconKey={node.iconKey} />
              </span>
              <div className="min-w-0">
                <p className="font-heading text-foreground text-xs font-bold">
                  {node.label}
                </p>
                <p className="text-muted font-mono text-[10px]">{node.detail}</p>
              </div>
            </motion.div>

            {index < nodes.length - 1 && (
              <span
                aria-hidden="true"
                className="text-primary-text dark:text-primary flex items-center justify-center"
              >
                <ArrowDown className="h-3.5 w-3.5 lg:hidden" />
                <ArrowRight className="hidden h-3.5 w-3.5 lg:block" />
              </span>
            )}
          </div>
        ))}
      </div>

      {supporting && supporting.length > 0 && (
        <div className="border-border mt-5 flex flex-wrap gap-2 border-t pt-4">
          {supporting.map((item) => (
            <span
              key={item}
              className="border-border bg-surface text-foreground-secondary rounded-full border px-3 py-1 font-mono text-[11px]"
            >
              {item}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
