"use client";

import { Moon, Sun } from "lucide-react";
import type { Lang, PortfolioContent } from "@/data/portfolio";

interface NavbarProps {
  nav: PortfolioContent["nav"];
  lang: Lang;
  onToggleLang: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({
  nav,
  lang,
  onToggleLang,
  isDark,
  onToggleTheme,
}: NavbarProps) {
  const links = [
    { href: "#cases", label: nav.cases },
    { href: "#projetos", label: nav.projects },
    { href: "#stack", label: nav.stack },
    { href: "#sobre", label: nav.about },
    { href: "#experiencia", label: nav.experience },
    { href: "#contato", label: nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-oatmeal/60 dark:border-white/10 bg-white/85 dark:bg-[#12161d]/85 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="leading-none tracking-tight text-ink dark:text-palladian hover:text-terracotta dark:hover:text-[#e88368] transition-colors"
        >
          <span className="block text-[11px] text-ink/60 dark:text-palladian/60">
            luite
          </span>
          <span className="block text-base font-bold">emanuel</span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6 text-xs text-ink/75 dark:text-palladian/75"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-terracotta dark:hover:text-[#e88368] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={
              lang === "pt" ? "Switch language to English" : "Mudar idioma para Português"
            }
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-oatmeal/80 dark:border-white/15 text-xs font-medium text-ink/80 dark:text-palladian/85 hover:border-terracotta/50 hover:text-terracotta dark:hover:text-[#e88368] transition-colors cursor-pointer"
          >
            <span className={lang === "pt" ? "text-terracotta dark:text-[#e88368] font-bold" : "opacity-55"}>
              PT
            </span>
            <span className="opacity-40">/</span>
            <span className={lang === "en" ? "text-terracotta dark:text-[#e88368] font-bold" : "opacity-55"}>
              EN
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-oatmeal/80 dark:border-white/15 text-ink/80 dark:text-palladian/85 hover:border-terracotta/50 hover:text-terracotta dark:hover:text-[#e88368] transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
