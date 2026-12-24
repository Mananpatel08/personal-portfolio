import Link from "next/link";
import { Pill } from "@/components/ui/Pill";
import type { Project } from "@/lib/data/projects";
import { ProjectCover } from "./ProjectCover";
import styles from "./projectRow.module.css";

function Thumbnail({ project }: { project: Project }) {
  const { cover, name } = project;
  if (cover !== "timely" && cover !== "steps" && cover !== "migrate") {
    return <ProjectCover kind={cover} />;
  }

  return (
    <div className={`${styles.art} ${styles[cover]}`}>
      <div className={styles.window}>
        <div className={styles.bar}>{name}</div>
        <div className={styles.screen}>
          {cover === "timely" && (
            <>
              <strong>My tasks</strong>
              {["Review deployment", "Update client records", "Log weekly hours"].map((task) => (
                <div className={styles.task} key={task}>{task}</div>
              ))}
            </>
          )}
          {cover === "steps" && (
            <>
              <strong>Loan applications</strong>
              <div className={styles.bars}>
                {[32, 48, 38, 67, 52, 74, 66, 82, 98].map((height) => (
                  <span key={height} style={{ height: `${height}%` }} />
                ))}
              </div>
              Application activity
            </>
          )}
          {cover === "migrate" && (
            <>
              <span>$</span> pip install mssql2mysql<br /><br />
              SQL Server → MySQL<br />
              Reading config.yaml<br />
              <span>✓ Migration complete</span><br />
              $ ▋
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectRow({ project }: { project: Project }) {
  return (
    <li className={styles.row}>
      <Link href={`/work/${project.slug}`} className={styles.link}>
        <div className={styles.details}>
          <Pill>{project.context}</Pill>
          <div>
            <h3 className="text-h3-medium tracking-tight sm:text-h1-medium lg:text-[2.375rem]">
              {project.name}
            </h3>
            <p className="mt-2 max-w-[46ch] text-body-sm-regular text-ink-soft sm:mt-4 lg:text-body-md-regular">
              <span className="min-[512px]:hidden">{project.tagline}</span>
              <span className="max-[512px]:hidden">{project.homeSummary ?? project.summary}</span>
            </p>
          </div>
        </div>
        <div aria-hidden="true" className={styles.thumbnail}>
          <Thumbnail project={project} />
        </div>
      </Link>
    </li>
  );
}
