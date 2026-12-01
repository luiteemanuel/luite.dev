import { GraduationCap } from "lucide-react";
import type { PortfolioContent } from "@/data/portfolio";
import { RichText } from "./RichText";

interface ExperienceSectionProps {
  experience: PortfolioContent["experience"];
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <section
      id="experiencia"
      className="py-16 sm:py-24 border-b border-oatmeal/60 dark:border-white/10"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="space-y-2 mb-12">
          <p className="text-xs text-terracotta dark:text-[#e88368] font-medium">
            {experience.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-ink dark:text-palladian">
            {experience.title}
          </h2>
          <p className="text-xs sm:text-sm text-ink/75 dark:text-palladian/75 max-w-xl">
            {experience.subtitle}
          </p>
        </div>

        <div className="space-y-12">
          {experience.companies.map((company) => (
            <article
              key={company.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
            >
              <div className="md:col-span-4 md:sticky md:top-24 self-start space-y-2">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-oatmeal/60 dark:bg-white/10 border border-oatmeal dark:border-white/10 text-xs font-bold text-ink dark:text-palladian">
                    {company.monogram}
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-ink dark:text-palladian">
                      {company.company}
                    </h3>
                    <p className="text-[11px] text-ink/60 dark:text-palladian/60">
                      {company.location}
                    </p>
                  </div>
                </div>
                <p className="text-xs font-medium text-terracotta dark:text-[#e88368] pl-12 md:pl-0">
                  {company.period}
                </p>
              </div>

              <div className="md:col-span-8 relative pl-6 border-l border-oatmeal dark:border-white/15 space-y-7">
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-flame ring-4 ring-white dark:ring-[#12161d]"
                />

                {company.roles.map((role) => (
                  <div key={`${company.id}-${role.title}`} className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-sm sm:text-base font-bold text-ink dark:text-palladian">
                        {role.title}
                      </h4>
                      <span className="text-[11px] text-ink/55 dark:text-palladian/55">
                        {role.period}
                      </span>
                    </div>

                    <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed text-ink/80 dark:text-palladian/80">
                      {role.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="text-flame shrink-0 mt-0.5">▸</span>
                          <span>
                            <RichText segments={bullet} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {company.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-oatmeal/40 dark:bg-white/5 text-[11px] text-ink/75 dark:text-palladian/75"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-oatmeal/85 dark:border-white/10 bg-oatmeal/20 dark:bg-[#181e28] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white dark:bg-white/10 border border-oatmeal dark:border-white/10 text-terracotta dark:text-[#e88368] shrink-0">
              <GraduationCap className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-ink/55 dark:text-palladian/55">
                {experience.educationTitle}
              </p>
              <h3 className="text-sm sm:text-base font-bold text-ink dark:text-palladian">
                {experience.education.degree}
              </h3>
              <p className="text-xs text-ink/75 dark:text-palladian/75">
                {experience.education.institution}
              </p>
            </div>
          </div>
          <span className="text-xs font-medium text-terracotta dark:text-[#e88368] shrink-0">
            {experience.education.period}
          </span>
        </div>
      </div>
    </section>
  );
}
