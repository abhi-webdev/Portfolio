import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { GitHubRepositoryCard } from "@/components/sections/github/GitHubRepositoryCard";
import { GitHubStats } from "@/components/sections/github/GitHubStats";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { ButtonLink, CircularArrowButton } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Skeleton } from "@/components/ui/skeleton";
import { getGitHubDashboardData } from "@/lib/github";

/**
 * Rich-black Server Component GitHub Activity dashboard (#github).
 */
export async function GitHubSection() {
  const data = await getGitHubDashboardData();

  return (
    <Section
      id="github"
      className="bg-surface-dark relative scroll-mt-24 overflow-hidden text-[#F1F2E7]"
    >
      <Container size="wide">
        <SectionHeading
          eyebrow="OPEN SOURCE & DEVELOPMENT"
          titlePrefix="Always Building."
          titleHighlight="Always Learning."
          tone="dark"
          className="mb-10 sm:mb-12"
          action={
            <ButtonLink
              href={data.profile.htmlUrl}
              external
              variant="primary"
              size="md"
              className="group pr-2 pl-5"
            >
              <GitHubIcon className="h-4 w-4" aria-hidden="true" />
              <span>Visit GitHub Profile</span>
              <CircularArrowButton variant="dark" />
            </ButtonLink>
          }
        />

        <div className="space-y-6">
          <GitHubStats
            profile={data.profile}
            languages={data.languages}
            scopeNote={data.scopeNote}
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.repositories.map((repo) => (
              <GitHubRepositoryCard key={repo.id} repo={repo} />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

/**
 * Loading skeleton fallback while GitHub API data resolves.
 */
export function GitHubSectionSkeleton() {
  return (
    <Section id="github" className="bg-surface-dark relative scroll-mt-24 text-[#F1F2E7]">
      <Container size="wide">
        <div className="mb-10 space-y-3">
          <Skeleton className="bg-surface-dark-elevated h-4 w-48" />
          <Skeleton className="bg-surface-dark-elevated h-10 w-80" />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <Skeleton className="bg-surface-dark-elevated h-28 rounded-3xl" />
          <Skeleton className="bg-surface-dark-elevated h-28 rounded-3xl" />
          <Skeleton className="bg-surface-dark-elevated h-28 rounded-3xl" />
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="bg-surface-dark-elevated h-40 rounded-3xl" />
          <Skeleton className="bg-surface-dark-elevated h-40 rounded-3xl" />
          <Skeleton className="bg-surface-dark-elevated h-40 rounded-3xl" />
        </div>
      </Container>
    </Section>
  );
}
