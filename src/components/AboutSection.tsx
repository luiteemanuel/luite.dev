"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import type { PortfolioContent } from "@/data/portfolio";
import { Lightbox } from "./Lightbox";
import { RichText } from "./RichText";

interface AboutSectionProps {
  about: PortfolioContent["about"];
}

export function AboutSection({ about }: AboutSectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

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

          <div className="lg:col-span-5 space-y-3">
            <div
              className={
                about.photos.length === 1
                  ? "max-w-xs sm:max-w-sm lg:ml-auto"
                  : "grid grid-cols-2 gap-3"
              }
            >
              {about.photos.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`${about.photoHint}: ${photo.caption}`}
                  className="group relative w-full overflow-hidden rounded-2xl border border-oatmeal/85 dark:border-white/10 bg-oatmeal/20 aspect-[3/4] cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-flame"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center justify-center w-7 h-7 rounded-full bg-black/55 text-white opacity-80 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
            </div>
            <p
              className={`text-[11px] text-ink/55 dark:text-palladian/55 ${
                about.photos.length === 1 ? "lg:text-right" : "text-right"
              }`}
            >
              {about.photoHint}
            </p>
          </div>
        </div>
      </div>

      <Lightbox
        photos={about.photos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={setLightboxIndex}
      />
    </section>
  );
}
