"use client";

import { BookMarked, Code2, Star, Users } from "lucide-react";
import { AnimatedCounter } from "@/components/motion/primitives";
import type { GitHubLanguageSummary, GitHubProfileStats } from "@/types/github";

interface GitHubStatsProps {
  profile: GitHubProfileStats;
  languages: GitHubLanguageSummary[];
  scopeNote: string;
}

/**
 * Animated GitHub statistics cards with explicit scope labeling.
 */
export function GitHubStats({ profile, languages, scopeNote }: GitHubStatsProps) {
  const stats = [
    {
      label: "Public Repositories",
      value: profile.publicRepos,
      icon: BookMarked,
    },
    {
      label: "GitHub Followers",
      value: profile.followers,
      icon: Users,
    },
    {
      label: "Stars (Shown Repos)",
      value: profile.totalStarsShown,
      icon: Star,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-surface-dark-elevated rounded-3xl border border-white/10 p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#D4D1C5]">{stat.label}</span>
                <Icon className="text-primary h-4 w-4" aria-hidden="true" />
              </div>
              <p className="font-heading text-primary mt-3 text-3xl font-extrabold sm:text-4xl">
                <AnimatedCounter value={stat.value} />
              </p>
            </div>
          );
        })}
      </div>

      {/* Primary Languages & Scope Note */}
      <div className="bg-surface-dark-elevated flex flex-col justify-between gap-4 rounded-3xl border border-white/10 p-5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-primary inline-flex items-center gap-1.5 font-mono text-xs">
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            Primary Languages:
          </span>
          {languages.map((item) => (
            <span
              key={item.language}
              className="rounded-full border border-white/15 bg-white/8 px-3 py-1 font-mono text-xs text-[#F1F2E7]"
            >
              {item.language} ({item.count})
            </span>
          ))}
        </div>

        <p className="font-mono text-[11px] text-[#A9A496]">{scopeNote}</p>
      </div>
    </div>
  );
}
