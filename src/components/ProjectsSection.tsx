"use client";

import Image from "next/image";
import { ArrowUpRight, Globe } from "lucide-react";
import { useState } from "react";
import { PROJECT_ITEMS, type ProjectItem } from "@/data/portfolio";
import type { GitHubRepo } from "@/lib/github";
import { GitHubReposGrid } from "@/components/GitHubReposGrid";
import { SectionHeading } from "@/components/SectionHeading";

type ProjectFilter = "All" | ProjectItem["category"];

const FILTERS: ProjectFilter[] = ["All", "Deep Learning", "Machine Learning"];

interface ProjectsSectionProps {
  githubRepos: GitHubRepo[];
}

export function ProjectsSection({ githubRepos }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilter>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECT_ITEMS
      : PROJECT_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="projects"
      className="bg-navy-950 py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Selected Work"
            title="Projects"
            description="Featured deep learning assistants, machine learning notebooks, and open-source repositories from GitHub."
            tone="dark"
          />

          <div
            role="tablist"
            aria-label="Filter featured projects by category"
            className="inline-flex w-fit flex-wrap gap-1.5 rounded-xl border border-white/10 bg-navy-900 p-1.5"
          >
            {FILTERS.map((category) => {
              const isSelected = selectedCategory === category;
              const slug = category.toLowerCase().replace(/\s+/g, "-");
              return (
                <button
                  key={category}
                  id={`project-filter-${slug}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-400 ${
                    isSelected
                      ? "bg-cobalt-600 text-white shadow-sm"
                      : "text-slate-300 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {filteredProjects.map((project) => {
            const cardHref = project.pagesUrl ?? project.href;

            return (
              <article
                key={project.id}
                className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-navy-900 shadow-lg shadow-black/25 transition-all duration-300 hover:-translate-y-1 hover:border-cobalt-400/40"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-850">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-cobalt-400">
                        {project.category}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {project.format}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold tracking-tight text-white">
                      <a
                        id={`project-card-${project.id}`}
                        href={cardHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors after:absolute after:inset-0 after:z-0 after:content-[''] group-hover:text-cobalt-300 focus:outline-none focus-visible:underline"
                      >
                        {project.title}
                      </a>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <a
                      id={`project-link-${project.id}`}
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded text-sm font-semibold text-cobalt-400 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-400"
                    >
                      {project.ctaLabel}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>

                    {project.pagesUrl ? (
                      <a
                        id={`project-pages-${project.id}`}
                        href={project.pagesUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs font-semibold text-slate-200 transition-colors hover:border-cobalt-400/50 hover:bg-cobalt-600/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-400"
                      >
                        <Globe className="h-3.5 w-3.5 text-cobalt-400" aria-hidden="true" />
                        GitHub Pages
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <GitHubReposGrid repos={githubRepos} />
      </div>
    </section>
  );
}
