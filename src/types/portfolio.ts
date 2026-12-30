export type VerificationState = "verified" | "needs_confirmation";

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  platform: "github" | "linkedin" | "email";
}

export interface ProfileHighlight {
  value?: number;
  suffix?: string;
  displayValue: string;
  label: string;
  detail: string;
}

export interface ProfileData {
  name: string;
  brandName: string;
  initials: string;
  primaryTitle: string;
  secondaryTitle: string;
  heroHeadingPrefix: string;
  heroSubtitle: string;
  heroDescription: string;
  location: string;
  email: string;
  philosophy: string;
  floatingExpertise: string[];
  marqueeItems: string[];
  aboutSummary: string;
  aboutParagraphs: string[];
  highlights: ProfileHighlight[];
  portraitUrl?: string;
  resumeUrl?: string;
}

export interface CapabilityItem {
  id: string;
  number: string;
  title: string;
  description: string;
  technologies: string[];
}

export type SkillFilterId =
  "all" | "languages" | "generative-ai" | "full-stack" | "databases" | "automation-cloud";

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  filterKey: Exclude<SkillFilterId, "all">;
  description: string;
  iconKey: string;
  featured?: boolean;
}

export interface EducationItem {
  id: string;
  level: "Undergraduate" | "Higher Secondary" | "Secondary";
  degree: string;
  institution: string;
  location: string;
  board?: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
  isPrimary?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  officialCourseTitle?: string;
  issuer: string;
  code?: string;
  credentialType: string;
  category: string;
  instructor?: string;
  recipient?: string;
  completionDate?: string;
  duration?: string;
  credentialId?: string;
  credentialUrl?: string;
  certificateAssetUrl?: string;
  certificateAssetType?: "image" | "pdf";
  description: string;
  skills: string[];
  verificationState: VerificationState;
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  role: string;
  duration?: string;
  category: string;
  description: string;
  features: string[];
  technologies: string[];
  highlights: string[];
  architectureFlow: string[];
  githubUrl: string;
  liveUrl?: string;
  screenshotUrl?: string;
  verificationState: VerificationState;
  confirmationNote?: string;
}

export interface NavItem {
  label: string;
  href: string;
}
