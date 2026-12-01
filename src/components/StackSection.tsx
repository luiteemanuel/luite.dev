import { Award } from "lucide-react";
import type { PortfolioContent } from "@/data/portfolio";

interface StackSectionProps {
  stack: PortfolioContent["stack"];
}

export function StackSection({ stack }: StackSectionProps) {
  return (
    <section
      id="stack"
      className="py-16 sm:py-24 border-b border-oatmeal/60 dark:border-white/10"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="space-y-2">
          <p className="text-xs text-terracotta dark:text-[#e88368] font-medium">
            {stack.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-ink dark:text-palladian">
            {stack.title}
          </h2>
          <p className="text-xs sm:text-sm text-ink/75 dark:text-palladian/75 max-w-xl">
            {stack.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {stack.categories.map((category) => (
            <div
              key={category.title}
              className="rounded-2xl border border-oatmeal/85 dark:border-white/10 bg-white dark:bg-[#181e28] p-5 space-y-3"
            >
              <h3 className="text-sm font-bold text-ink dark:text-palladian pb-2 border-b border-oatmeal/60 dark:border-white/10">
                {category.title}
              </h3>
              <ul className="space-y-2 text-xs text-ink/80 dark:text-palladian/80">
                {category.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-flame shrink-0 mt-0.5">▸</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="rounded-2xl border border-oatmeal/85 dark:border-white/10 bg-oatmeal/25 dark:bg-[#181e28] p-5 space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-oatmeal/60 dark:border-white/10">
              <Award className="w-4 h-4 text-terracotta dark:text-[#e88368]" />
              <h3 className="text-sm font-bold text-ink dark:text-palladian">
                {stack.certificationsTitle}
              </h3>
            </div>
            <ul className="space-y-2.5 text-xs">
              {stack.certifications.map((cert) => (
                <li key={cert.name} className="leading-snug">
                  <span className="block font-medium text-ink dark:text-palladian">
                    {cert.name}
                  </span>
                  <span className="text-[11px] text-ink/60 dark:text-palladian/60">
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
