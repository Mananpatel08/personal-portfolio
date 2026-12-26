import { Container } from "@/components/layout/Container";
import { profile } from "@/lib/data/profile";
import { Avatar } from "./Avatar";
import { HeroStrip } from "./HeroStrip";

export function Hero() {
  return (
    <Container className="max-sm:px-4">
      <section className="pt-12 pb-9 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
        <Avatar className="rounded-[12px]! sm:rounded-[16px]!" />

        {/* One sentence, two levels: the muted clause carries the facts. */}
        <h1 className="mt-5 max-w-[17ch] text-pretty text-display leading-[1.015] text-ink sm:mt-9 sm:max-w-[30ch]">
          {profile.headline.lead}{" "}
          <span className="text-ink-faint">{profile.headline.muted}</span>
        </h1>

        <p className="mt-4 max-w-[58ch] text-body-md-regular text-ink-soft sm:mt-7">
          {profile.intro}
        </p>

        <div className="mt-6 max-w-3xl sm:mt-11">
          <HeroStrip />
        </div>
      </section>
    </Container>
  );
}
