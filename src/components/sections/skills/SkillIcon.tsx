import {
  Bot,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Network,
  Server,
  Smartphone,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/brand-icons";

interface SkillIconProps {
  iconKey: string;
  className?: string;
}

/**
 * Consistent local vector icon mapper (zero external image requests).
 */
export function SkillIcon({ iconKey, className = "h-5 w-5" }: SkillIconProps) {
  const props = { className, "aria-hidden": true as const };

  switch (iconKey) {
    case "github":
      return <GitHubIcon {...props} />;
    case "git":
      return <GitBranch {...props} />;
    case "javascript":
    case "typescript":
    case "braces":
      return <Braces {...props} />;
    case "java":
    case "python":
      return <FileCode2 {...props} />;
    case "react":
    case "nextjs":
    case "tailwind":
    case "layers":
    case "rag":
    case "embeddings":
      return <Layers {...props} />;
    case "nodejs":
    case "express":
    case "fastapi":
    case "server":
      return <Server {...props} />;
    case "laravel":
      return <Code2 {...props} />;
    case "workflow":
    case "postman":
    case "langchain":
    case "langgraph":
      return <Workflow {...props} />;
    case "mongodb":
    case "mysql":
    case "postgresql":
    case "prisma":
    case "database":
      return <Database {...props} />;
    case "azure":
    case "cloud":
      return <Cloud {...props} />;
    case "vercel":
    case "globe":
      return <Globe {...props} />;
    case "network":
      return <Network {...props} />;
    case "smartphone":
      return <Smartphone {...props} />;
    case "sparkles":
      return <Sparkles {...props} />;
    case "bot":
      return <Bot {...props} />;
    case "cpu":
      return <Cpu {...props} />;
    case "terminal":
      return <Terminal {...props} />;
    default:
      return <Code2 {...props} />;
  }
}
