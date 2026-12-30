"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useReducedMotion } from "motion/react";
import { FileText, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/container";
import { AnimatedCounter } from "@/components/motion/primitives";
import { useResume } from "@/components/providers/resume-provider";
import { Button, ButtonLink, CircularArrowButton } from "@/components/ui/button";
import {
  CircularStamp,
  CurvedArrow,
  DecorativeShape,
  DecorativeStar,
} from "@/components/ui/decorative";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { SocialLinks } from "@/components/ui/social-links";
import { profileData } from "@/data/profile";
import { cn } from "@/lib/utils";

/**
 * Centered, editorial, portrait-focused Hero inspired by warm cream/orange/black design system.
 */
export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { openResumeModal, hasResumeFile } = useResume();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        "[data-hero-word]",
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.06 }
      )
        .fromTo(
          "[data-hero-stagger]",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.07 },
          "-=0.35"
        )
        .fromTo(
          "[data-hero-portrait]",
          { scale: 0.92, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.7 },
          "-=0.45"
        )
        .fromTo(
          "[data-hero-badge]",
          { scale: 0.88, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.45, stagger: 0.05 },
          "-=0.35"
        );

      if (window.matchMedia("(min-width: 1024px)").matches) {
        gsap.to("[data-hero-float]", {
          y: -7,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: 0.35,
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative scroll-mt-24 overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      <Container size="wide">
        {/* Top Centered Editorial Heading */}
        <div className="mx-auto max-w-4xl text-center">
          <div
            data-hero-stagger
            className="border-border bg-surface text-foreground inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs font-semibold shadow-xs"
          >
            <Sparkles
              className="text-primary-text dark:text-primary h-3.5 w-3.5"
              aria-hidden="true"
            />
            <span>{profileData.primaryTitle}</span>
          </div>

          <h1 className="font-heading text-foreground mt-5 text-[clamp(2.35rem,6vw,4.75rem)] leading-[1.03] font-extrabold tracking-tight">
            <span data-hero-word className="inline-block">
              {profileData.heroHeadingPrefix}
            </span>{" "}
            <span
              data-hero-word
              className="text-primary-text dark:text-primary relative inline-block"
            >
              Abhimanyu
              <svg
                aria-hidden="true"
                viewBox="0 0 220 14"
                fill="none"
                className="text-primary absolute -bottom-1 left-0 h-3 w-full"
              >
                <path
                  d="M3 10C62 3 148 2 217 9"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            <span data-hero-word className="inline-block">
              Kumar.
            </span>
          </h1>

          <p
            data-hero-stagger
            className="font-heading text-foreground mt-4 text-lg font-bold sm:text-2xl"
          >
            {profileData.heroSubtitle}
          </p>

          <p
            data-hero-stagger
            className="text-foreground-secondary mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed sm:text-base"
          >
            {profileData.heroDescription}
          </p>
        </div>

        {/* 3-Column Portrait-Focused Composition */}
        <div className="mt-10 grid items-center gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Socials + 300+ DSA Highlight */}
          <div
            data-hero-stagger
            className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-3 lg:items-start lg:text-left"
          >
            <p className="text-muted font-mono text-xs font-semibold tracking-wider uppercase">
              Follow Me On
            </p>
            <SocialLinks className="mt-3" />

            <div className="border-border bg-surface mt-7 rounded-3xl border p-5 shadow-xs">
              <div className="flex items-baseline justify-center gap-1.5 lg:justify-start">
                <span className="font-heading text-primary-text dark:text-primary text-3xl font-extrabold sm:text-4xl">
                  <AnimatedCounter value={100} />
                </span>
                <span className="font-heading text-foreground text-base font-bold">
                  Hours
                </span>
              </div>
              <p className="font-heading text-foreground mt-1 text-sm font-bold">
                Web Development Training
              </p>
              <p className="text-muted mt-0.5 font-mono text-[11px]">
                Udemy · Azure AZ-900 Certified
              </p>
            </div>

            <CurvedArrow className="mt-4 hidden h-10 w-20 lg:block" />
          </div>

          {/* Center Column: Prominent Portrait Composition */}
          <div
            data-hero-portrait
            className="order-1 flex flex-col items-center lg:order-2 lg:col-span-6"
          >
            <div className="relative flex h-[300px] w-[300px] items-center justify-center sm:h-[360px] sm:w-[360px]">
              {/* Golden-Orange Organic Backdrop */}
              <DecorativeShape className="absolute inset-2 h-full w-full opacity-95" />

              {/* Decorative Stars */}
              <DecorativeStar
                data-hero-float
                className="text-foreground absolute top-2 left-4 h-7 w-7"
              />
              <DecorativeStar
                data-hero-float
                className="text-foreground absolute right-4 bottom-8 h-6 w-6"
              />

              {/* Rotating Circular Stamp */}
              <div className="bg-background/85 absolute -top-3 -right-2 z-20 hidden rounded-full p-1 shadow-sm backdrop-blur-xs sm:block">
                <CircularStamp className="h-20 w-20" />
              </div>

              {/* Portrait Card (Replaceable with real photo in public/images/) */}
              <div className="border-surface-dark bg-surface-dark relative z-10 flex h-56 w-52 flex-col items-center justify-center overflow-hidden rounded-[2.25rem] border-4 text-[#F1F2E7] shadow-2xl sm:h-68 sm:w-60">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,170,0,0.22),transparent_65%)]"
                />
                <span className="font-heading text-primary relative text-6xl font-extrabold tracking-tight sm:text-7xl">
                  {profileData.initials}
                </span>
                <span className="relative mt-2 font-mono text-[11px] tracking-[0.2em] text-[#D4D1C5] uppercase">
                  {profileData.name}
                </span>
                <span className="border-primary/40 bg-primary/15 text-primary relative mt-3 rounded-full border px-3 py-0.5 font-mono text-[10px]">
                  Portrait Pending
                </span>
              </div>
            </div>

            {/* Bottom Center Pill CTA Buttons */}
            <div
              data-hero-stagger
              className="mt-7 flex flex-wrap items-center justify-center gap-3"
            >
              <MagneticButton>
                <ButtonLink
                  href="#projects"
                  variant="primary"
                  size="lg"
                  className="group pr-2.5 pl-6"
                >
                  <span>Explore My Work</span>
                  <CircularArrowButton variant="dark" />
                </ButtonLink>
              </MagneticButton>

              <ButtonLink
                href="#contact"
                variant="dark"
                size="lg"
                className="group pr-2.5 pl-6"
              >
                <span>Hire Me</span>
                <CircularArrowButton variant="orange" />
              </ButtonLink>

              <Button variant="outline" size="lg" onClick={openResumeModal}>
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>{hasResumeFile ? "Download Resume" : "View Resume"}</span>
              </Button>
            </div>
          </div>

          {/* Right Column: Philosophy + Floating Expertise Badges */}
          <div className="order-3 flex flex-col items-center text-center lg:col-span-3 lg:items-end lg:text-right">
            <div
              data-hero-stagger
              className="border-border bg-surface mb-5 rounded-2xl border px-4 py-3 shadow-xs"
            >
              <p className="text-primary-text dark:text-primary font-mono text-[11px] font-semibold tracking-wider uppercase">
                Philosophy
              </p>
              <p className="font-heading text-foreground mt-1 text-sm font-bold">
                {profileData.philosophy}
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-2 lg:justify-end">
              {profileData.floatingExpertise.map((badge, index) => {
                const isOrange = index % 2 === 0;
                return (
                  <span
                    key={badge}
                    data-hero-badge
                    data-hero-float
                    className={cn(
                      "rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold shadow-xs",
                      isOrange
                        ? "bg-primary text-primary-foreground"
                        : "bg-surface-dark text-[#F1F2E7]"
                    )}
                  >
                    {badge}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
