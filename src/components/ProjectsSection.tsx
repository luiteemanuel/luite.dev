"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github } from "lucide-react";
import { PROFILE, type PortfolioContent } from "@/data/portfolio";

interface ProjectsSectionProps {
  projects: PortfolioContent["projects"];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const currentFeatured = projects.featured[featuredIndex];

  const handlePrev = () => {
    setFeaturedIndex(
      (prev) => (prev - 1 + projects.featured.length) % projects.featured.length,
    );
  };

  const handleNext = () => {
    setFeaturedIndex((prev) => (prev + 1) % projects.featured.length);
  };

  return (
    <section
      id="projetos"
      className="py-16 sm:py-24 border-b border-oatmeal/60 dark:border-white/10"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-xs text-terracotta dark:text-[#e88368] font-medium">
              {projects.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink dark:text-palladian">
              {projects.title}
            </h2>
            <p className="text-xs sm:text-sm text-ink/75 dark:text-palladian/75 max-w-xl">
              {projects.subtitle}
            </p>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium text-ink dark:text-palladian underline decoration-terracotta/50 underline-offset-4 hover:text-terracotta dark:hover:text-[#e88368] transition-colors shrink-0"
          >
            <Github className="w-4 h-4" />
            <span>{projects.githubLinkLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-surface-dark text-palladian p-6 sm:p-7 border border-white/10 shadow-lg">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-flame/15 text-flame text-[11px] font-semibold">
                  {projects.featuredBadge} · {currentFeatured.badge}
                </span>
                <span className="text-xs text-palladian/55">
                  {featuredIndex + 1} / {projects.featured.length}
                </span>
              </div>

              <div className="rounded-xl bg-black/30 border border-white/10 p-4">
                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  {currentFeatured.flow.map((node, idx) => (
                    <div key={node} className="flex items-center gap-2">
                      <span className="px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/10 text-palladian font-medium">
                        {node}
                      </span>
                      {idx < currentFeatured.flow.length - 1 && (
                        <span className="text-flame font-bold">→</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {currentFeatured.title}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-flame">
                  {currentFeatured.subtitle}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-palladian/80 pt-1">
                  {currentFeatured.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {currentFeatured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg bg-white/10 text-[11px] text-palladian/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <a
                href={currentFeatured.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-flame transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>{projects.viewRepoLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={projects.prevLabel}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-palladian transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{projects.prevLabel}</span>
                </button>

                <div className="flex items-center gap-1.5 px-1">
                  {projects.featured.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFeaturedIndex(idx)}
                      aria-label={item.title}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === featuredIndex
                          ? "w-5 bg-flame"
                          : "w-2 bg-white/25 hover:bg-white/45"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={projects.nextLabel}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-palladian transition-colors cursor-pointer"
                >
                  <span className="hidden sm:inline">{projects.nextLabel}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {projects.secondary.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl border border-oatmeal/85 dark:border-white/10 bg-white dark:bg-[#181e28] p-5 hover:-translate-y-0.5 hover:shadow-lg hover:border-oatmeal transition-all"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-bold text-ink dark:text-palladian group-hover:text-terracotta dark:group-hover:text-[#e88368] transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 shrink-0">
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-terracotta/10 text-terracotta dark:text-[#e88368] text-[11px] font-medium hover:bg-terracotta/20 transition-colors"
                      >
                        <span>{projects.liveDemoLabel}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.title} GitHub`}
                      className="text-ink/60 dark:text-palladian/60 hover:text-ink dark:hover:text-palladian transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-ink/75 dark:text-palladian/75">
                  {item.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-oatmeal/40 dark:bg-white/5 text-[11px] text-ink/80 dark:text-palladian/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
