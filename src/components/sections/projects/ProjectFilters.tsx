"use client";

import { cn } from "@/lib/utils";
import type { ProjectFilterCategory } from "@/types/project";

interface ProjectFiltersProps {
  categories: ProjectFilterCategory[];
  activeCategory: ProjectFilterCategory;
  onSelect: (category: ProjectFilterCategory) => void;
}

/**
 * Pill-shaped project category filter bar rendering only non-empty categories.
 */
export function ProjectFilters({
  categories,
  activeCategory,
  onSelect,
}: ProjectFiltersProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter projects by category"
      className="flex flex-wrap gap-2"
    >
      {categories.map((category) => {
        const isSelected = activeCategory === category;

        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelect(category)}
            className={cn(
              "min-h-10 rounded-full border px-4 py-2 font-mono text-xs font-semibold transition-colors",
              isSelected
                ? "border-surface-dark bg-surface-dark text-primary shadow-xs"
                : "border-border bg-surface text-foreground-secondary hover:border-primary hover:text-foreground"
            )}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
