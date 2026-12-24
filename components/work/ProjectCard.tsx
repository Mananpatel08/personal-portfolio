import Link from "next/link";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { Tag } from "@/components/ui/Tag";
import { IconArrow } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/data/projects";
import { ProjectCover } from "./ProjectCover";
import styles from "./projectCard.module.css";

type ProjectCardProps = {
  project: Project;
  mode?: "gallery" | "folder";
};

export function ProjectCard({ project, mode = "gallery" }: ProjectCardProps) {
  const href = `/work/${project.slug}`;
  const cover = (
    <Link href={href} aria-label={`View ${project.name} case study`} className="block rounded-[10px]">
      <div aria-hidden="true">
        <ProjectCover kind={project.cover} className="rounded-[10px]!" />
      </div>
    </Link>
  );
  const tags = (
    <ul className={mode === "folder" ? "flex shrink-0 gap-1 whitespace-nowrap" : "mt-auto flex flex-wrap gap-1.5 pt-2"}>
      {project.gallery.tags.map((tech) => (
        <Tag key={tech} className="border-transparent bg-chip">
          {mode === "folder" && tech === "Django REST Framework" ? (
            <>
              <span className="@max-[300px]:hidden">{tech}</span>
              <abbr className="no-underline @min-[300px]:hidden" title={tech}>DRF</abbr>
            </>
          ) : tech}
        </Tag>
      ))}
    </ul>
  );
  const title = (
    <h2 className={cn(
      "text-h3-medium tracking-tight lg:text-h2-medium",
      mode === "gallery" ? "flex min-h-10 items-center pr-12" : "shrink-0 @max-[300px]:text-h4-medium",
    )}>
      <Link href={href} className="ulink">{project.name}</Link>
    </h2>
  );
  const description = (
    <p className="mt-2 text-body-sm-regular text-ink-soft lg:text-body-md-regular">
      {project.gallery.description}
    </p>
  );

  if (mode === "folder") {
    return (
      <article className={styles.folder}>
        <div className={styles.tab}>
          <svg
            aria-hidden="true" width="16" height="16" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"
            className="text-accent"
          >
            <path d="M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18" />
          </svg>
          {project.context}
        </div>
        <div className="flex flex-1 flex-col rounded-card rounded-tl-none bg-surface p-2.5 sm:p-3.5">
          {cover}
          <div className="@container mx-0.5 mt-3 mb-0.5 sm:mx-1 sm:mt-4 sm:mb-1">
            <div className="flex flex-wrap items-center justify-between gap-2 @max-[300px]:[&_li]:px-1.5">
              {title}
              {tags}
            </div>
            {description}
          </div>
        </div>
      </article>
    );
  }

  return (
    <Card as="article" className="flex h-full flex-col p-2.5 lg:p-3">
      {cover}
      <div className="flex flex-1 flex-col gap-3 px-2 pt-4 pb-2 lg:p-4 lg:pb-3">
        <div className="flex items-center justify-between">
          <Pill icon={<span className="block size-1.5 rounded-full bg-accent" />}>
            {project.context}
          </Pill>
          <span className="text-body-2xs-regular text-ink-soft">{project.year}</span>
        </div>
        <div className="relative">
          {title}
          {description}
          <details className="group">
            <summary
              aria-label={`Details for ${project.name}`}
              className="absolute top-0 right-0 grid size-10 cursor-pointer list-none place-items-center rounded-full border border-line transition-colors group-open:bg-ink group-open:text-paper hover:bg-ink hover:text-paper [&::-webkit-details-marker]:hidden"
            >
              <IconArrow width={20} height={20} className="group-open:hidden" />
              <span aria-hidden="true" className="hidden text-xl group-open:block">−</span>
            </summary>
            <div className="mt-3 border-t border-line pt-3">
              <p className="mb-2 text-body-sm-regular text-ink-soft">{project.role}</p>
              <ArrowLink href={href}>Read case study</ArrowLink>
            </div>
          </details>
        </div>
        {tags}
      </div>
    </Card>
  );
}
