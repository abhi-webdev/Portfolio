"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { FeaturedProject } from "@/components/sections/projects/FeaturedProject";
import { ProjectCard } from "@/components/sections/projects/ProjectCard";
import { ProjectDetailsModal } from "@/components/sections/projects/ProjectDetailsModal";
import { ProjectFilters } from "@/components/sections/projects/ProjectFilters";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  additionalProjectsData,
  featuredProjectsData,
  projectFilterCategories,
} from "@/data/projects";
import type { FeaturedProjectItem, ProjectFilterCategory } from "@/types/project";

/**
 * Projects (#projects) section featuring SourceMind AI and IndxAI editorial showcases,
 * verified additional GitHub projects, category filtering, and case study modals.
 */
export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<FeaturedProjectItem | null>(
    null
  );
  const [activeCategory, setActiveCategory] =
    useState<ProjectFilterCategory>("All Projects");
  const prefersReducedMotion = useReducedMotion();

  const availableCategories = useMemo(() => {
    return projectFilterCategories.filter((category) => {
      if (category === "All Projects") return true;
      const inFeatured = featuredProjectsData.some((p) =>
        p.filterCategories.includes(category)
      );
      const inAdditional = additionalProjectsData.some((p) =>
        p.filterCategories.includes(category)
      );
      return inFeatured || inAdditional;
    });
  }, []);

  const filteredFeatured = useMemo(() => {
    if (activeCategory === "All Projects") return featuredProjectsData;
    return featuredProjectsData.filter((p) =>
      p.filterCategories.includes(activeCategory)
    );
  }, [activeCategory]);

  const filteredAdditional = useMemo(() => {
    if (activeCategory === "All Projects") return additionalProjectsData;
    return additionalProjectsData.filter((p) =>
      p.filterCategories.includes(activeCategory)
    );
  }, [activeCategory]);

  return (
    <Section id="projects" className="relative scroll-mt-24">
      <Container size="wide">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="SELECTED WORK"
            titlePrefix="Turning"
            titleHighlight="Ideas Into Reality."
            description="A collection of projects where artificial intelligence, modern web technologies and creative problem-solving come together."
          />

          <ProjectFilters
            categories={availableCategories}
            activeCategory={activeCategory}
            onSelect={setActiveCategory}
          />
        </div>

        {/* Primary Featured Projects */}
        {filteredFeatured.length > 0 && (
          <div className="space-y-8">
            {filteredFeatured.map((project, index) => (
              <FeaturedProject
                key={project.slug}
                project={project}
                reverse={index % 2 === 1}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        )}

        {/* Compact Additional Verified Projects */}
        {filteredAdditional.length > 0 && (
          <div className="mt-14">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-heading text-foreground text-xl font-bold sm:text-2xl">
                Other Verified Projects
              </h3>
              <span className="text-muted font-mono text-xs">
                Selected from public GitHub repositories
              </span>
            </div>

            <motion.div
              layout={!prefersReducedMotion}
              className="grid gap-5 md:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredAdditional.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </Container>

      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </Section>
  );
}
