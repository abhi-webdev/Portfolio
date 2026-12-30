export interface GitHubProfileStats {
  login: string;
  name: string;
  bio: string | null;
  avatarUrl: string;
  htmlUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  totalStarsShown: number;
}

export interface GitHubRepositoryItem {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  updatedAt: string;
}

export interface GitHubLanguageSummary {
  language: string;
  count: number;
}

export interface GitHubDashboardData {
  profile: GitHubProfileStats;
  repositories: GitHubRepositoryItem[];
  languages: GitHubLanguageSummary[];
  isFallback: boolean;
  scopeNote: string;
}
