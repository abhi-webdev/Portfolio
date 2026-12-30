"use client";

import { motion, useReducedMotion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { TechnologyBadge } from "@/components/ui/badge";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button";
import type { AdditionalProjectItem } from "@/types/project";

interface ProjectCardProps {
  project: AdditionalProjectItem;
}

/**
 * Compact white project card for verified additional GitHub projects.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.2 }}
      className="border-border bg-surface hover:border-primary flex h-full flex-col justify-between rounded-3xl border p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
    >
      <div>
        <span className="text-primary-text dark:text-primary font-mono text-[11px] font-semibold">
          {project.categoryLabel}
        </span>
        <h4 className="font-heading text-foreground mt-2 text-xl font-bold">
          {project.title}
        </h4>
        <p className="text-foreground-secondary mt-2.5 text-sm leading-relaxed">
          {project.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <TechnologyBadge key={tech} name={tech} />
          ))}
        </div>
      </div>

      <div className="border-border mt-6 flex flex-wrap items-center gap-2.5 border-t pt-4">
        <ButtonLink href={project.githubUrl} external variant="dark" size="sm">
          <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
          GitHub
        </ButtonLink>

        {project.liveUrl && (
          <ButtonLink href={project.liveUrl} external variant="outline" size="sm">
            Live Demo
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </ButtonLink>
        )}
      </div>
    </motion.article>
  );
}
