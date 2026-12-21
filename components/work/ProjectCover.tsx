import VidNote from "./VidNote";
import AizenCover from "./AizenCover";
import Sage from "./Sage";
import Inkture from "./Inkture";
import TimelyCover from "./TimelyCover";
import type { CoverKind } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Steps() {
  const bars = Array.from({ length: 13 }, (_, i) => i);
  return (
    <>
      {bars.map((i) => {
        const x = 24 + i * 12.3;
        const done = i < 6;
        const here = i === 6;
        return (
          <rect
            key={i}
            x={x}
            y={here ? 44 : done ? 52 : 58}
            width="5"
            height={here ? 62 : done ? 54 : 48}
            rx="2.5"
            className={
              here
                ? "fill-accent"
                : done
                  ? "fill-current opacity-40"
                  : "fill-current opacity-12"
            }
          />
        );
      })}
      <g {...stroke} strokeWidth="1.25" opacity="0.22">
        <path d="M24 122h152" />
      </g>
    </>
  );
}

function Migrate() {
  const rows = [0, 1, 2, 3];
  return (
    <>
      {rows.map((i) => (
        <g key={i}>
          <rect
            x="26"
            y={46 + i * 17}
            width="48"
            height="10"
            rx="3"
            className="fill-current"
            opacity={0.22}
          />
          <rect
            x="126"
            y={46 + i * 17}
            width="48"
            height="10"
            rx="3"
            className="fill-current"
            opacity={i === 1 ? 0 : 0.12}
          />
          {i === 1 && (
            <rect
              x="126"
              y={46 + i * 17}
              width="48"
              height="10"
              rx="3"
              className="fill-accent"
              opacity={0.85}
            />
          )}
          <g {...stroke} strokeWidth="1.25" opacity={i === 1 ? 0.55 : 0.2}>
            <path d={`M82 ${51 + i * 17}h36`} />
            <path d={`M114 ${47 + i * 17}l4 4-4 4`} />
          </g>
        </g>
      ))}
    </>
  );
}

const covers = {
  timely: TimelyCover,
  inkture: Inkture,
  sage: Sage,
  aizen: AizenCover,
  vidnote: VidNote,
};

export function ProjectCover({
  kind,
  className,
}: {
  kind: CoverKind;
  className?: string;
}) {
  if (kind !== "steps" && kind !== "migrate") {
    const Cover = covers[kind];
    return <Cover className={className} />;
  }

  const Shape = kind === "steps" ? Steps : Migrate;
  return (
    <div
      className={cn(
        "project-drawing well relative aspect-160/98 w-full overflow-hidden",
        className,
      )}
    >
      <svg
        viewBox="20 26 160 98"
        aria-hidden="true"
        className="cover-art absolute inset-0 size-full text-ink"
      >
        <Shape />
      </svg>
    </div>
  );
}
