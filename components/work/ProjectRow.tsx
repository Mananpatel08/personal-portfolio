import Link from "next/link";
import { Tag } from "@/components/ui/Tag";
import { IconArrow } from "@/components/ui/icons";
import type { Project } from "@/lib/data/projects";
import { ProjectCover } from "./ProjectCover";

/**
 * An index entry rather than a card — the archive reads as a list of work,
 * with the project name doing the heavy lifting.
 */
export function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="md:first:col-span-2">
      <Link
        href={`/work/${project.slug}`}
        className="group grid gap-4"
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-caption-sm-regular tabular-nums text-ink-soft">
            {project.year}
          </span>
          <span className="text-caption-sm-regular text-ink-soft">
            {project.context}
          </span>
        </div>

        <div className="min-w-0">
          <h3 className="flex items-start gap-2 text-h2-medium text-ink sm:text-h1-medium">
            <span className="ulink">{project.name}</span>
            <IconArrow
              width={15}
              height={15}
              className="mt-2 shrink-0 text-ink-faint opacity-80 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
            />
          </h3>
          <p className="mt-3 max-w-[44ch] text-body-sm-regular text-ink-soft">
            {project.tagline}
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-2 gap-y-1.5">
            {project.stack.slice(0, 4).map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </ul>
        </div>

        <div className="-order-1">
          <ProjectCover kind={project.cover} className={project.cover === "timely" ? undefined : "max-h-[26rem]"} />
        </div>
      </Link>
    </li>
  );
}
