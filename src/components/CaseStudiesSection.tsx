"use client";

import { useState } from "react";
import { Layers } from "lucide-react";
import type { PortfolioContent } from "@/data/portfolio";

interface CaseStudiesSectionProps {
  cases: PortfolioContent["cases"];
}

export function CaseStudiesSection({ cases }: CaseStudiesSectionProps) {
  const [activeId, setActiveId] = useState(cases.items[0]?.id ?? "");
  const activeCase =
    cases.items.find((item) => item.id === activeId) ?? cases.items[0];

  if (!activeCase) return null;

  return (
    <section
      id="cases"
      className="py-16 sm:py-24 border-b border-oatmeal/60 dark:border-white/10"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="space-y-2">
          <p className="text-xs text-terracotta dark:text-[#e88368] font-medium">
            {cases.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-ink dark:text-palladian">
            {cases.title}
          </h2>
          <p className="text-xs sm:text-sm text-ink/75 dark:text-palladian/75 max-w-2xl">
            {cases.subtitle}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={cases.title}
          className="flex flex-wrap gap-2.5"
        >
          {cases.items.map((item) => {
            const isSelected = item.id === activeCase.id;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveId(item.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  isSelected
                    ? "bg-ink text-white dark:bg-palladian dark:text-[#12161d] shadow-sm"
                    : "border border-oatmeal/85 dark:border-white/15 bg-white dark:bg-[#181e28] text-ink/75 dark:text-palladian/75 hover:border-terracotta/50 hover:text-terracotta dark:hover:text-[#e88368]"
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl bg-surface-dark text-palladian p-6 sm:p-8 border border-white/10 shadow-lg space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-flame/15 text-flame text-[11px] font-semibold">
                {activeCase.badge}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                {activeCase.title}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-palladian/80 max-w-3xl">
                {activeCase.context}
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {activeCase.metrics.map((metric) => (
                <div
                  key={metric.value}
                  className="rounded-xl bg-black/25 border border-white/10 p-3.5 space-y-1"
                >
                  <p className="text-base sm:text-lg font-bold text-flame">
                    {metric.value}
                  </p>
                  <p className="text-[11px] leading-snug text-palladian/75">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-black/30 border border-white/10 p-4 sm:p-5 space-y-4">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-palladian/55">
                <Layers className="w-3.5 h-3.5 text-flame" />
                <span>{cases.architectureLabel}</span>
              </div>

              <div className="space-y-3">
                {activeCase.flowLayers.map((lane) => (
                  <div
                    key={lane.layer}
                    className="rounded-lg bg-white/[0.03] border border-white/10 p-3 space-y-2"
                  >
                    <p className="text-[11px] font-semibold text-flame">
                      {lane.layer}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      {lane.nodes.map((node, idx) => (
                        <div key={node} className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-md bg-white/10 border border-white/10 text-palladian">
                            {node}
                          </span>
                          {idx < lane.nodes.length - 1 && (
                            <span className="text-flame font-bold">→</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-oatmeal/85 dark:border-white/10 bg-white dark:bg-[#181e28] p-5 sm:p-6 space-y-3">
              <h4 className="text-sm font-bold text-ink/80 dark:text-palladian/85 pb-2 border-b border-oatmeal/60 dark:border-white/10">
                {activeCase.beforeTitle}
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed text-ink/70 dark:text-palladian/70">
                {activeCase.beforePoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="text-ink/45 dark:text-palladian/45 shrink-0 mt-0.5 font-bold">
                      ×
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-terracotta/30 dark:border-[#e88368]/30 bg-oatmeal/15 dark:bg-[#181e28] p-5 sm:p-6 space-y-3">
              <h4 className="text-sm font-bold text-terracotta dark:text-[#e88368] pb-2 border-b border-oatmeal/60 dark:border-white/10">
                {activeCase.afterTitle}
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed text-ink/85 dark:text-palladian/85">
                {activeCase.afterPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="text-flame shrink-0 mt-0.5">▸</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {activeCase.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg bg-oatmeal/40 dark:bg-white/5 border border-oatmeal/60 dark:border-white/10 text-[11px] text-ink/80 dark:text-palladian/80"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
