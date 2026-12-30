"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { Container } from "@/components/layout/container";
import { AnimatedLink } from "@/components/ui/animated-link";
import { DecorativeStar } from "@/components/ui/decorative";
import { SocialLinks } from "@/components/ui/social-links";
import { footerNavItems } from "@/data/navigation";
import { profileData } from "@/data/profile";

/**
 * Compact rich-black editorial footer with closing headline, AK monogram,
 * anchor navigation, verified socials, and back-to-top interaction.
 */
export function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setYear(new Date().getFullYear());
  }, []);

  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="bg-surface-dark relative mt-auto overflow-hidden border-t border-white/10 text-[#F1F2E7]">
      <DecorativeStar className="text-primary/35 pointer-events-none absolute top-10 right-10 hidden h-8 w-8 md:block" />

      <Container size="wide" className="py-12 sm:py-14">
        {/* Editorial Closing Headline */}
        <div className="mb-10 border-b border-white/10 pb-8">
          <p className="text-primary font-mono text-xs font-semibold tracking-widest uppercase">
            Open for Opportunities &amp; Collaborations
          </p>
          <h2 className="font-heading mt-2 text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight font-extrabold tracking-tight text-[#F1F2E7]">
            Good Ideas Deserve <span className="text-primary">Great Execution.</span>
          </h2>
        </div>

        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Brand */}
          <div className="space-y-3 md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="bg-primary font-heading text-primary-foreground inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-extrabold">
                {profileData.initials}
              </span>
              <div>
                <span className="font-heading block text-base font-bold text-[#F1F2E7]">
                  {profileData.name}
                </span>
                <span className="text-primary block font-mono text-[11px]">
                  {profileData.primaryTitle}
                </span>
              </div>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-[#D4D1C5]">
              Building AI-powered applications, RAG systems, agentic workflows, and modern
              full-stack web software.
            </p>

            <SocialLinks size="sm" tone="light" className="pt-1" />
          </div>

          {/* Quick Anchor Navigation */}
          <div className="md:col-span-7">
            <p className="text-primary mb-4 font-mono text-xs font-semibold tracking-wider uppercase">
              Quick Navigation
            </p>
            <nav aria-label="Footer navigation">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3">
                {footerNavItems.map((item) => (
                  <li key={item.href}>
                    <AnimatedLink
                      href={item.href}
                      className="text-[#D4D1C5] hover:text-[#F1F2E7]"
                    >
                      {item.label}
                    </AnimatedLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#A9A496]">
            © {year} {profileData.name}. Designed with creativity. Built with code.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Scroll back to top"
            className="hover:border-primary hover:bg-primary hover:text-primary-foreground inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-4 py-1.5 font-mono text-xs text-[#F1F2E7] transition-colors"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </Container>
    </footer>
  );
}
