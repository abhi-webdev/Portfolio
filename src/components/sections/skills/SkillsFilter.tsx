"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Sparkles } from "lucide-react";
import { SkillCard } from "@/components/sections/skills/SkillCard";
import { Button } from "@/components/ui/button";
import { skillFilterTabs, skillsData } from "@/data/skills";
import { cn } from "@/lib/utils";
import type { SkillFilterId } from "@/types/portfolio";

interface SkillsFilterProps {
  initialFilter?: SkillFilterId;
  compactLimit?: number;
}

/**
 * Pill-shaped category filters with rich-black active state, prominent Generative AI highlight,
 * and animated Show More / Show Less toggle.
 */
export function SkillsFilter({
  initialFilter = "all",
  compactLimit = 12,
}: SkillsFilterProps) {
  const [activeFilter, setActiveFilter] = useState<SkillFilterId>(initialFilter);
  const [showAll, setShowAll] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const filteredSkills = useMemo(() => {
    if (activeFilter === "all") return skillsData;
    return skillsData.filter((skill) => skill.filterKey === activeFilter);
  }, [activeFilter]);

  const shouldCollapse =
    activeFilter === "all" && !showAll && filteredSkills.length > compactLimit;

  const visibleSkills = shouldCollapse
    ? filteredSkills.slice(0, compactLimit)
    : filteredSkills;

  return (
    <div>
      {/* Pill Category Filters */}
      <div
        role="tablist"
        aria-label="Filter skills by category"
        className="mb-8 flex flex-wrap gap-2.5"
      >
        {skillFilterTabs.map((tab) => {
          const isSelected = activeFilter === tab.id;
          const isGenAI = tab.id === "generative-ai";

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setActiveFilter(tab.id);
                setShowAll(false);
              }}
              className={cn(
                "relative inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 py-2 font-mono text-xs font-semibold transition-colors",
                isSelected
                  ? "border-surface-dark bg-surface-dark text-[#F1F2E7] shadow-sm"
                  : isGenAI
                    ? "border-primary bg-primary/15 text-foreground hover:bg-primary/25"
                    : "border-border bg-surface text-foreground-secondary hover:border-primary hover:text-foreground"
              )}
            >
              {isGenAI && (
                <Sparkles
                  className={cn(
                    "h-3.5 w-3.5",
                    isSelected ? "text-primary" : "text-primary-text dark:text-primary"
                  )}
                  aria-hidden="true"
                />
              )}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Skills Grid */}
      <motion.div
        layout={!prefersReducedMotion}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {visibleSkills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Show More / Show Less Toggle */}
      {activeFilter === "all" && filteredSkills.length > compactLimit && (
        <div className="mt-8 flex justify-center">
          <Button
            variant="dark"
            size="md"
            aria-expanded={showAll}
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll
              ? "Show Fewer Technologies"
              : `Show All Technologies (${filteredSkills.length})`}
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform duration-200",
                showAll && "rotate-180"
              )}
              aria-hidden="true"
            />
          </Button>
        </div>
      )}
    </div>
  );
}
