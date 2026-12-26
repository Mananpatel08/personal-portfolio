import Image from "next/image";
import { profile } from "@/lib/data/profile";
import { cn } from "@/lib/utils";

/**
 * Monogram mark. Drop a portrait at /public/portrait.jpg and pass `src` to
 * swap it for a photo — the tile geometry stays the same either way.
 * This is the only saturated element above the fold, by design.
 */
export function Avatar({
  src,
  className,
  size = "default",
}: {
  src?: string;
  className?: string;
  size?: "default" | "large";
}) {
  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-[12px] shadow-card sm:rounded-[16px]",
        size === "large"
          ? "size-[104px] text-[76px] sm:size-[128px] sm:text-[94px]"
          : "size-[84px] text-[62px] sm:size-[104px] sm:text-[76px]",
        !src && "bg-accent",
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={`${profile.name}, ${profile.role}`}
          fill
          sizes={size === "large" ? "128px" : "104px"}
          priority
          className="object-cover"
        />
      ) : (
        <>
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center pb-[0.06em] font-medium leading-none tracking-[-0.06em] text-paper/95 select-none"
          >
            M
          </span>
          <span className="sr-only">{profile.name}</span>
        </>
      )}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-[inherit] ring-1 ring-black/8 ring-inset"
      />
    </div>
  );
}
