"use client";

import { motion, useReducedMotion } from "motion/react";
import { SkillIcon } from "@/components/sections/skills/SkillIcon";
import { Tooltip } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import type { SkillItem } from "@/types/portfolio";

interface SkillCardProps {
  skill: SkillItem;
}

/**
 * White rounded technology card with black typography, orange hover accents,
 * and accessible category tooltip (no arbitrary percentages).
 */
export function SkillCard({ skill }: SkillCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn(
        "group bg-surface hover:border-primary relative flex flex-col justify-between rounded-3xl border p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md",
        skill.featured ? "border-primary/45" : "border-border"
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="bg-primary/15 text-primary-text group-hover:bg-primary group-hover:text-primary-foreground dark:text-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition-colors duration-200">
              <SkillIcon iconKey={skill.iconKey} />
            </div>
            <div>
              <h3 className="font-heading text-foreground text-base font-bold">
                {skill.name}
              </h3>
              <p className="text-muted font-mono text-[11px]">{skill.category}</p>
            </div>
          </div>

          {skill.featured && (
            <Tooltip content="Core AI & Agentic Focus">
              <span className="bg-primary text-primary-foreground rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold">
                AI Core
              </span>
            </Tooltip>
          )}
        </div>

        <p className="text-foreground-secondary mt-3 text-sm leading-relaxed">
          {skill.description}
        </p>
      </div>
    </motion.div>
  );
}
