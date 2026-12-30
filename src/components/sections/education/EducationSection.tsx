import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ScrollReveal } from "@/components/motion/primitives";
import { EducationCard } from "@/components/sections/education/EducationCard";
import { SectionHeading } from "@/components/ui/section-heading";
import { educationData } from "@/data/education";

/**
 * Education (#education) section on secondary cream background.
 */
export function EducationSection() {
  return (
    <Section
      id="education"
      className="border-border bg-background-secondary/75 relative scroll-mt-24 border-y"
    >
      <Container size="wide">
        <SectionHeading
          eyebrow="ACADEMIC JOURNEY"
          titlePrefix="My Education &"
          titleHighlight="Learning."
          description="Academic milestones grounding my software engineering and AI development."
          className="mb-10 sm:mb-12"
        />

        <div className="grid gap-5 md:grid-cols-3">
          {educationData.map((item, index) => (
            <ScrollReveal key={item.id} delay={index * 0.08}>
              <EducationCard education={item} />
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
