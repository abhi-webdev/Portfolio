"use client";

import Image from "next/image";
import { ExternalLink, ImageIcon, Layers } from "lucide-react";
import { ScrollReveal } from "@/components/motion/primitives";
import { Badge, TechnologyBadge } from "@/components/ui/badge";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { Button, ButtonLink, CircularArrowButton } from "@/components/ui/button";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { cn } from "@/lib/utils";
import type { FeaturedProjectItem } from "@/types/project";

interface FeaturedProjectProps {
  project: FeaturedProjectItem;
  reverse?: boolean;
  onSelect: (project: FeaturedProjectItem) => void;
}

/**
 * Large editorial featured project showcase alternating screenshot and content columns.
 */
export function FeaturedProject({
  project,
  reverse = false,
  onSelect,
}: FeaturedProjectProps) {
  const leadShot = project.screenshots[0];

  return (
    <ScrollReveal>
      <article className="border-border bg-surface hover:border-primary/80 grid items-center gap-8 rounded-[2rem] border p-5 shadow-xs transition-colors duration-300 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
        {/* Large Screenshot / Mockup Composition */}
        <div className={cn("lg:col-span-6", reverse ? "lg:order-2" : "lg:order-1")}>
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Open case study for ${project.title}`}
            className="group border-border bg-surface-dark focus-visible:outline-ring relative block w-full overflow-hidden rounded-3xl border text-left shadow-md transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {/* Browser Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="bg-primary h-2.5 w-2.5 rounded-full" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
              </div>
              <span className="font-mono text-[11px] text-[#D4D1C5]">
                {project.title}
              </span>
              <span className="text-primary font-mono text-[10px]">Case Study ↗</span>
            </div>

            <div className="bg-surface-dark-elevated relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden p-6">
              {leadShot?.src ? (
                <Image
                  src={leadShot.src}
                  alt={leadShot.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="relative flex max-w-sm flex-col items-center text-center transition-transform duration-300 group-hover:scale-[1.02]">
                  <div className="border-primary/40 bg-primary/15 text-primary mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border">
                    <ImageIcon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <span className="border-primary/40 bg-primary/15 text-primary rounded-full border px-3 py-0.5 font-mono text-[10px] font-semibold uppercase">
                    Application Preview Pending
                  </span>
                  <p className="font-heading mt-3 text-lg font-bold text-[#F1F2E7]">
                    {leadShot?.title ?? project.subtitle}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#D4D1C5]">
                    {leadShot?.caption}
                  </p>
                </div>
              )}
            </div>
          </button>
        </div>

        {/* Project Editorial Content */}
        <div
          className={cn(
            "flex flex-col justify-between lg:col-span-6",
            reverse ? "lg:order-1" : "lg:order-2"
          )}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="orange">{project.number}</Badge>
              <span className="text-primary-text dark:text-primary font-mono text-xs font-semibold">
                {project.categoryLabel}
              </span>
            </div>

            <h3 className="font-heading text-foreground mt-4 text-2xl font-extrabold tracking-tight sm:text-4xl">
              {project.title}
            </h3>
            <p className="font-heading text-foreground-secondary mt-1 text-base font-bold sm:text-lg">
              {project.subtitle}
            </p>

            <p className="text-foreground-secondary mt-4 text-sm leading-relaxed sm:text-base">
              {project.shortDescription}
            </p>

            {/* Technical Highlights */}
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {project.highlights.map((item) => (
                <div
                  key={item}
                  className="border-border bg-surface-elevated text-foreground flex items-center gap-2 rounded-2xl border px-3.5 py-2 font-mono text-xs font-medium"
                >
                  <Layers
                    className="text-primary-text dark:text-primary h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="truncate">{item}</span>
                </div>
              ))}
            </div>

            {/* Tech Stack */}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <TechnologyBadge key={tech} name={tech} />
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="border-border mt-7 flex flex-wrap items-center gap-3 border-t pt-6">
            <MagneticButton>
              <Button
                variant="primary"
                size="md"
                onClick={() => onSelect(project)}
                className="group pr-2 pl-5"
              >
                <span>View Project</span>
                <CircularArrowButton variant="dark" />
              </Button>
            </MagneticButton>

            <ButtonLink href={project.githubUrl} external variant="dark" size="md">
              <GitHubIcon className="h-4 w-4" aria-hidden="true" />
              GitHub
            </ButtonLink>

            {project.liveUrl && (
              <ButtonLink href={project.liveUrl} external variant="outline" size="md">
                Live Demo
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            )}
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}
