import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { IconArrow } from "@/components/ui/icons";
import { profile } from "@/lib/data/profile";
import styles from "./contactBand.module.css";

type ContactBandProps =
  | { mode: "gradient"; heading: string; compactMobile?: boolean }
  | { mode: "minimal"; heading: string; description: string };

function Envelope() {
  return (
    <svg
      viewBox="0 0 110 98"
      aria-hidden="true"
      className="w-19 shrink-0 -rotate-9 drop-shadow-[0_7px_5px_#36160519] md:w-25"
    >
      <path fill="#9e391b" d="M5 42 50 10Q55 6 60 10L105 42V86Q105 91 99 91H11Q5 91 5 85Z" />
      <g className="motion-safe:transition-transform motion-safe:duration-350 motion-safe:group-hover:-translate-y-1.5 motion-safe:group-focus-within:-translate-y-1.5">
        <rect x="16" y="14" width="78" height="62" rx="5" fill="#fffcf7" stroke="#30170719" />
        <path d="M26 30h33m-33 7h50m-50 7h32" stroke="#d5ccc3" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <path d="M5 42 56 70 105 42V85Q105 91 99 91H11Q5 91 5 85Z" fill="#e88049" />
      <path d="M6 88 50 61Q55 58 60 61L104 88Q103 92 98 92H12Q7 92 6 88" fill="#c65427" />
    </svg>
  );
}

export function ContactBand(props: ContactBandProps) {
  if (props.mode === "minimal") {
    return (
      <Container>
        <section
          aria-labelledby="contact-heading"
          className="card group flex flex-col items-start gap-5 p-6 md:flex-row md:items-center md:gap-6 md:p-8"
        >
          <Envelope />
          <div className="md:mr-auto">
            <h2 id="contact-heading" className="text-[clamp(1.625rem,3vw,2.25rem)] leading-[1.13] font-[550] tracking-[-0.04em] text-balance">
              {props.heading}
            </h2>
            <p className="mt-2 text-body-md-regular text-ink-soft">{props.description}</p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-ink px-5 py-3 text-body-sm-medium text-paper transition-colors after:absolute after:inset-0 after:rounded-card group-hover:bg-accent"
          >
            Get in touch
            <IconArrow className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
          </Link>
        </section>
      </Container>
    );
  }

  return (
    <Container className={props.compactMobile ? "max-sm:px-4" : undefined}>
      <section aria-labelledby="contact-heading" className={styles.banner} data-compact={props.compactMobile}>
        <div className="text-body-2xs-medium">{profile.availability.label}</div>
        <h2 id="contact-heading" className="mt-5 text-balance">
          {props.heading}
        </h2>
        <p className="mt-4 max-w-[46ch] text-balance text-body-sm-regular sm:text-body-md-regular">
          Tell me what you’re building, where you’re stuck, or who you’re looking to hire.
        </p>
        <Link
          href="/contact"
          className="mt-7 inline-flex shrink-0 items-center gap-3 rounded-full bg-surface px-5 py-3 text-body-sm-medium text-ink shadow-card transition-colors hover:text-accent"
        >
          Get in touch <IconArrow />
        </Link>
      </section>
    </Container>
  );
}
