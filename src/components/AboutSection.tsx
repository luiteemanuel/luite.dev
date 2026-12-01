import type { PortfolioContent } from "@/data/portfolio";
import { RichText } from "./RichText";

interface AboutSectionProps {
  about: PortfolioContent["about"];
}

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section
      id="sobre"
      className="py-16 sm:py-24 border-b border-oatmeal/60 dark:border-white/10"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="space-y-2 mb-8">
          <p className="text-xs text-terracotta dark:text-[#e88368] font-medium">
            {about.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-ink dark:text-palladian">
            {about.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-4 text-sm sm:text-base leading-relaxed text-ink/80 dark:text-palladian/80">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>
                <RichText segments={paragraph} />
              </p>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-oatmeal/85 dark:border-white/10 bg-oatmeal/20 dark:bg-[#181e28] p-5 sm:p-6 space-y-4">
              <p className="text-[11px] uppercase tracking-widest text-ink/55 dark:text-palladian/55 pb-2 border-b border-oatmeal/60 dark:border-white/10">
                {about.highlightsTitle}
              </p>
              <dl className="space-y-3.5 text-xs sm:text-sm">
                {about.highlights.map((item) => (
                  <div key={item.label} className="flex items-start gap-2.5">
                    <span className="text-flame shrink-0 mt-0.5">▸</span>
                    <div className="space-y-0.5">
                      <dt className="text-[11px] uppercase tracking-wider text-ink/55 dark:text-palladian/55">
                        {item.label}
                      </dt>
                      <dd className="font-medium text-ink dark:text-palladian">
                        {item.value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
