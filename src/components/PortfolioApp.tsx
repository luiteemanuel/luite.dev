"use client";

import { useEffect, useState } from "react";
import { PORTFOLIO_DATA, type Lang } from "@/data/portfolio";
import { AboutSection } from "./AboutSection";
import { CaseStudiesSection } from "./CaseStudiesSection";
import { ContactFooter } from "./ContactFooter";
import { ExperienceSection } from "./ExperienceSection";
import { Hero } from "./Hero";
import { Navbar } from "./Navbar";
import { ProjectsSection } from "./ProjectsSection";
import { StackSection } from "./StackSection";

export function PortfolioApp() {
  const [lang, setLang] = useState<Lang>("pt");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const handleToggleLang = () => {
    setLang((prev) => {
      const next = prev === "pt" ? "en" : "pt";
      document.documentElement.lang = next === "pt" ? "pt-BR" : "en";
      return next;
    });
  };

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch {
        // Ignore storage errors in restricted environments
      }
      return next;
    });
  };

  const content = PORTFOLIO_DATA[lang];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        nav={content.nav}
        lang={lang}
        onToggleLang={handleToggleLang}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
      />
      <main className="flex-1">
        <Hero hero={content.hero} />
        <CaseStudiesSection cases={content.cases} />
        <ProjectsSection projects={content.projects} />
        <StackSection stack={content.stack} />
        <AboutSection about={content.about} />
        <ExperienceSection experience={content.experience} />
      </main>
      <ContactFooter contact={content.contact} />
    </div>
  );
}
