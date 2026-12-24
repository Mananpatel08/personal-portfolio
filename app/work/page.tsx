import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ContactBand } from "@/components/home/ContactBand";
import { ProjectGallery } from "@/components/work/ProjectGallery";
import { ProjectCard } from "@/components/work/ProjectCard";
import { projects } from "@/lib/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Production platforms and personal projects — CRM and project management, multi-tenant loan software, a database migration CLI on PyPI, and a few things built out of curiosity.",
};

export default function WorkPage() {
  return (
    <>
      <Container className="max-sm:px-4">
        <ProjectGallery
          items={projects.map((project) => ({
            slug: project.slug,
            context: project.context,
            card: <ProjectCard project={project} mode="folder" />,
          }))}
        />
      </Container>

      <div className="mt-14 sm:mt-36">
        <ContactBand
          mode="minimal"
          heading="Have a project in mind?"
          description="Tell me what you’re building and where you could use a hand."
        />
      </div>
    </>
  );
}
