"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, ImageIcon, Maximize2, Minimize2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProjectScreenshot } from "@/types/project";

interface ProjectGalleryProps {
  projectTitle: string;
  screenshots: ProjectScreenshot[];
}

/**
 * Interactive screenshot gallery with previous/next controls, thumbnail navigation,
 * keyboard arrow support, full-screen toggle, and honest placeholder when images are pending.
 */
export function ProjectGallery({ projectTitle, screenshots }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const current = screenshots[activeIndex] ?? screenshots[0];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % screenshots.length);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [screenshots.length]);

  if (!current) return null;

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % screenshots.length);

  return (
    <div className="space-y-3">
      {/* Main Browser Mockup Frame */}
      <div
        className={cn(
          "border-border bg-surface-dark overflow-hidden rounded-3xl border text-[#F1F2E7] shadow-md transition-all",
          expanded ? "ring-primary ring-2" : ""
        )}
      >
        {/* Browser Chrome Bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="bg-primary h-2.5 w-2.5 rounded-full" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          </div>

          <span className="truncate px-3 font-mono text-[11px] text-[#D4D1C5]">
            {projectTitle} — {current.title}
          </span>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={expanded ? "Shrink preview" : "Expand preview"}
            className="hover:border-primary hover:text-primary inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-[#D4D1C5]"
          >
            {expanded ? (
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Viewport */}
        <div
          className={cn(
            "bg-surface-dark-elevated relative flex items-center justify-center transition-all",
            expanded ? "aspect-[16/10] sm:h-[420px]" : "aspect-[16/9]"
          )}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative flex h-full w-full items-center justify-center p-6"
            >
              {current.src ? (
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="flex max-w-md flex-col items-center text-center">
                  <div className="border-primary/40 bg-primary/15 text-primary mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border">
                    <ImageIcon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="border-primary/40 bg-primary/15 text-primary rounded-full border px-3 py-0.5 font-mono text-[10px] font-semibold uppercase">
                    Screenshot Pending Upload
                  </span>
                  <h5 className="font-heading mt-3 text-base font-bold text-[#F1F2E7] sm:text-lg">
                    {current.title}
                  </h5>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#D4D1C5] sm:text-sm">
                    {current.caption}
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {screenshots.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous screenshot"
                className="bg-surface-dark/90 hover:border-primary hover:text-primary absolute left-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#F1F2E7] transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next screenshot"
                className="bg-surface-dark/90 hover:border-primary hover:text-primary absolute right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#F1F2E7] transition-colors"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Thumbnail Strip */}
      {screenshots.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {screenshots.map((shot, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={shot.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors",
                  isActive
                    ? "border-surface-dark bg-surface-dark text-primary"
                    : "border-border bg-surface text-foreground-secondary hover:border-primary hover:text-foreground"
                )}
              >
                {idx + 1}. {shot.title}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
