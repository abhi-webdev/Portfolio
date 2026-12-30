import type { NavItem } from "@/types/portfolio";

/**
 * Complete single-page navigation links (Phases 1–5).
 */
export const navbarNavItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const footerNavItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "What I Do", href: "#capabilities" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Credentials", href: "#certifications" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export const primaryNavItems: NavItem[] = navbarNavItems;
