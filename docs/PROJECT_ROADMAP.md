# Project Roadmap — Abhimanyu Kumar Single-Page Portfolio

## Phase 1 — Project Setup and Architecture (Completed)

- [x] Next.js 16 App Router, strict TypeScript, Tailwind CSS v4, ESLint, Prettier
- [x] Modular `src/` folder structure and `@/*` path aliases
- [x] Centralized data architecture (`profile`, `skills`, `capabilities`, `projects`, `education`, `certifications`, `socials`)

## Phase 2 — Visual Redesign, Navbar and Hero (Completed)

- [x] Cream (`#F1F2E7`, `#EAEBDD`), Golden Orange (`#FFAA00`, `#E99B00`, `#A86500`), Rich Black (`#19140E`, `#241E16`), and White (`#FFFFFF`) design system
- [x] Typography (`Syne`, `Plus Jakarta Sans`, `JetBrains Mono`) via `next/font/google`
- [x] Reusable UI, animation, and decorative components
- [x] Floating pill-shaped rich-black navbar with `AK` circular orange badge and scroll-spy anchor navigation
- [x] Centered portrait-focused editorial Hero with social column, 100 Hours Web Development Training highlight, expertise pills, and pill CTAs
- [x] Rich-black Technology Marquee with golden orange `✦` separators, pause-on-hover, and accessible pause control

## Phase 3 — Professional Profile and Technical Expertise (Completed)

- [x] What I Do (`#capabilities`) expandable 6-item accordion (white collapsed, rich-black expanded)
- [x] About Me (`#about`) full-width rich-black editorial section with 100 Hours Web Dev Training, 2 Professional Credentials, and 8.20 B.Tech CGPA highlights
- [x] Technical Skills (`#skills`) with AI Developer Ecosystem SVG diagram and interactive category filtering
- [x] Education (`#education`) with B.Tech (Technocrats Institute of Technology, 8.20 CGPA), Class XII (CPBI Higher Secondary School, 81.00%), and Class X (Hari Ram High School, 84.60%)
- [x] Certifications (`#certifications`) two-column showcase for Microsoft Azure Fundamentals (AZ-900) and Udemy Complete Web Development Course (Hitesh Choudhary, 100 hours), with accessible preview modal

## Phase 4 — Featured Projects and GitHub (Completed)

- [x] Analyzed public GitHub repositories (`SourceMind-AI`, `ai-app-builder`, `Quick-chat`, `Job-portal`, `GRAPH_AGENT_SDK`) and verified live Vercel deployments (`source-mind-ai-theta.vercel.app`, `ai-app-builder-eta.vercel.app`, `quick-chat-azure-phi.vercel.app`)
- [x] Built Featured Projects (`#projects`) editorial alternating showcases for **SourceMind AI** and **IndxAI**, plus **Other Verified Projects** and non-empty category filters
- [x] Built accessible `ProjectDetailsModal`, interactive `ProjectGallery`, and animated `ProjectArchitecture` flow diagrams
- [x] Built server-side cached GitHub Activity Dashboard (`#github`, `use cache` + `Suspense` + graceful fallback, excluding competitive programming repos)
- [x] Enabled `#projects` and `#github` navigation and connected Hero `Explore My Work` to `#projects`

## Phase 5 — Contact, Resume and Final Interactions (Completed)

- [x] Implemented golden-orange Contact section (`#contact`) with recruiter overview, Copy Email button, location, socials, and Resume CTA
- [x] Built `/api/contact` Route Handler with client/server validation, honeypot spam protection, sliding-window rate limiting, header-injection sanitization, and Resend email integration
- [x] Built cream/orange/black HTML & text notification email template (`src/lib/email-template.ts`)
- [x] Built accessible `ResumeModal` (`src/components/modals/ResumeModal.tsx`) wired to `public/resume/Abhimanyu-Kumar-Resume.pdf` detection, mobile PDF fallback, download, and new-tab open
- [x] Enabled `#contact` and `Let's Talk` in floating Navbar, connected Hero `Hire Me` to `#contact`, and updated rich-black Footer with closing headline

## Phase 6 — Optimization, Testing and Deployment (Planned)

- Cross-viewport responsive testing (320px–1920px), WCAG accessibility audit, Lighthouse optimization, sitemap/robots/JSON-LD, and Vercel deployment
