import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ContactBand } from "@/components/home/ContactBand";
import { Avatar } from "@/components/home/Avatar";
import { ProfileCard } from "./ProfileCard";
import { approach } from "@/lib/data/approach";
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

        <section className="mt-24 border-t border-line pt-12 sm:mt-32 sm:pt-16">
          <h2 className="max-w-[22ch] text-h2-medium text-ink">
            The tools I reach for, and roughly in what order.
          </h2>

          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-7 sm:mt-12 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-4">
            {stack.map((group) => (
              <div key={group.label}>
                <p className="font-mono text-caption-sm-regular tracking-[0.08em] uppercase text-ink-faint">
                  {group.label}
                </p>
                <ul className="mt-4 space-y-2 border-t border-line pt-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className={
                        group.primary?.includes(item)
                          ? "text-body-sm-medium text-ink"
                          : "text-body-sm-medium text-ink-soft"
                      }
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 border-t border-line pt-12 sm:mt-32 sm:pt-16">
          <h2 className="max-w-[22ch] text-h2-medium text-ink">
            Four steps, in the order I actually work in.
          </h2>

          <ol className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
            {approach.map((step) => (
              <li key={step.id} className="border-t border-line pt-6">
                <p className="font-mono text-caption-sm-regular tabular-nums text-ink-faint">
                  {step.id}
                </p>
                <h3 className="mt-2 text-h5-medium text-ink">{step.title}</h3>
                <p className="mt-3 max-w-[48ch] text-body-sm-regular text-ink-soft">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </section>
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
