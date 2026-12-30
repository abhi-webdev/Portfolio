"use client";

import { FileText, MapPin } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { AnimatedCounter, ScrollReveal } from "@/components/motion/primitives";
import { useResume } from "@/components/providers/resume-provider";
import { Button } from "@/components/ui/button";
import { DecorativeShape, DecorativeStar } from "@/components/ui/decorative";
import { SectionHeading } from "@/components/ui/section-heading";
import { profileData } from "@/data/profile";

/**
 * Full-width rich-black About Me editorial section inspired by the reference layout.
 */
export function AboutSection() {
  const { openResumeModal, hasResumeFile } = useResume();

  return (
    <Section
      id="about"
      className="bg-surface-dark relative scroll-mt-24 overflow-hidden text-[#F1F2E7]"
    >
      <Container size="wide">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Portrait Composition */}
          <ScrollReveal className="flex justify-center lg:col-span-5">
            <div className="relative flex h-[320px] w-[300px] items-center justify-center sm:h-[380px] sm:w-[350px]">
              <DecorativeShape className="text-primary absolute inset-1 h-full w-full" />
              <DecorativeStar className="absolute top-2 right-6 h-7 w-7 text-[#F1F2E7]" />
              <DecorativeStar className="text-primary absolute bottom-6 left-4 h-5 w-5" />

              <div className="bg-surface-dark-elevated relative z-10 flex h-64 w-56 flex-col items-center justify-center overflow-hidden rounded-[2.25rem] border-4 border-[#F1F2E7]/20 shadow-2xl sm:h-76 sm:w-64">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,170,0,0.2),transparent_70%)]"
                />
                <span className="font-heading text-primary relative text-6xl font-extrabold tracking-tight sm:text-7xl">
                  {profileData.initials}
                </span>
                <span className="relative mt-2 font-mono text-[11px] tracking-[0.2em] text-[#D4D1C5] uppercase">
                  {profileData.secondaryTitle}
                </span>
                <span className="relative mt-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1 font-mono text-[11px] text-[#F1F2E7]">
                  <MapPin className="text-primary h-3 w-3" aria-hidden="true" />
                  {profileData.location}
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Editorial Bio, Highlights, AK Monogram */}
          <ScrollReveal delay={0.08} className="lg:col-span-7">
            <SectionHeading
              eyebrow="ABOUT ME"
              titlePrefix="Who is"
              titleHighlight="Abhimanyu Kumar?"
              tone="dark"
            />

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#D4D1C5] sm:text-base">
              {profileData.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* 3 Verified Highlights */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {profileData.highlights.map((item) => (
                <div
                  key={item.label}
                  className="bg-surface-dark-elevated rounded-2xl border border-white/10 p-4"
                >
                  <p className="font-heading text-primary text-2xl font-extrabold sm:text-3xl">
                    {item.value !== undefined ? (
                      <AnimatedCounter value={item.value} suffix={item.suffix ?? ""} />
                    ) : (
                      item.displayValue
                    )}
                  </p>
                  <p className="font-heading mt-1 text-sm font-bold text-[#F1F2E7]">
                    {item.label}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#A9A496]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Resume & Creative AK Monogram Branding */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-6">
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" size="md" onClick={openResumeModal}>
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  {hasResumeFile ? "Download Resume" : "View Resume"}
                </Button>
              </div>

              {/* Creative AK Geometric Monogram */}
              <div
                aria-label="AK monogram"
                className="flex items-center gap-2.5 select-none"
              >
                <span className="border-primary/50 bg-primary/15 font-heading text-primary inline-flex h-10 w-10 items-center justify-center rounded-xl border text-sm font-extrabold tracking-tighter">
                  AK
                </span>
                <span className="font-mono text-xs tracking-widest text-[#D4D1C5] uppercase">
                  {profileData.name}
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
}
