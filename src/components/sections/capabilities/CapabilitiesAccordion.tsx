"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { TechnologyBadge } from "@/components/ui/badge";
import { DecorativeStar } from "@/components/ui/decorative";
import { capabilitiesData } from "@/data/capabilities";
import { cn } from "@/lib/utils";

/**
 * Expandable capability rows inspired by editorial cream/black/orange reference:
 * white rounded cards when collapsed, rich-black with orange highlights when expanded.
 */
export function CapabilitiesAccordion() {
  const [expandedId, setExpandedId] = useState<string | null>(
    capabilitiesData[0]?.id ?? null
  );
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3.5">
      {capabilitiesData.map((item) => {
        const isOpen = expandedId === item.id;

        return (
          <div
            key={item.id}
            className={cn(
              "relative overflow-hidden rounded-[1.75rem] border transition-colors duration-300",
              isOpen
                ? "border-surface-dark bg-surface-dark text-[#F1F2E7] shadow-xl"
                : "border-border bg-surface text-foreground hover:border-primary"
            )}
          >
            {isOpen && (
              <DecorativeStar className="text-primary/40 pointer-events-none absolute top-6 right-16 hidden h-6 w-6 sm:block" />
            )}

            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`capability-panel-${item.id}`}
              onClick={() => toggleItem(item.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-8 sm:py-6"
            >
              <div className="flex items-center gap-4 sm:gap-6">
                <span
                  className={cn(
                    "font-mono text-sm font-bold sm:text-base",
                    isOpen ? "text-primary" : "text-primary-text dark:text-primary"
                  )}
                >
                  {item.number}.
                </span>
                <span className="font-heading text-lg font-bold tracking-tight sm:text-2xl">
                  {item.title}
                </span>
              </div>

              <span
                aria-hidden="true"
                className={cn(
                  "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-200",
                  isOpen
                    ? "bg-primary text-primary-foreground"
                    : "bg-primary/15 text-primary-text dark:text-primary"
                )}
              >
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`capability-panel-${item.id}`}
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }
                  }
                  animate={{ opacity: 1, height: "auto" }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-white/10 px-5 pt-4 pb-6 sm:px-8 sm:pb-7">
                    <p className="max-w-3xl text-sm leading-relaxed text-[#D4D1C5] sm:text-base">
                      {item.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <TechnologyBadge key={tech} name={tech} tone="dark" />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
