import { CopyButton } from "@/components/ui/CopyButton";
import { Container } from "@/components/layout/Container";
import { StatusPill } from "@/components/ui/StatusPill";
import { IconGithub, IconLinkedin, IconMail } from "@/components/ui/icons";
import { profile } from "@/lib/data/profile";

const socials = [
  { label: "GitHub", href: profile.links[0].href, Icon: IconGithub },
  { label: "LinkedIn", href: profile.links[1].href, Icon: IconLinkedin },
  { label: "Email", href: profile.links[3].href, Icon: IconMail },
];

export function ContactBand() {
  return (
    <Container>
      <section className="rounded-feature border border-line bg-surface p-6 sm:p-12 lg:p-16">
        <h2 className="max-w-[17ch] text-display text-ink">
          Need a hand with your backend?
        </h2>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-block text-[clamp(1rem,5.5vw,1.75rem)] font-medium text-ink transition-colors duration-300 hover:text-accent "
          >
            <span className="ulink">{profile.email}</span>
          </a>
          <CopyButton value={profile.email} label="Copy email address" />
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-3 sm:mt-11">
          <StatusPill />
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer noopener"
              aria-label={label}
              className="flex size-10 items-center justify-center rounded-full border border-line bg-surface text-ink-soft shadow-pill transition-all duration-400 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-0.5 hover:text-accent hover:shadow-card"
            >
              <Icon />
            </a>
          ))}
        </div>
      </section>
    </Container>
  );
}
