"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/data/nav";
import { profile } from "@/lib/data/profile";
import { ThemeToggle } from "./ThemeToggle";
import { useNavPill } from "./useNavPill";
import { cn } from "@/lib/utils";

import { IconArrow } from "@/components/ui/icons";

type HeaderMode = "floating" | "capsule" | "contrast";
type SiteHeaderProps = {
  mode?: HeaderMode;
  mobileMode?: "full" | "text-only" | "icon-only";
};

const contact = nav.find((item) => item.href === "/contact");
const mainLinks = nav.filter((item) => item.href !== "/contact");

const dockIcons = {
  Home: "M3 10 12 3l9 7v11h-6v-7H9v7H3Z",
  Work: "M2.5 6.5A2.5 2.5 0 0 1 5 4h4l3 3h7a2.5 2.5 0 0 1 2.5 2.5v8A2.5 2.5 0 0 1 19 20H5a2.5 2.5 0 0 1-2.5-2.5ZM2.5 10h19",
  About: "M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0",
  Playground: "M8.5 3h7M10 3v6l-6.3 9.3A1.75 1.75 0 0 0 5.15 21h13.7a1.75 1.75 0 0 0 1.45-2.7L14 9V3M7 13.5c3-2 7 2 10 0",
} as const;

export function SiteHeader({ mode = "floating", mobileMode = "full" }: SiteHeaderProps) {
  const iconOnly = mobileMode === "icon-only";
  const floating = mode === "floating";
  const capsule = mode === "capsule";
  const contrast = mode === "contrast";
  const pathname = usePathname();
  const { highlight, gestures } = useNavPill(pathname, mode);
  const [scrollingDown, setScrollingDown] = useState(false);

  useEffect(() => {
    if (!floating) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    let anchor = window.scrollY;

    function onScroll() {
      if (!desktop.matches) return;
      const y = Math.max(0, window.scrollY);
      // Ignore small direction changes from touch and trackpad momentum.
      if (y > 48 && Math.abs(y - anchor) < 12) return;
      const next = y > 48 && y > anchor;
      anchor = y;
      setScrollingDown(next);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [floating]);

  const zoom = floating && cn(
    "md:motion-safe:transition-transform md:motion-safe:duration-300 md:motion-safe:ease-out",
    scrollingDown && "md:motion-safe:scale-110 md:motion-safe:has-focus-visible:scale-100 md:motion-safe:focus-visible:scale-100",
  );

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "z-40 flex h-20 items-center",
        floating ? "relative" : "sticky top-0",
      )}
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-8 lg:px-10">
        <div
          className={cn(
            "relative mx-auto grid grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr]",
            capsule && "max-w-[850px] rounded-full border border-line bg-surface px-2.5 py-[7px] shadow-card",
            contrast && "rounded-card bg-ink px-3.5 py-[11px] text-paper shadow-card",
          )}
        >
          <Link
            href="/"
            aria-label={`${profile.name} home`}
            className="flex items-center gap-2.5 justify-self-start whitespace-nowrap text-body-md-semibold"
          >
            <Image src="/icon.svg" alt="" width={capsule ? 38 : 32} height={capsule ? 38 : 32} unoptimized />
            {!capsule && <span className="max-[320px]:hidden max-[350px]:text-sm">{profile.name}</span>}
          </Link>

          <nav
            aria-label="Primary"
            {...gestures}
            className={cn(
              "isolate items-center rounded-full md:flex",
              "max-md:bottom-[calc(1rem+env(safe-area-inset-bottom))] max-md:grid max-md:w-[min(324px,100%-24px)]",
              iconOnly && "max-md:grid-cols-4",
              mobileMode === "text-only" && "max-md:grid-cols-[1fr_1fr_1fr_minmax(100px,1.45fr)]",
              mobileMode === "full" && "max-md:grid-cols-[1.05fr_1fr_1fr_minmax(86px,1.3fr)]",
              floating
                ? "fixed inset-x-0 mx-auto border border-line bg-surface p-1 shadow-card md:top-4 md:w-fit"
                : "max-md:fixed max-md:inset-x-0 max-md:mx-auto max-md:border max-md:border-line max-md:bg-surface max-md:p-1 max-md:shadow-card",
              zoom,
            )}
          >
            {(capsule ? nav : mainLinks).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                draggable={isActive(item.href) ? false : undefined}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "aria-[current=page]:touch-none aria-[current=page]:select-none aria-[current=page]:cursor-grab aria-[current=page]:active:cursor-grabbing aria-[current=page]:[-webkit-touch-callout:none]",
                  "relative rounded-full md:py-2 md:text-body-sm-medium transition-colors duration-200 motion-reduce:transition-none",
                  item.href === "/contact" ? "max-md:hidden" : "max-md:flex max-md:items-center max-md:justify-center",
                  mobileMode === "full"
                    ? "max-md:h-13 max-md:flex-col max-md:gap-1 max-md:text-[11px] max-md:leading-3 max-md:font-[550] max-md:aria-[current=page]:font-[650]"
                    : "max-md:h-11 max-md:text-body-sm-medium",
                  capsule ? "md:px-[min(2.3vw,34px)]" : "md:px-3 lg:px-5",
                  "aria-[current=page]:text-accent",
                  contrast
                    ? "max-md:text-ink-soft md:text-paper/75 md:not-aria-[current=page]:hover:text-paper"
                    : "text-ink-soft not-aria-[current=page]:hover:text-ink",
                )}
              >
                {isActive(item.href) && (
                  <span
                    ref={highlight}
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-0 -z-10 origin-left rounded-full",
                      "bg-chip",
                      contrast && "md:bg-paper/15",
                    )}
                  />
                )}
                {mobileMode !== "text-only" && item.href !== "/contact" && (
                  <svg
                    className="pointer-events-none md:hidden"
                    aria-hidden="true"
                    width="22" height="22" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="1.7"
                    strokeLinecap="round" strokeLinejoin="round"
                  >
                    <path d={dockIcons[item.label]} />
                  </svg>
                )}
                {iconOnly ? <span className="max-md:sr-only">{item.label}</span> : item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-self-end gap-1 md:col-start-3 md:gap-2">
            <ThemeToggle
              className={contrast ? "text-paper/75 hover:bg-paper/15 hover:text-paper"
                : capsule ? "border border-line text-ink-soft hover:bg-chip hover:text-ink" : undefined}
            />
            {contact && (
              <Link
                href={contact.href}
                aria-current={isActive(contact.href) ? "page" : undefined}
                className={cn(
                  "flex h-11 items-center gap-1 rounded-full px-3.5 text-body-sm-medium transition-opacity hover:opacity-85 max-md:aria-[current=page]:bg-accent md:h-10 md:gap-2 md:px-4",
                  capsule && "md:hidden",
                  contrast ? "bg-[#b34a22] text-white" : "bg-ink text-paper",
                )}
              >
                {contact.label} <IconArrow />
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
