import type { CertificationItem } from "@/types/portfolio";

export const certificationsData: CertificationItem[] = [
  {
    id: "ms-az-900",
    title: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    code: "AZ-900",
    credentialType: "Certification",
    category: "Cloud Computing",
    description:
      "Demonstrates foundational knowledge of Microsoft Azure, cloud concepts, core Azure services, security, governance and cloud management.",
    skills: [
      "Microsoft Azure",
      "Cloud Computing",
      "Cloud Security",
      "Azure Services",
      "Cloud Architecture Fundamentals",
    ],
    verificationState: "needs_confirmation",
  },
  {
    id: "udemy-web-dev",
    title: "Full Stack Web Development",
    officialCourseTitle: "Complete web development course",
    issuer: "Udemy",
    credentialType: "Certificate of Completion",
    category: "Full Stack Development",
    instructor: "Hitesh Choudhary",
    recipient: "Abhimanyu Kumar",
    completionDate: "June 5, 2026",
    duration: "100 hours",
    credentialId: "UC-1a94ba52-3215-428e-b622-3c27a47374e0",
    credentialUrl: "https://ude.my/UC-1a94ba52-3215-428e-b622-3c27a47374e0",
    description:
      "Completed a comprehensive 100-hour web development course focused on strengthening practical web development knowledge and building modern full-stack applications.",
    skills: [
      "Frontend Development",
      "Backend Development",
      "Full Stack Development",
      "Web Application Development",
    ],
    verificationState: "verified",
  },
];
