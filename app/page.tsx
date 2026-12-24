import { Container } from "@/components/layout/Container";
import { Hero } from "@/components/home/Hero";
import { Bento } from "@/components/home/Bento";
import { WhatIBuild } from "@/components/home/WhatIBuild";
import { ContactBand } from "@/components/home/ContactBand";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ProjectRow } from "@/components/work/ProjectRow";
import { featuredProjects } from "@/lib/data/projects";

export default function HomePage() {
  const selected = featuredProjects.slice(0, 3);

  return (
    <>
      <Hero />
      <Bento />

      <Container className="mt-12 max-sm:px-4 sm:mt-28">
        <WhatIBuild />
      </Container>

      <Container className="mt-12 max-sm:px-4 sm:mt-28">
        <section aria-labelledby="selected-work">
          <div className="flex items-center justify-between gap-3">
            <h2 id="selected-work" className="text-h3-medium sm:text-h2-medium">
              Selected work
            </h2>
            <ArrowLink href="/work">All work</ArrowLink>
          </div>

          <ul className="mt-4 grid gap-2.5 sm:mt-8 sm:gap-4 lg:gap-5">
            {selected.map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
          </ul>
        </section>
      </Container>

      <div className="mt-12 sm:mt-28">
        <ContactBand mode="gradient" compactMobile heading="Need a hand with your backend?" />
      </div>
    </>
  );
}
