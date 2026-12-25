"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { Project } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

type GalleryItem = Pick<Project, "slug" | "context"> & { card: ReactNode };

export function ProjectGallery({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<Project["context"] | "All">("All");
  const categories = ["All", ...new Set(items.map((item) => item.context))] as const;
  const visible = items.filter((item) => filter === "All" || item.context === filter);

  const highlight = useRef<HTMLSpanElement>(null);
  const previousButton = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const pill = highlight.current;
    const from = previousButton.current;
    const to = pill?.parentElement ?? null;
    previousButton.current = to;
    if (!pill || !from || !to || from === to) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const start = from.getBoundingClientRect();
    const end = to.getBoundingClientRect();
    pill.animate(
      [
        { transform: `translateX(${start.left - end.left}px)`, width: `${start.width}px` },
        { transform: "none", width: `${end.width}px` },
      ],
      { duration: 400, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }, [filter]);

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-3 pt-4 pb-4 sm:gap-5 sm:pt-16 sm:pb-9">
        <h1 className="text-display text-ink">Work</h1>
        <div
          role="group"
          aria-label="Filter projects"
          className="isolate flex max-w-full rounded-full bg-chip p-[3px]"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
              className={cn(
                "relative min-h-10 rounded-full px-[clamp(0.5rem,10vw-1.5rem,1.5rem)] text-body-2xs-medium leading-tight transition-colors duration-300 sm:text-body-sm-medium",
                filter === category
                  ? "text-paper"
                  : "text-ink-soft hover:text-ink",
              )}
            >
              {filter === category && (
                <span
                  ref={highlight}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-ink"
                />
              )}
              {category}
            </button>
          ))}
        </div>
      </header>

      <p className="sr-only" role="status">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:gap-6">
        {visible.map(({ slug, card }) => (
          <div key={slug} className="min-w-0">{card}</div>
        ))}
      </div>
    </>
  );
}
