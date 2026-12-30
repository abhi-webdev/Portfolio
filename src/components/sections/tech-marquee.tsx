"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { DecorativeStar } from "@/components/ui/decorative";
import { profileData } from "@/data/profile";
import { cn } from "@/lib/utils";

/**
 * Full-width rich-black horizontal technology marquee with golden orange star separators
 * and accessible pause/play control.
 */
export function TechMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Core technologies marquee"
      className="bg-surface-dark relative w-full overflow-hidden border-y border-white/10 py-4 text-[#F1F2E7] sm:py-5"
    >
      <div className={cn("marquee-pause flex items-center", paused && "marquee-paused")}>
        <div className="animate-marquee flex w-max shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8">
          {profileData.marqueeItems.map((tech) => (
            <div key={tech} className="flex items-center gap-6 sm:gap-8">
              <span className="font-heading text-base font-bold tracking-wide whitespace-nowrap sm:text-lg">
                {tech}
              </span>
              <DecorativeStar className="text-primary h-4 w-4 shrink-0" />
            </div>
          ))}
          <div aria-hidden="true" className="flex items-center gap-6 sm:gap-8">
            {profileData.marqueeItems.map((tech) => (
              <div key={`dup-${tech}`} className="flex items-center gap-6 sm:gap-8">
                <span className="font-heading text-base font-bold tracking-wide whitespace-nowrap sm:text-lg">
                  {tech}
                </span>
                <DecorativeStar className="text-primary h-4 w-4 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Pause/Play Control */}
      <button
        type="button"
        onClick={() => setPaused((prev) => !prev)}
        aria-pressed={paused}
        aria-label={paused ? "Resume technology marquee" : "Pause technology marquee"}
        className="bg-surface-dark/95 hover:border-primary hover:text-primary absolute top-1/2 right-3 z-10 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 text-[#F1F2E7] transition-colors sm:right-5"
      >
        {paused ? (
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </section>
  );
}
