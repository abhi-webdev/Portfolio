import { cacheLife } from "next/cache";
import type {
  GitHubDashboardData,
  GitHubLanguageSummary,
  GitHubRepositoryItem,
} from "@/types/github";

const GITHUB_USERNAME = "abhi-webdev";

const EXCLUDED_REPOS = new Set([
  "abhi-webdev",
  "leetlab",
  "java-series",
  "psuedocode",
  "gitbranchpractice",
  "webdev-cohort-opensource",
]);

interface RawGitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

interface RawGitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
}

const fallbackDashboardData: GitHubDashboardData = {
  profile: {
    login: GITHUB_USERNAME,
    name: "Abhimanyu Kumar",
    bio: null,
    avatarUrl: "https://avatars.githubusercontent.com/u/166692284?v=4",
    htmlUrl: "https://github.com/abhi-webdev/",
    publicRepos: 29,
    followers: 4,
    following: 8,
    totalStarsShown: 0,
  },
  repositories: [
    {
      id: 1,
      name: "SourceMind-AI",
      description:
        "Full-stack RAG knowledge assistant across Next.js web and Expo Android.",
      htmlUrl: "https://github.com/abhi-webdev/SourceMind-AI",
      homepage: "https://source-mind-ai-theta.vercel.app",
      language: "TypeScript",
      stargazersCount: 0,
      forksCount: 0,
      updatedAt: "2026-12-21T12:43:43Z",
    },
    {
      id: 2,
      name: "ai-app-builder",
      description:
        "IndxAI — AI-powered React application generator with Gemini, Cline SDK, and Sandpack.",
      htmlUrl: "https://github.com/abhi-webdev/ai-app-builder",
      homepage: "https://ai-app-builder-eta.vercel.app",
      language: "TypeScript",
      stargazersCount: 0,
      forksCount: 0,
      updatedAt: "2026-07-27T08:59:05Z",
    },
    {
      id: 3,
      name: "GRAPH_AGENT_SDK",
      description: "Graph-backed AI agent workflows integrating Node.js and Neo4j.",
      htmlUrl: "https://github.com/abhi-webdev/GRAPH_AGENT_SDK",
      homepage: null,
      language: "JavaScript",
      stargazersCount: 0,
      forksCount: 0,
      updatedAt: "2026-12-25T08:17:24Z",
    },
    {
      id: 4,
      name: "LANGCHAIN",
      description: "Python LangChain experiments for Generative AI and retrieval flows.",
      htmlUrl: "https://github.com/abhi-webdev/LANGCHAIN",
      homepage: null,
      language: "Python",
      stargazersCount: 0,
      forksCount: 0,
      updatedAt: "2026-12-28T00:00:00Z",
    },
    {
      id: 5,
      name: "Quick-chat",
      description:
        "Real-time chat and video application powered by React, Stream SDK, Express, and MongoDB.",
      htmlUrl: "https://github.com/abhi-webdev/Quick-chat",
      homepage: "https://quick-chat-azure-phi.vercel.app",
      language: "JavaScript",
      stargazersCount: 0,
      forksCount: 0,
      updatedAt: "2026-03-30T14:49:46Z",
    },
    {
      id: 6,
      name: "Job-portal",
      description:
        "Full-stack job portal with React, Express, MongoDB, JWT auth, and PDF parsing.",
      htmlUrl: "https://github.com/abhi-webdev/Job-portal",
      homepage: null,
      language: "JavaScript",
      stargazersCount: 0,
      forksCount: 0,
      updatedAt: "2026-08-18T12:05:51Z",
    },
  ],
  languages: [
    { language: "TypeScript", count: 2 },
    { language: "JavaScript", count: 3 },
    { language: "Python", count: 1 },
  ],
  isFallback: true,
  scopeNote:
    "Showing cached public snapshot while GitHub API is unreachable; excluding coding-practice repositories.",
};

/**
 * Fetches verified public GitHub profile & non-competitive-programming repositories
 * on the server with Next.js Cache Components (`use cache`).
 */
export async function getGitHubDashboardData(): Promise<GitHubDashboardData> {
  "use cache";
  cacheLife("hours");

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "Abhimanyu-Portfolio-NextJS",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30&type=owner`,
        { headers }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return fallbackDashboardData;
    }

    const rawUser = (await userRes.json()) as RawGitHubUser;
    const rawRepos = (await reposRes.json()) as RawGitHubRepo[];

    const filteredRepos = rawRepos.filter(
      (repo) => !repo.fork && !EXCLUDED_REPOS.has(repo.name.toLowerCase())
    );

    const languageMap = new Map<string, number>();
    let totalStarsShown = 0;

    for (const repo of filteredRepos) {
      totalStarsShown += repo.stargazers_count;
      if (repo.language) {
        languageMap.set(repo.language, (languageMap.get(repo.language) ?? 0) + 1);
      }
    }

    const languages: GitHubLanguageSummary[] = Array.from(languageMap.entries())
      .map(([language, count]) => ({ language, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    const repositories: GitHubRepositoryItem[] = filteredRepos
      .slice(0, 6)
      .map((repo) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description,
        htmlUrl: repo.html_url,
        homepage: repo.homepage,
        language: repo.language,
        stargazersCount: repo.stargazers_count,
        forksCount: repo.forks_count,
        updatedAt: repo.updated_at,
      }));

    return {
      profile: {
        login: rawUser.login,
        name: rawUser.name ?? "Abhimanyu Kumar",
        bio: rawUser.bio,
        avatarUrl: rawUser.avatar_url,
        htmlUrl: rawUser.html_url,
        publicRepos: rawUser.public_repos,
        followers: rawUser.followers,
        following: rawUser.following,
        totalStarsShown,
      },
      repositories,
      languages,
      isFallback: false,
      scopeNote: `Live GitHub REST API snapshot across ${filteredRepos.length} non-fork engineering repositories (excluding coding-practice repos).`,
    };
  } catch {
    return fallbackDashboardData;
  }
}
