"use client";

import { useState } from "react";
import { Check, Copy, FileText, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE, type PortfolioContent } from "@/data/portfolio";

interface ContactFooterProps {
  contact: PortfolioContent["contact"];
}

export function ContactFooter({ contact }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contato" className="pt-16 pb-12 sm:pt-20 sm:pb-14">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="rounded-2xl border border-oatmeal/85 dark:border-white/10 bg-oatmeal/20 dark:bg-[#181e28] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs text-terracotta dark:text-[#e88368] font-medium">
              {contact.eyebrow}
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-ink dark:text-palladian">
              {contact.title}
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-ink/75 dark:text-palladian/75">
              {contact.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ink text-white dark:bg-palladian dark:text-[#12161d] text-xs font-semibold hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-flame" />
                  <span>{contact.copiedEmail}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>{contact.copyEmail}</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-oatmeal dark:border-white/15 bg-white dark:bg-[#12161d] text-ink dark:text-palladian text-xs font-medium hover:border-terracotta/60 hover:text-terracotta dark:hover:text-[#e88368] transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>{contact.downloadCv}</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-oatmeal/60 dark:border-white/10 text-xs text-ink/60 dark:text-palladian/60">
          <p>{contact.footerNote}</p>

          <div className="flex items-center gap-5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-terracotta dark:hover:text-[#e88368] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-terracotta dark:hover:text-[#e88368] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-terracotta dark:hover:text-[#e88368] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
