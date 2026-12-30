import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SkillsFilter } from "@/components/sections/skills/SkillsFilter";
import { TechEcosystem } from "@/components/sections/skills/TechEcosystem";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Technical Skills (#skills) section on cream canvas with ecosystem diagram and pill filters.
 */
export function SkillsSection() {
  return (
    <Section id="skills" className="relative scroll-mt-24">
      <Container size="wide">
        <SectionHeading
          eyebrow="MY TECHNICAL TOOLKIT"
          titlePrefix="Technologies I"
          titleHighlight="Work With."
          description="The languages, frameworks and tools I use to build intelligent, scalable and modern applications."
          className="mb-10 sm:mb-12"
        />

        <div className="space-y-8">
          <TechEcosystem />
          <SkillsFilter />
        </div>
      </Container>
    </Section>
  );
}
