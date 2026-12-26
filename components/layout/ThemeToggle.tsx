"use client";

import { useEffect } from "react";

export function ThemeToggle({ className = "text-ink-soft hover:bg-chip hover:text-ink" }: { className?: string }) {
  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");

    function syncTheme() {
      try {
        const saved = localStorage.getItem("theme");
        document.documentElement.dataset.theme =
          saved === "light" || saved === "dark" ? saved : system.matches ? "dark" : "light";
      } catch {
        // Storage is unavailable. Keep the current tab's choice.
      }
    }

    system.addEventListener("change", syncTheme);
    window.addEventListener("storage", syncTheme);
    return () => {
      system.removeEventListener("change", syncTheme);
      window.removeEventListener("storage", syncTheme);
    };
  }, []);

  function switchTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // The switch still works when the browser blocks persistence.
    }
  }

  function toggleTheme() {
    if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(switchTheme);
    } else {
      switchTheme();
    }
  }

  const iconMotion = "origin-center motion-safe:transition-[rotate,scale,opacity] motion-safe:duration-300 motion-safe:ease-out";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`grid size-10 shrink-0 place-items-center rounded-full transition-colors ${className}`}
    >
      <span className="sr-only dark:hidden">Switch to dark mode</span>
      <span className="sr-only hidden dark:block">Switch to light mode</span>
      <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path className={`${iconMotion} dark:-rotate-90 dark:scale-50 dark:opacity-0`} d="M20.8 14.2A9.1 9.1 0 0 1 9.8 3.2a9.1 9.1 0 1 0 11 11Z" />
        <g className={`${iconMotion} rotate-90 scale-50 opacity-0 dark:rotate-0 dark:scale-100 dark:opacity-100`}>
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </g>
      </svg>
    </button>
  );
}
