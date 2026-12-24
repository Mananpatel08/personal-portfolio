"use client";

import { useRef, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { IconRoute } from "@/components/ui/icons";
import { approach } from "@/lib/data/approach";
import { cn } from "@/lib/utils";

export function ApproachCard({ className }: { className?: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const delta =
      e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : e.key === "Home" ? -active : e.key === "End" ? approach.length - 1 - active : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + approach.length) % approach.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <Card className={cn("flex min-h-64 flex-col p-3.5 sm:min-h-[20rem] sm:p-5 lg:min-h-0", className)}>
      <div>
        <Pill icon={<IconRoute />}>How I work</Pill>
      </div>

      {/* Share one grid cell so even the longest step leaves the tabs in place. */}
      <div className="mt-auto grid items-end pt-6 sm:pt-10 lg:pt-6">
        {approach.map((step, i) => (
          <div
            key={step.id}
            id={`approach-panel-${step.id}`}
            role="tabpanel"
            aria-labelledby={`approach-tab-${step.id}`}
            inert={i !== active}
            aria-hidden={i !== active}
            tabIndex={0}
            className={cn(
              "col-start-1 row-start-1 transition-[opacity,translate] ease-soft",
              i === active
                ? "translate-y-0 opacity-100 motion-safe:delay-100 duration-300"
                : "-translate-y-2 opacity-0 duration-100",
            )}
          >
            <h2 className="text-h2-medium text-ink">
              {step.id}&nbsp;{step.title}
            </h2>
            <p className="mt-2 text-body-sm-regular text-ink-soft">{step.body}</p>
          </div>
        ))}
      </div>

      <div
        role="tablist"
        aria-label="How I work"
        onKeyDown={onKeyDown}
        className="relative mt-4 flex sm:mt-5 rounded-full bg-chip p-[3px]"
      >
        <div aria-hidden="true" className="absolute inset-[3px]">
          <div
            className="h-full rounded-full bg-ink transition-transform duration-400 ease-soft"
            style={{
              width: `${100 / approach.length}%`,
              transform: `translateX(${active * 100}%)`,
            }}
          />
        </div>
        {approach.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`approach-tab-${s.id}`}
              aria-selected={selected}
              aria-controls={`approach-panel-${s.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "relative flex h-10 flex-1 items-center justify-center rounded-full text-body-2xs-medium min-w-0 transition-colors duration-300",
                selected
                  ? "text-paper"
                  : "text-ink-soft hover:text-ink",
              )}
            >
              Step <span className="ml-1 tabular-nums">{s.id}</span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
