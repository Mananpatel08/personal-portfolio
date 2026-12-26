import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";
import { IconArrow, IconBriefcase, IconMail, IconPin } from "@/components/ui/icons";
import { LocalTime } from "@/components/ui/LocalTime";
import { MapCredits } from "@/components/ui/MapCredits";
import { experience } from "@/lib/data/experience";
import { profile } from "@/lib/data/profile";
import { cn, formatMonth, formatRange } from "@/lib/utils";

type ProfileMode = "icons" | "map" | "id";

const [job, education] = experience;
const { city, country, offset } = profile.location;
const dates = formatRange(job.start, job.end);

function Fact({ label, icon, children }: {
  label: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={icon ? "relative py-4 pl-12" : undefined}>
      <dt className="mb-1 text-xs font-normal text-ink-soft">
        {icon && (
          <span aria-hidden="true" className="absolute top-4 left-0 grid size-8.5 place-items-center rounded-inner bg-chip [&_svg]:size-[18px]">
            {icon}
          </span>
        )}
        {label}
      </dt>
      <dd>{children}</dd>
    </div>
  );
}

function Email() {
  return (
    <a
      href={`mailto:${profile.email}`}
      className="flex items-center justify-between gap-2 text-body-sm-medium transition-colors hover:text-accent"
    >
      <span className="ulink [overflow-wrap:anywhere]">{profile.email}</span>
      <IconArrow width={18} height={18} className="shrink-0" />
    </a>
  );
}

function CityMap() {
  return (
    <div className="relative isolate flex h-35 flex-col items-start justify-between overflow-hidden rounded-inner px-3.5 py-3">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#f3f1eb_1%,transparent_77%),url('/ahmedabad.webp')] bg-cover bg-center brightness-[.94] contrast-[1.04] dark:brightness-100 dark:contrast-75 dark:invert"
      />
      <div className="rounded-full bg-surface px-2.5 py-1 font-mono text-[11px] shadow-card">
        <LocalTime /> &nbsp;{offset}
      </div>
      <span aria-hidden="true" className="absolute top-[31%] left-[66%] grid size-8 -rotate-45 place-items-center rounded-full rounded-bl-none border-2 border-[#fff7eb] bg-[#b34a22] text-[#fff8e8] shadow-md">
        <span className="rotate-45 text-[17px]">{profile.firstName[0]}</span>
      </span>
      <p className="pr-7 text-[22px] leading-tight font-[560] tracking-tight">
        <span className="sr-only">Based in </span>
        {city}<span className="text-[15px] font-normal tracking-normal">, {country}</span>
      </p>
      <MapCredits />
    </div>
  );
}

function IdentityHeader() {
  return (
    <div className="relative isolate overflow-hidden bg-[#ae4823] p-5.5 text-[#fff6eb]">
      <svg aria-hidden="true" viewBox="-66 -66 132 132" fill="none" stroke="currentColor" strokeWidth=".85"
        className="absolute -top-[49px] -right-[86px] -z-10 size-[155px] rotate-[24deg] opacity-45 @min-[310px]:-right-[65px]">
        <circle r="62" />
        <ellipse rx="49" ry="62" />
        <ellipse rx="27" ry="62" />
        <path d="M0-62V62M-62 0H62M-58-22Q0-12 58-22M-58 22Q0 12 58 22M-48-39Q0-26 48-39M-48 39Q0 26 48 39M-32-53Q0-43 32-53M-32 53Q0 43 32 53" />
      </svg>
      <p className="font-mono text-[10px] tracking-wider uppercase">Currently · Since {formatMonth(job.start)}</p>
      <p className="mt-7 text-[23px] leading-tight font-[560] tracking-tight @min-[310px]:text-[27px]">{job.role}</p>
      <p className="text-body-sm-medium">{job.org}</p>
    </div>
  );
}

export function ProfileCard({ mode = "map" }: { mode?: ProfileMode }) {
  const icons = mode === "icons";
  const map = mode === "map";
  const id = mode === "id";

  return (
    <Card className={cn("@container text-[15px] leading-snug font-[560]", map && "p-1.5")}>
      {map && <CityMap />}
      {id && <IdentityHeader />}
      <div className={cn(
        icons && "px-4 py-1 @min-[310px]:px-5",
        map && "px-3.5 pt-4 pb-3",
        id && "relative px-4 py-4.5 @min-[310px]:px-5 before:absolute before:-top-2 before:-left-2 before:size-4 before:rounded-full before:bg-paper after:absolute after:-top-2 after:-right-2 after:size-4 after:rounded-full after:bg-paper",
      )}>
        <dl className={icons ? "divide-y divide-line [&>div:first-child_dt_span]:bg-accent-wash [&>div:first-child_dt_span]:text-accent" : "space-y-4"}>
          {!id && (
            <Fact label="Currently" icon={icons && <IconBriefcase />}>
              {job.role}{map && ` at ${job.org}`}
              <p className={cn("mt-1 font-normal text-ink-soft", icons ? "text-[13px]" : "font-mono text-[11px]")}>
                {icons && `${job.org} · `}{dates}
              </p>
            </Fact>
          )}
          {!map && (
            <Fact label="Based in" icon={icons && <IconPin />}>
              {city}, {country}
              {id ? (
                <div className="absolute top-4 right-4 text-right font-mono font-normal">
                  <p className="text-[11px] text-ink-soft">{offset}</p>
                  <LocalTime />
                </div>
              ) : (
                <p className="mt-1 font-mono text-[11px] font-normal text-ink-soft"><LocalTime /> · {offset}</p>
              )}
            </Fact>
          )}
          <Fact label="Studied" icon={icons && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round">
              <path d="m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0M22 9v7" />
            </svg>
          )}>
            {education.role}
            <p className="mt-1 text-[13px] font-normal text-ink-soft">{education.org}</p>
          </Fact>
          {icons && <Fact label="Email" icon={<IconMail />}><Email /></Fact>}
        </dl>
        {!icons && (
          <div className={cn("mt-4 border-t pt-3.5", id ? "border-dashed border-line-strong" : "border-line")}>
            <Email />
          </div>
        )}
      </div>
    </Card>
  );
}
