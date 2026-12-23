"use client";

import { useState, type ReactNode } from "react";
import type { Project } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

type GalleryItem = Pick<Project, "slug" | "context"> & { card: ReactNode };

export function ProjectGallery({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<Project["context"] | "All">("All");
  const categories = ["All", ...new Set(items.map((item) => item.context))] as const;
  const visible = items.filter((item) => filter === "All" || item.context === filter);

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-5 pt-10 pb-6 sm:pt-16 sm:pb-9">
        <h1 className="text-display text-ink">Work</h1>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
              className={cn(
                "min-h-10 rounded-full px-2 text-body-2xs-medium transition-colors sm:px-4 sm:text-body-sm-medium",
                filter === category
                  ? "bg-ink text-paper"
                  : "text-ink-soft hover:bg-chip hover:text-ink",
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </header>

      <p className="sr-only" role="status">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:gap-6">
        {visible.map(({ slug, card }) => (
          <div key={slug} className="min-w-0">{card}</div>
        ))}
      </div>
    </>
  );
}
