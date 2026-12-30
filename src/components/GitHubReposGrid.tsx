"use client";

import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FolderGit2,
  GitFork,
  Globe,
  Star,
} from "lucide-react";
import { useMemo, useState } from "react";
import type { GitHubRepo } from "@/lib/github";
import { GitHubIcon } from "@/components/icons/BrandIcons";

interface GitHubReposGridProps {
  repos: GitHubRepo[];
}

const INITIAL_VISIBLE_COUNT = 6;

const GITHUB_PAGES_URLS: Record<string, string> = {
  "Computer-Vision-Research":
    "https://yousefkoriem.is-a.dev/Computer-Vision-Research/",
  "Machine-Learning-Project":
    "https://yousefkoriem.is-a.dev/Machine-Learning-Project/",
  "AI4I-Predictive-Maintenance":
    "https://yousefkoriem.is-a.dev/AI4I-Predictive-Maintenance/",
  "IEEE-AI-Chatbot": "https://yousefkoriem.is-a.dev/IEEE-AI-Chatbot/",
  ZeroDebris: "https://yousefkoriem.is-a.dev/ZeroDebris/",
  "Genetic-Algorithm-Projects":
    "https://yousefkoriem.is-a.dev/Genetic-Algorithm-Projects/",
  "Image-Processing-Project":
    "https://yousefkoriem.is-a.dev/Image-Processing-Project/",
  "NN-Project1": "https://yousefkoriem.is-a.dev/NN-Project1/",
  "NN-Project2": "https://yousefkoriem.is-a.dev/NN-Project2/",
  "NN-Project3": "https://yousefkoriem.is-a.dev/NN-Project3/",
  "Computer-Vision-Lab": "https://yousefkoriem.is-a.dev/Computer-Vision-Lab/",
  DEPI_R3_ML_Task: "https://yousefkoriem.is-a.dev/DEPI_R3_ML_Task/",
  "CS251-Final-Project": "https://yousefkoriem.is-a.dev/CS251-Final-Project/",
  "Data-Structure-Header-Files":
    "https://yousefkoriem.is-a.dev/Data-Structure-Header-Files/",
  "beyond-space": "https://yousefkoriem.is-a.dev/beyond-space/",
  "linux-beginners": "https://yousefkoriem.is-a.dev/linux-beginners/",
};

const LANGUAGE_COLORS: Record<string, string> = {
  Python: "#3572A5",
  "Jupyter Notebook": "#DA5B0B",
  "C++": "#F34B7D",
  JavaScript: "#F1E05A",
  TypeScript: "#3178C6",
  HTML: "#E34C26",
  Dart: "#00B4AB",
  Shell: "#89E051",
  C: "#555555",
};

