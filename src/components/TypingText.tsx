"use client";

import { useEffect, useState } from "react";

interface TypingTextProps {
  text: string;
  speedMs?: number;
  className?: string;
}

export function TypingText({ text, speedMs = 38, className }: TypingTextProps) {
  const [displayedCount, setDisplayedCount] = useState(text.length);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplayedCount(text.length);
      return;
    }

    setDisplayedCount(0);
    let current = 0;
    const interval = window.setInterval(() => {
      current += 1;
      setDisplayedCount(current);
      if (current >= text.length) {
        window.clearInterval(interval);
      }
    }, speedMs);

    return () => window.clearInterval(interval);
  }, [text, speedMs]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{text.slice(0, displayedCount)}</span>
      <span
        aria-hidden="true"
        className="inline-block w-[0.5ch] ml-0.5 border-b-[3px] border-flame align-baseline animate-cursor-blink"
      >
        &nbsp;
      </span>
    </span>
  );
}
