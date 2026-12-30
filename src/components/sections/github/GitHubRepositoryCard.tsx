import { ArrowUpRight, GitFork, Star } from "lucide-react";
import type { GitHubRepositoryItem } from "@/types/github";

interface GitHubRepositoryCardProps {
  repo: GitHubRepositoryItem;
}

const languageDots: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  Python: "#3776AB",
  Blade: "#FF2D20",
  HTML: "#E34F26",
};

/**
 * Compact warm-black GitHub repository card displaying verified metadata.
 */
export function GitHubRepositoryCard({ repo }: GitHubRepositoryCardProps) {
  const updatedLabel = new Date(repo.updatedAt).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  return (
    <a
      href={repo.htmlUrl}
      target="_blank"
      rel="noreferrer"
      className="group bg-surface-dark-elevated hover:border-primary flex h-full flex-col justify-between rounded-3xl border border-white/10 p-5 transition-all duration-200 hover:-translate-y-0.5"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading group-hover:text-primary truncate text-base font-bold text-[#F1F2E7]">
            {repo.name}
          </h3>
          <ArrowUpRight
            className="group-hover:text-primary h-4 w-4 shrink-0 text-[#A9A496] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#D4D1C5]">
          {repo.description ?? "Public engineering repository on GitHub (@abhi-webdev)."}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-xs text-[#A9A496]">
        <div className="flex items-center gap-3">
          {repo.language && (
            <span className="inline-flex items-center gap-1.5 text-[#F1F2E7]">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: languageDots[repo.language] ?? "#FFAA00",
                }}
              />
              {repo.language}
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Star className="text-primary h-3 w-3" aria-hidden="true" />
            {repo.stargazersCount}
          </span>
          <span className="inline-flex items-center gap-1">
            <GitFork className="h-3 w-3" aria-hidden="true" />
            {repo.forksCount}
          </span>
        </div>

        <span>Updated {updatedLabel}</span>
      </div>
    </a>
  );
}
