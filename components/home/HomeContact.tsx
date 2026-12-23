import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { IconArrow } from "@/components/ui/icons";
import { profile } from "@/lib/data/profile";
import styles from "./homeContact.module.css";

export function HomeContact() {
  return (
    <Container>
      <section aria-labelledby="home-contact">
        <div className={styles.banner}>
          <div className="text-body-2xs-medium">
            {profile.availability.label}
          </div>
          <h2 id="home-contact" className="mt-5 text-balance">
            Need a hand with your backend?
          </h2>
          <p className="mt-4 max-w-[46ch] text-balance text-body-sm-regular sm:text-body-md-regular">
            Tell me what you’re building, where you’re stuck, or who you’re looking to hire.
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-surface px-5 py-3 text-body-sm-medium text-ink shadow-card transition-colors hover:text-accent"
          >
            Get in touch <IconArrow />
          </Link>
        </div>
      </section>
    </Container>
  );
}
