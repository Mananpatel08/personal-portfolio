import { Container } from "@/components/layout/Container";
import { ExperienceCard } from "./bento/ExperienceCard";
import { PackageCard } from "./bento/PackageCard";
import { MusicCard } from "./bento/MusicCard";
import { ApproachCard } from "./bento/ApproachCard";
import { LocationCard } from "./bento/LocationCard";
import { HobbyCard } from "./bento/HobbyCard";

export function Bento() {
  return (
    <Container>
      <section
        aria-label="At a glance"
        className="grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-flow-row-dense md:grid-cols-2 lg:auto-rows-fr lg:grid-cols-4 lg:gap-5"
      >
        <ExperienceCard />
        <MusicCard className="md:col-span-2" />
        <PackageCard />
        <LocationCard />
        <HobbyCard />
        <ApproachCard className="md:col-span-2" />
      </section>
    </Container>
  );
}
