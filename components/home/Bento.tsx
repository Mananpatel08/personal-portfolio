import { Container } from "@/components/layout/Container";
import { ExperienceCard } from "./bento/ExperienceCard";
import { PackageCard } from "./bento/PackageCard";
import { MusicCard } from "./bento/MusicCard";
import { ApproachCard } from "./bento/ApproachCard";
import { LocationCard } from "./bento/LocationCard";
import { HobbyCard } from "./bento/HobbyCard";

export function Bento() {
  return (
    <Container className="max-sm:px-4">
      <section
        aria-label="At a glance"
        className="grid grid-cols-2 gap-2.5 sm:gap-4 grid-flow-row-dense lg:auto-rows-fr lg:grid-cols-4 lg:gap-5"
      >
        <ExperienceCard className="max-[360px]:col-span-2" />
        <MusicCard className="col-span-2" />
        <PackageCard className="max-[360px]:col-span-2" />
        <LocationCard />
        <HobbyCard />
        <ApproachCard className="col-span-2" />
      </section>
    </Container>
  );
}
