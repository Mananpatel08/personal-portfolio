import { approach } from "@/lib/data/approach";
import { cn } from "@/lib/utils";

const icons: Record<string, string> = {
  "01": "M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5 5 6",
  "02": "M3 7l9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4",
  "03": "M3 12h17M13 5l7 7-7 7M4 5v3M4 16v3",
  "04": "M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM8 12l3 3 5-6",
};

export function ApproachSteps({ mode = "cards" }: { mode?: "timeline" | "cards" }) {
  const cards = mode === "cards";

  return (
    <section className="mt-14 border-t border-line pt-9 sm:mt-21 sm:pt-14">
      <h2 className="max-w-[22ch] text-h2-medium tracking-tight text-ink">
        Four steps, in the order I actually work in.
      </h2>
      <ol className={cn(
        "mt-7 grid md:mt-9.5",
        cards
          ? "gap-[clamp(10px,1.3vw,15px)] rounded-[17px] bg-[#dad9d6] p-[clamp(8px,1vw,11px)] md:grid-cols-2 md:rounded-[19px] dark:bg-[#383531]"
          : "gap-7.5 lg:grid-cols-4",
      )}>
        {approach.map((step) => (
          <li
            key={step.id}
            className={cn(
              cards
                ? "rounded-[13px] bg-raised px-4.5 py-4.5 md:rounded-[17px] md:px-6.5 md:py-5 dark:bg-surface"
                : "relative pl-13.5 lg:pl-0",
              !cards && "after:absolute after:top-10.5 after:bottom-[-22px] after:left-[17px] after:w-px after:bg-line last:after:hidden lg:after:right-[-20px] lg:after:top-[17px] lg:after:left-11 lg:after:h-px lg:after:w-auto",
            )}
          >
            <div className={cards ? "flex items-center gap-2.5 md:gap-3" : undefined}>
              <span className={cn(
                "grid size-8.5 shrink-0 place-items-center bg-accent-wash text-accent",
                cards ? "rounded-inner" : "absolute top-0 left-0 rounded-full lg:static",
              )}>
                <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
                  <path d={icons[step.id]} />
                </svg>
              </span>
              <h3 className={cn(
                "text-lg leading-tight font-[560] tracking-tight text-ink",
                cards ? "md:text-xl md:leading-tight" : "pt-1 lg:mt-4 lg:pt-0 lg:text-[clamp(17px,1.63vw,20px)]",
              )}>
                {step.title}
              </h3>
              {cards && <span className="ml-auto font-mono text-xs text-ink-soft">{step.id}</span>}
            </div>
            <p className={cn(
              "mt-2.5 text-pretty leading-[1.55] font-[440] text-ink-soft",
              cards ? "text-[15px]" : "text-[14.5px]",
            )}>
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
