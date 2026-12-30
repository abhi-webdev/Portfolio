import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { CapabilitiesAccordion } from "@/components/sections/capabilities/CapabilitiesAccordion";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * What I Do (#capabilities) section showcasing AI & Full-Stack service capabilities.
 */
export function CapabilitiesSection() {
  return (
    <Section id="capabilities" className="relative scroll-mt-24">
      <Container size="wide">
        <SectionHeading
          eyebrow="MY EXPERTISE"
          titlePrefix="How I Bring"
          titleHighlight="Ideas to Life."
          description="Combining Generative AI engineering with modern full-stack software architecture to ship practical digital solutions."
          className="mb-10 sm:mb-12"
        />

        <CapabilitiesAccordion />
      </Container>
    </Section>
  );
}
