<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Permanent Project Development Rules

- Maintain a strict single-page portfolio at `/` using smooth anchor navigation and accessible modals/drawers/accordions; do not create separate public pages.
- Use Abhimanyu Kumar's latest resume as the primary source of personal and project truth.
- Preserve the cream (`#F1F2E7`), golden orange (`#FFAA00` / `#A86500` accessible text), rich black (`#19140E`), and white (`#FFFFFF`) editorial visual identity. Do not revert to purple or cyan.
- Use `Syne` for headings, `Plus Jakarta Sans` for body content, and `JetBrains Mono` for technical elements.
- Do not fabricate employment experience, client reviews, ratings, statistics, achievements, or project screenshots; mark unverified data as `needs_confirmation`.
- Exclude all DSA, Data Structures & Algorithms, and competitive programming content (LeetCode, CodeChef, GeeksforGeeks, problem counts, rankings, or streaks) across all phases.
- Do not display the phone number in the visible interface without explicit approval.
- Use clean, modular, maintainable code and reusable components; prefer Server Components unless client interactivity is required.
- Do not expose API keys or private credentials, and avoid unnecessary dependencies.
- Ensure WCAG accessibility, keyboard navigation, focus trapping in modals, accessible color contrast, and `prefers-reduced-motion` support across CSS, Motion, GSAP, and Lenis.
- Preserve existing working functionality across phases and support 320px–1920px viewports without horizontal overflow.
