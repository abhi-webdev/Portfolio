"use client";

import { FileText, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ScrollReveal } from "@/components/motion/primitives";
import { useResume } from "@/components/providers/resume-provider";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { Button } from "@/components/ui/button";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { DecorativeStar } from "@/components/ui/decorative";
import { SocialLinks } from "@/components/ui/social-links";
import { profileData } from "@/data/profile";

/**
 * Striking golden-orange Contact section (#contact) inspired by editorial portfolio design.
 */
export function ContactSection() {
  const { openResumeModal, hasResumeFile } = useResume();

  return (
    <Section
      id="contact"
      className="bg-primary text-primary-foreground relative scroll-mt-24 overflow-hidden"
    >
      <DecorativeStar className="text-surface-dark/20 pointer-events-none absolute top-10 right-10 hidden h-10 w-10 lg:block" />
      <DecorativeStar className="text-surface-dark/20 pointer-events-none absolute bottom-12 left-8 hidden h-7 w-7 lg:block" />

      <Container size="wide">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Professional Contact Info & Recruiter Summary */}
          <ScrollReveal className="lg:col-span-5">
            <p className="text-surface-dark inline-flex items-center gap-2 font-mono text-xs font-bold tracking-widest uppercase">
              <span className="bg-surface-dark inline-block h-2 w-2 rounded-full" />
              LET&apos;S CONNECT
            </p>

            <h2 className="font-heading text-surface-dark mt-3 text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-extrabold tracking-tight">
              Let&apos;s Build Something Together.
            </h2>

            <p className="text-surface-dark/85 mt-4 text-sm leading-relaxed sm:text-base">
              Have an exciting opportunity, an innovative project or an idea worth
              exploring? Let&apos;s connect and turn it into something meaningful.
            </p>

            {/* Recruiter Snapshot */}
            <div className="border-surface-dark/15 bg-surface/90 text-foreground mt-6 rounded-3xl border p-5 shadow-sm">
              <p className="text-primary-text font-mono text-[11px] font-bold tracking-wider uppercase">
                Quick Recruiter Overview
              </p>
              <p className="font-heading text-foreground mt-1.5 text-sm font-bold">
                {profileData.name} · {profileData.primaryTitle}
              </p>
              <p className="text-foreground-secondary mt-1 text-xs leading-relaxed">
                RAG Systems · Agentic AI · Next.js · Python · FastAPI · B.Tech CSE
                (2023–2027, 8.20 CGPA) · Azure AZ-900
              </p>
            </div>

            {/* Direct Email, Location, Resume */}
            <div className="mt-6 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profileData.email}`}
                  className="font-heading text-surface-dark inline-flex items-center gap-2 text-sm font-bold underline-offset-4 hover:underline sm:text-base"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {profileData.email}
                </a>
                <CopyEmailButton email={profileData.email} />
              </div>

              <div className="text-surface-dark inline-flex items-center gap-2 font-mono text-xs font-semibold">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{profileData.location}</span>
              </div>
            </div>

            {/* Socials & Resume CTA */}
            <div className="border-surface-dark/15 mt-7 flex flex-wrap items-center gap-4 border-t pt-6">
              <SocialLinks tone="dark" />
              <Button variant="dark" size="md" onClick={openResumeModal}>
                <FileText className="h-4 w-4" aria-hidden="true" />
                {hasResumeFile ? "View / Download Resume" : "View Resume"}
              </Button>
            </div>
          </ScrollReveal>

          {/* Right Column: Contact Form */}
          <ScrollReveal delay={0.08} className="lg:col-span-7">
            <ContactForm />
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  );
}
