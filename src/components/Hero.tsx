"use client";

import { ArrowDownRight, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { PROFILE, type PortfolioContent } from "@/data/portfolio";
import { RichText } from "./RichText";
import { TypingText } from "./TypingText";

interface HeroProps {
  hero: PortfolioContent["hero"];
}

export function Hero({ hero }: HeroProps) {
  return (
    <section
      id="top"
      className="pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-oatmeal/60 dark:border-white/10"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-4">
            <img
              src={PROFILE.avatarSrc}
              alt={PROFILE.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover ring-2 ring-oatmeal dark:ring-white/15 shadow-sm"
            />
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs bg-oatmeal/45 dark:bg-white/10 text-ink/85 dark:text-palladian/90 border border-oatmeal dark:border-white/10">
                <span className="w-2 h-2 rounded-full bg-flame" />
                {hero.availability}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-ink/65 dark:text-palladian/65">
                <MapPin className="w-3.5 h-3.5 text-terracotta dark:text-[#e88368]" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-ink dark:text-palladian leading-snug">
              <TypingText text={hero.greeting} />
            </h1>
            <p className="text-sm sm:text-base font-semibold text-terracotta dark:text-[#e88368]">
              {hero.roleLine}
            </p>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-ink/80 dark:text-palladian/80 max-w-2xl">
            <RichText segments={hero.intro} />
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#cases"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ink text-white dark:bg-palladian dark:text-[#12161d] text-xs sm:text-sm font-semibold hover:-translate-y-0.5 hover:shadow-md transition-all"
            >
              <span>{hero.ctaCases}</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-oatmeal dark:border-white/15 bg-white dark:bg-[#181e28] text-ink dark:text-palladian text-xs sm:text-sm font-medium hover:border-terracotta/60 hover:text-terracotta dark:hover:text-[#e88368] hover:-translate-y-0.5 transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>{hero.ctaCv}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-ink/75 dark:text-palladian/75">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 underline decoration-terracotta/50 underline-offset-4 hover:text-terracotta dark:hover:text-[#e88368] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 underline decoration-terracotta/50 underline-offset-4 hover:text-terracotta dark:hover:text-[#e88368] transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 underline decoration-terracotta/50 underline-offset-4 hover:text-terracotta dark:hover:text-[#e88368] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>{PROFILE.email}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-oatmeal/80 dark:border-white/10 bg-white dark:bg-[#181e28] p-5 shadow-xs">
            <p className="text-[11px] uppercase tracking-widest text-ink/55 dark:text-palladian/55 mb-2.5">
              {hero.workedAtLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {PROFILE.companiesShort.map((company) => (
                <a
                  key={company}
                  href="#experiencia"
                  className="px-2.5 py-1 rounded-lg bg-oatmeal/40 dark:bg-white/5 border border-oatmeal/70 dark:border-white/10 text-xs font-medium text-ink/85 dark:text-palladian/90 hover:border-terracotta/50 hover:text-terracotta dark:hover:text-[#e88368] transition-colors"
                >
                  {company}
                </a>
              ))}
            </div>
            <p className="mt-3 pt-3 border-t border-oatmeal/60 dark:border-white/10 text-xs text-ink/70 dark:text-palladian/70">
              <span className="text-flame mr-1.5">▸</span>
              <span className="font-medium text-ink dark:text-palladian">
                {hero.currentFocusLabel}:
              </span>{" "}
              {hero.currentRoleTitle}
            </p>
          </div>

          <div className="rounded-2xl bg-surface-dark text-palladian p-5 border border-white/10 shadow-lg space-y-4">
            <div className="flex items-center justify-between text-[11px] text-palladian/60">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-flame/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-oatmeal/50" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
              </div>
              <span>{hero.snapshotTitle}</span>
            </div>

            <div className="space-y-3">
              {hero.metrics.map((metric) => (
                <div
                  key={metric.value}
                  className="flex items-baseline gap-3 border-b border-white/10 pb-2.5 last:border-b-0 last:pb-0"
                >
                  <span className="shrink-0 text-base sm:text-lg font-bold text-flame">
                    {metric.value}
                  </span>
                  <span className="text-xs text-palladian/80 leading-relaxed">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-black/25 px-3 py-2 text-[11px] text-palladian/75 overflow-x-auto">
              <code>{hero.terminalLine}</code>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
