"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Calendar, CheckCircle2, ExternalLink, X } from "lucide-react";
import { ProjectArchitecture } from "@/components/sections/projects/ProjectArchitecture";
import { ProjectGallery } from "@/components/sections/projects/ProjectGallery";
import { Badge, TechnologyBadge } from "@/components/ui/badge";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { Button, ButtonLink } from "@/components/ui/button";
import type { FeaturedProjectItem } from "@/types/project";

interface ProjectDetailsModalProps {
  project: FeaturedProjectItem | null;
  onClose: () => void;
}

/**
 * Accessible technical case study modal with Escape close, Tab focus trapping,
 * focus restoration, body scroll lock, interactive gallery, and architecture diagram.
 */
export function ProjectDetailsModal({ project, onClose }: ProjectDetailsModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousActive = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousActive?.focus?.();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-3 backdrop-blur-xs sm:p-5"
        >
          <motion.div
            ref={dialogRef}
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={{ duration: 0.24, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
            className="border-border bg-background relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border shadow-2xl"
          >
            {/* Header */}
            <div className="border-border bg-surface flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-7">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="orange">{project.number}</Badge>
                  <span className="text-primary-text dark:text-primary font-mono text-xs font-semibold">
                    {project.categoryLabel}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-heading text-foreground mt-1.5 text-xl font-extrabold sm:text-2xl"
                >
                  {project.title} — {project.subtitle}
                </h3>
              </div>

              <button
                type="button"
                autoFocus
                onClick={onClose}
                aria-label="Close project details"
                className="border-border bg-surface-elevated text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Case Study Content */}
            <div className="flex-1 space-y-7 overflow-y-auto px-5 py-6 sm:px-7">
              {/* Role & Duration Meta */}
              <div className="text-foreground-secondary flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="border-border bg-surface rounded-full border px-3.5 py-1.5">
                  Role: <strong className="text-foreground">{project.role}</strong>
                </span>
                {project.duration && (
                  <span className="border-border bg-surface inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5">
                    <Calendar
                      className="text-primary-text dark:text-primary h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    {project.duration}
                  </span>
                )}
                {project.highlights.map((item) => (
                  <span
                    key={item}
                    className="bg-surface-dark text-primary rounded-full px-3.5 py-1.5"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Interactive Screenshot Gallery */}
              <ProjectGallery
                projectTitle={project.title}
                screenshots={project.screenshots}
              />

              {/* Overview, Problem & Solution */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="border-border bg-surface rounded-3xl border p-5">
                  <p className="text-primary-text dark:text-primary font-mono text-xs font-semibold tracking-wider uppercase">
                    Problem Statement
                  </p>
                  <p className="text-foreground-secondary mt-2 text-sm leading-relaxed">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="border-border bg-surface rounded-3xl border p-5">
                  <p className="text-primary-text dark:text-primary font-mono text-xs font-semibold tracking-wider uppercase">
                    Proposed Solution
                  </p>
                  <p className="text-foreground-secondary mt-2 text-sm leading-relaxed">
                    {project.solutionSummary}
                  </p>
                </div>
              </div>

              {/* Technical Architecture Diagram */}
              <ProjectArchitecture
                title={project.architectureTitle}
                subtitle={project.architectureSubtitle}
                nodes={project.architectureNodes}
                supporting={project.architectureSupporting}
              />

              {/* Key Features & Tech Stack */}
              <div className="grid gap-6 md:grid-cols-12">
                <div className="border-border bg-surface rounded-3xl border p-5 md:col-span-7">
                  <h4 className="font-heading text-foreground text-base font-bold">
                    Key Implemented Features
                  </h4>
                  <ul className="text-foreground-secondary mt-3 space-y-2.5 text-sm">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="text-primary-text dark:text-primary mt-0.5 h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-border bg-surface rounded-3xl border p-5 md:col-span-5">
                  <h4 className="font-heading text-foreground text-base font-bold">
                    Technology Stack
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <TechnologyBadge key={tech} name={tech} />
                    ))}
                  </div>
                  {project.confirmationNote && (
                    <p className="border-border bg-surface-elevated text-muted mt-4 rounded-xl border p-3 font-mono text-[11px]">
                      {project.confirmationNote}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-border bg-surface flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4 sm:px-7">
              <div className="flex flex-wrap gap-2.5">
                <ButtonLink href={project.githubUrl} external variant="dark" size="sm">
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                  GitHub Repository
                </ButtonLink>

                {project.liveUrl && (
                  <ButtonLink href={project.liveUrl} external variant="primary" size="sm">
                    Open Live Demo
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </ButtonLink>
                )}
              </div>

              <Button variant="outline" size="sm" onClick={onClose}>
                Close
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
