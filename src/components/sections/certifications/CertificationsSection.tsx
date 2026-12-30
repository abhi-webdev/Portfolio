"use client";

import { useState } from "react";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ScrollReveal } from "@/components/motion/primitives";
import { CertificatePreview } from "@/components/sections/certifications/CertificatePreview";
import { CertificationCard } from "@/components/sections/certifications/CertificationCard";
import { SectionHeading } from "@/components/ui/section-heading";
import { certificationsData } from "@/data/certifications";
import type { CertificationItem } from "@/types/portfolio";

/**
 * Balanced two-column Professional Credentials (#certifications) showcase on cream background.
 */
export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  return (
    <Section id="certifications" className="relative scroll-mt-24">
      <Container size="wide">
        <SectionHeading
          eyebrow="PROFESSIONAL CREDENTIALS"
          titlePrefix="Certified to"
          titleHighlight="Keep Growing."
          description="Continuously expanding my expertise in modern web development, cloud computing and emerging technologies."
          className="mb-10 sm:mb-12"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {certificationsData.map((cert, index) => (
            <ScrollReveal key={cert.id} delay={index * 0.08}>
              <CertificationCard certification={cert} onPreview={setSelectedCert} />
            </ScrollReveal>
          ))}
        </div>
      </Container>

      <CertificatePreview
        certification={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </Section>
  );
}