function formatMonthYear(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function GitHubReposGrid({ repos }: GitHubReposGridProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<string>("All");
  const [expanded, setExpanded] = useState(false);

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of repos) {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      }
    }
    const sorted = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([lang]) => lang);

    return ["All", ...sorted];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    if (selectedLanguage === "All") return repos;
    return repos.filter((repo) => repo.language === selectedLanguage);
  }, [repos, selectedLanguage]);

  const visibleRepos = expanded
    ? filteredRepos
    : filteredRepos.slice(0, INITIAL_VISIBLE_COUNT);

  const remainingCount = filteredRepos.length - visibleRepos.length;

  const handleSelectLanguage = (language: string) => {
    setSelectedLanguage(language);
    setExpanded(false);
  };

  if (repos.length === 0) return null;

  return (
    <div id="github-repositories" className="mt-16 border-t border-white/10 pt-14 sm:mt-20 sm:pt-16">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-400">
            Open Source · GitHub
          </p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Repositories from @yousefkoriem
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Automatically synced public projects from GitHub, sorted by recent activity.
          </p>
        </div>

        <a
          id="github-profile-all-link"
          href="https://github.com/yousefkoriem?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-white/25 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-400"
        >
          <GitHubIcon className="h-4 w-4 text-cobalt-400" />
          All on GitHub
          <ArrowUpRight className="h-4 w-4 text-slate-400" />
        </a>
      </div>

      {languages.length > 2 ? (
        <div
          role="tablist"
          aria-label="Filter GitHub repositories by language"
          className="mt-7 flex flex-wrap gap-2"
        >
          {languages.map((language) => {
            const isSelected = selectedLanguage === language;
            const slug = language.toLowerCase().replace(/[^a-z0-9]+/g, "-");
            const dotColor = LANGUAGE_COLORS[language];

            return (
              <button
                key={language}
                id={`repo-lang-filter-${slug}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectLanguage(language)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-400 ${
                  isSelected
                    ? "border-cobalt-500 bg-cobalt-600 text-white"
                    : "border-white/10 bg-navy-900 text-slate-300 hover:border-white/20 hover:bg-white/8 hover:text-white"
                }`}
              >
                {dotColor ? (
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: dotColor }}
                  />
                ) : null}
                <span>{language}</span>
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleRepos.map((repo) => {
          const langColor = repo.language
            ? (LANGUAGE_COLORS[repo.language] ?? "#94A3B8")
            : null;
          const updatedLabel = formatMonthYear(repo.pushedAt);
          const pagesUrl =
            GITHUB_PAGES_URLS[repo.name] ??
            (repo.homepage?.includes("yousefkoriem.is-a.dev/") ||
            repo.homepage?.includes("yousefkoriem.github.io/")
              ? repo.homepage
              : undefined);
          const cardHref = pagesUrl ?? repo.htmlUrl;
          const repoSlug = repo.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

          return (
            <article
              key={repo.id}
              className="group relative flex cursor-pointer flex-col justify-between rounded-2xl border border-white/10 bg-navy-900/90 p-5 shadow-md shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 hover:border-cobalt-400/40 sm:p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <FolderGit2
                      className="h-4 w-4 shrink-0 text-cobalt-400"
                      aria-hidden="true"
                    />
                    <h4 className="truncate text-base font-bold tracking-tight text-white">
                      <a
                        id={`repo-card-${repoSlug}`}
                        href={cardHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors after:absolute after:inset-0 after:z-0 after:content-[''] group-hover:text-cobalt-300 focus:outline-none focus-visible:underline"
                      >
                        {repo.name}
                      </a>
                    </h4>
                  </div>

                  {updatedLabel ? (
                    <span className="shrink-0 font-mono text-[11px] text-slate-400">
                      {updatedLabel}
                    </span>
                  ) : null}
                </div>

                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-300">
                  {repo.description}
                </p>
              </div>

              <div className="mt-5 space-y-4 border-t border-white/10 pt-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400">
                  {repo.language ? (
                    <span className="inline-flex items-center gap-1.5 text-slate-300">
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: langColor ?? "#94A3B8" }}
                      />
                      {repo.language}
                    </span>
                  ) : null}

                  {repo.stars > 0 ? (
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                      {repo.stars}
                    </span>
                  ) : null}

                  {repo.forks > 0 ? (
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      {repo.forks}
                    </span>
                  ) : null}
                </div>

                <div className="relative z-10 flex flex-wrap items-center gap-3">
                  <a
                    id={`repo-source-${repoSlug}`}
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cobalt-400 transition-colors hover:text-white sm:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-400 rounded"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    Code
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  {repo.homepage &&
                  repo.homepage !== GITHUB_PAGES_URLS[repo.name] ? (
                    <a
                      id={`repo-demo-${repoSlug}`}
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-cobalt-600/20 px-2.5 py-1 text-xs font-semibold text-cobalt-300 transition-colors hover:bg-cobalt-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-400"
                    >
                      Live Demo
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : null}

                  {GITHUB_PAGES_URLS[repo.name] ? (
                    <a
                      id={`repo-pages-${repoSlug}`}
                      href={GITHUB_PAGES_URLS[repo.name]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs font-semibold text-slate-200 transition-colors hover:border-cobalt-400/50 hover:bg-cobalt-600/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-400"
                    >
                      <Globe className="h-3 w-3 text-cobalt-400" aria-hidden="true" />
                      GitHub Pages
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {filteredRepos.length > INITIAL_VISIBLE_COUNT ? (
        <div className="mt-8 flex justify-center">
          <button
            id="toggle-all-repos"
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-navy-900 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-400"
          >
            {expanded ? (
              <>
                Show fewer repositories
                <ChevronUp className="h-4 w-4 text-cobalt-400" />
              </>
            ) : (
              <>
                Show {remainingCount} more{" "}
                {remainingCount === 1 ? "repository" : "repositories"}
                <ChevronDown className="h-4 w-4 text-cobalt-400" />
              </>
            )}
          </button>
        </div>
      ) : null}
    </div>
  );
}
