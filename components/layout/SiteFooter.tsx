import Image from "next/image";
import Link from "next/link";
import { IconGithub, IconLinkedin, IconMail, IconPackage } from "@/components/ui/icons";
import { nav } from "@/lib/data/nav";
import { profile } from "@/lib/data/profile";
import { featuredProjects } from "@/lib/data/projects";
import { Container } from "./Container";

const icons = {
  GitHub: IconGithub,
  LinkedIn: IconLinkedin,
  PyPI: IconPackage,
  Email: IconMail,
};

const columns = [
  { title: "Explore", links: nav },
  {
    title: "Projects",
    links: featuredProjects.map(({ name, slug }) => ({
      label: name,
      href: `/work/${slug}`,
    })),
  },
];

export function SiteFooter() {
  return (
    <footer className="isolate mt-20 bg-paper-sunk sm:mt-28">
      <div className="relative z-10 rounded-b-[clamp(1rem,2vw,2rem)] bg-paper">
        <Container className="pb-10 sm:pb-14">
          <div className="grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-[2fr_1fr_1fr] md:gap-x-12">
            <div className="col-span-2 md:col-span-1">
              <Link
                href="/"
                className="group inline-flex items-center gap-2.5 text-body-md-semibold text-ink"
              >
                <Image src="/icon.svg" alt="" width={32} height={32} unoptimized />
                <span className="ulink">{profile.name}</span>
              </Link>
              <p className="mt-5 max-w-[36ch] text-body-sm-regular text-ink-soft">
                Python developer based in {profile.location.city}, {profile.location.country}.
                I build APIs, real-time applications and tools that help teams manage their work.
              </p>
              <ul className="-ml-3 mt-4 flex">
                {profile.links.map(({ label, href }) => {
                  const Icon = icons[label];
                  return (
                    <li key={label}>
                      <a
                        href={href}
                        aria-label={label}
                        target={href.startsWith("https:") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="grid size-11 place-items-center text-ink-soft transition-colors hover:text-accent"
                      >
                        <Icon width={18} height={18} />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {columns.map(({ title, links }) => (
              <nav key={title} aria-label={`Footer ${title}`}>
                <h2 className="text-h5-medium text-ink">{title}</h2>
                <ul className="mt-4 space-y-1 text-body-sm-regular text-ink-soft">
                  {links.map(({ label, href }) => (
                    <li key={href}>
                      <Link href={href} className="group inline-block py-1.5 hover:text-ink">
                        <span className="ulink">{label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-12 flex items-center justify-between gap-3 rounded-lg bg-surface px-4 py-4 text-body-2xs-regular text-ink-soft sm:px-6 sm:py-5 sm:text-body-sm-regular">
            <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
            <a href="#top" aria-label="Back to top" className="ulink shrink-0">
              <span className="hidden sm:inline">Back to top </span>↑
            </a>
          </div>
        </Container>
      </div>

      {/* The footer slides over the wordmark until the last stretch of scrolling. */}
      <div
        aria-hidden="true"
        className="pointer-events-none bottom-0 select-none motion-safe:sticky"
      >
        <svg viewBox="0 0 1000 288" className="block w-full fill-ink/15">
          <text
            x="0"
            y="272"
            fontSize="344"
            fontWeight="500"
            letterSpacing="-0.065em"
            textLength="980"
            lengthAdjust="spacingAndGlyphs"
          >
            {profile.firstName}
          </text>
        </svg>
      </div>
    </footer>
  );
}
