import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ContactBand } from "@/components/home/ContactBand";
import { fragments } from "@/lib/data/playground";

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Small technical ideas pulled out of real projects — token-bound webhooks, per-step form persistence, overlapping transcript chunks, and a few others.",
};

const illustrations = new Map([
  ["step-persistence", ["Loan application", "06 / 13", "5 steps saved", "Resume →"]],
  ["signal-inventory", ["Inventory · M", "Order +1", "12 → 11", "✓ Synced"]],
  ["search-decision", ["Search router", "Agent", "Recent event?", "Search →"]],
]);

function NoteIllustration({ id }: { id: string }) {
  const illustration = illustrations.get(id);
  if (!illustration) return null;
  const [title, label, detail, status] = illustration;

  return (
    <div
      aria-hidden="true"
      className="grid min-h-38 place-items-center rounded-inner bg-paper px-2 py-4 font-mono text-xs text-ink-soft"
      style={{
        backgroundImage: "radial-gradient(var(--color-line) 1px, transparent 1px)",
        backgroundSize: "12px 12px",
      }}
    >
      <div className="grid w-full max-w-[270px] gap-3.5 rounded-xl border border-line bg-raised p-4 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-1">
          <span className="font-medium text-ink">{title}</span>
          <span className="rounded-md bg-accent-wash px-2 py-1 text-accent">{label}</span>
        </div>
        {id === "step-persistence" && (
          <div className="flex h-2 gap-0.5">
            {Array.from({ length: 13 }, (_, step) => (
              <span key={step} className="flex-1 rounded-sm bg-chip nth-[-n+5]:bg-accent" />
            ))}
          </div>
        )}
        <div className="flex flex-wrap justify-between gap-1">
          <span>{detail}</span>
          <span className="text-green-800 dark:text-green-300">{status}</span>
        </div>
      </div>
    </div>
  );
}

export default function PlaygroundPage() {
  return (
    <>
      <Container>
        <header className="flex flex-col gap-4 pt-10 pb-9 md:flex-row md:items-end md:justify-between md:pt-14">
          <h1 className="text-display">Playground</h1>
          <p className="max-w-[41ch] text-body-md-regular text-ink-soft">
            Small ideas from real projects. A closer look at the decisions that made them work.
          </p>
        </header>

        <ul className="columns-1 gap-4 min-[721px]:columns-2 min-[981px]:columns-3">
          {fragments.map((fragment) => (
            <li key={fragment.id} className="mb-4 break-inside-avoid">
              <article className="card grid gap-4 p-5.5">
                <div className="flex">
                  {fragment.fromSlug ? (
                    <Link
                      href={`/work/${fragment.fromSlug}`}
                      className="pill transition-colors duration-300 hover:bg-ink/12 hover:text-ink"
                    >
                      {fragment.from}
                    </Link>
                  ) : (
                    <span className="pill">{fragment.from}</span>
                  )}
                </div>

                <h2 className="text-2xl leading-[1.14] font-[550] tracking-[-0.036em] text-balance">
                  {fragment.title}
                </h2>

                <NoteIllustration id={fragment.id} />
                <p className="text-[15px] leading-[1.58] text-ink-soft">{fragment.note}</p>

                {fragment.snippet && (
                  <code className="min-w-0 rounded-inner bg-ink p-4 font-mono text-xs leading-relaxed wrap-anywhere whitespace-pre-wrap text-paper dark:bg-paper-sunk dark:text-ink">
                    {fragment.snippet}
                  </code>
                )}

                <ul className="flex flex-wrap gap-2 border-t border-line pt-4">
                  {fragment.tags.map((tag) => (
                    <li key={tag} className="pill">{tag}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>
      </Container>

      <div className="mt-28 sm:mt-36">
        <ContactBand />
      </div>
    </>
  );
}
