import type { VerificationState } from "@/types/portfolio";

export type ProjectFilterCategory =
  | "All Projects"
  | "Generative AI"
  | "Agentic AI"
  | "Full Stack"
  | "Web Applications"
  | "Mobile Applications";

export interface ArchitectureNode {
  id: string;
  label: string;
  detail: string;
  iconKey: string;
}

export interface ProjectScreenshot {
  id: string;
  title: string;
  caption: string;
  src?: string;
  alt: string;
}

export interface FeaturedProjectItem {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  role: string;
  duration?: string;
  categoryLabel: string;
  filterCategories: Exclude<ProjectFilterCategory, "All Projects">[];
  shortDescription: string;
  problemStatement: string;
  solutionSummary: string;
  features: string[];
  technologies: string[];
  highlights: string[];
  architectureTitle: string;
  architectureSubtitle: string;
  architectureNodes: ArchitectureNode[];
  architectureSupporting?: string[];
  screenshots: ProjectScreenshot[];
  githubUrl: string;
  liveUrl?: string;
  verificationState: VerificationState;
  confirmationNote?: string;
}

export interface AdditionalProjectItem {
  slug: string;
  title: string;
  categoryLabel: string;
  filterCategories: Exclude<ProjectFilterCategory, "All Projects">[];
  shortDescription: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  screenshotUrl?: string;
}
