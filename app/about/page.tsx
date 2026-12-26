import type { Metadata } from "next";
import { Fragment } from "react";
import { Container } from "@/components/layout/Container";
import { ContactBand } from "@/components/home/ContactBand";
import { Avatar } from "@/components/home/Avatar";
import { ProfileCard } from "./ProfileCard";
import { ApproachSteps } from "./ApproachSteps";
import { profile } from "@/lib/data/profile";
import { stack } from "@/lib/data/stack";

export const metadata: Metadata = {
  title: "About",
  description:
    "Manan Patel — Python developer in Ahmedabad. Django REST Framework, FastAPI and PostgreSQL, mostly as the only backend person on the project.",
};

export default function AboutPage() {
  return (
    <>
      <Container>
        <header className="pt-10 pb-14 sm:pt-16 sm:pb-16">
          <div className="flex flex-col gap-7 sm:flex-row sm:items-start sm:gap-9">
            <Avatar size="large" />
            <h1 className="max-w-[20ch] text-pretty text-display text-ink">
              I learned most of this by being the only backend person on the
              project.
            </h1>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:col-span-7">
            {profile.about.map((paragraph, i) => (
              <p key={i} className="max-w-[60ch] text-body-md-regular text-ink sm:text-[17px] sm:leading-7">
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <ProfileCard mode="map" />
          </aside>
        </div>

        <section className="mt-13 grid gap-8 border-t border-line pt-9 sm:mt-21 sm:pt-14 lg:grid-cols-[30%_1fr] lg:gap-x-[5%]">
          <h2 className="text-h2-medium tracking-tight text-ink">Tools I reach for.</h2>
          <dl className="divide-y divide-line text-base leading-[1.55] sm:leading-[1.65]">
            {stack.map((group) => (
              <div
                key={group.label}
                className="grid gap-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[8rem_1fr] sm:gap-5 sm:py-5"
              >
                <dt className="font-semibold text-ink">{group.label}</dt>
                <dd className="text-pretty text-[15px] font-[440] text-ink-soft sm:text-base sm:leading-[1.65]">
                  {group.items.map((item, index) => (
                    <Fragment key={item}>
                      {index > 0 && ", "}
                      {group.primary?.includes(item) ? (
                        <strong className="whitespace-nowrap font-[540] text-ink">{item}</strong>
                      ) : (
                        <span className="whitespace-nowrap">{item}</span>
                      )}
                    </Fragment>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <ApproachSteps mode="timeline" />
      </Container>

      <div className="mt-28 sm:mt-36">
        <ContactBand
          mode="minimal"
          heading="Interested in working together?"
          description="I’d love to hear about your team and what you’re working on."
        />
      </div>
    </>
  );
}
