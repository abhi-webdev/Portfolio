import { Suspense } from "react";
import { AboutSection } from "@/components/sections/about/AboutSection";
import { CapabilitiesSection } from "@/components/sections/capabilities/CapabilitiesSection";
import { CertificationsSection } from "@/components/sections/certifications/CertificationsSection";
import { ContactSection } from "@/components/sections/contact/ContactSection";
import { EducationSection } from "@/components/sections/education/EducationSection";
import {
  GitHubSection,
  GitHubSectionSkeleton,
} from "@/components/sections/github/GitHubSection";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects/ProjectsSection";
import { SkillsSection } from "@/components/sections/skills/SkillsSection";
import { TechMarquee } from "@/components/sections/tech-marquee";

export default function HomePage() {
  return (
    <main className="flex-1">
      <HeroSection />
      <TechMarquee />
      <CapabilitiesSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <CertificationsSection />
      <Suspense fallback={<GitHubSectionSkeleton />}>
        <GitHubSection />
      </Suspense>
      <ContactSection />
    </main>
  );
}
