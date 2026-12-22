"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { nav } from "@/lib/data/nav";
import { profile } from "@/lib/data/profile";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

import { IconArrow } from "@/components/ui/icons";

type HeaderMode = "floating" | "capsule" | "contrast";
const contact = nav.find((item) => item.href === "/contact");
const mainLinks = nav.filter((item) => item !== contact);

export function SiteHeader({ mode = "floating" }: { mode?: HeaderMode }) {
  const floating = mode === "floating";
  const capsule = mode === "capsule";
  const contrast = mode === "contrast";
  const bar = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const highlight = useRef<HTMLSpanElement>(null);
  const previousTab = useRef<HTMLElement | null>(null);
  const pathname = usePathname();
  const [enlarged, setEnlarged] = useState(false);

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
      setEnlarged(next);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [floating]);

  const zoom = floating && cn(
    "motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out",
    enlarged && "motion-safe:scale-110 motion-safe:has-focus-visible:scale-100 motion-safe:focus-visible:scale-100",
  );

  useLayoutEffect(() => {
    const pill = highlight.current;
    const from = previousTab.current;
    const to = pill?.parentElement ?? null;
    previousTab.current = to;
    if (!pill || !from || !to || from === to) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Use local coordinates so the navbar's scale doesn't affect the slide.
    if (!from.offsetWidth || !to.offsetWidth) return;
    pill.animate(
      [
        { transform: `translateX(${from.offsetLeft - to.offsetLeft}px) scaleX(${from.offsetWidth / to.offsetWidth})` },
        { transform: "none" },
      ],
      { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }, [pathname, mode]);

  /* Store the route the menu was opened on rather than a boolean. Navigating
     anywhere — including back and forward — closes it without an effect. */
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;
  const close = () => setOpenedAt(null);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        trigger.current?.focus();
      }
    };
    const dismissOutside = (event: Event) => {
      if (event.target instanceof Node && !bar.current?.contains(event.target)) close();
    };
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "z-40 flex h-20 items-center",
        floating ? "relative" : "sticky top-0",
      )}
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div
          ref={bar}
          className={cn(
            "relative mx-auto grid grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr]",
            capsule && "max-w-[850px] rounded-full border border-line bg-surface px-2.5 py-[7px] shadow-card",
            contrast && "rounded-card bg-ink px-3.5 py-[11px] text-paper shadow-card",
          )}
        >
          <Link
            href="/"
            aria-label={`${profile.name} home`}
            onClick={close}
            className="group flex items-center gap-2.5 justify-self-start whitespace-nowrap text-body-md-semibold"
          >
            <Image src="/icon.svg" alt="" width={capsule ? 38 : 32} height={capsule ? 38 : 32} unoptimized />
            {!capsule && <span className="ulink max-[370px]:hidden">{profile.name}</span>}
          </Link>

          <nav
            aria-label="Primary"
            className={cn(
              "isolate hidden items-center rounded-full md:flex",
              floating && "fixed inset-x-0 top-4 mx-auto w-fit border border-line bg-surface p-1 shadow-card",
              zoom,
            )}
          >
            {(capsule ? nav : mainLinks).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "relative rounded-full py-2 text-body-sm-medium transition-colors duration-200 motion-reduce:transition-none",
                  capsule ? "px-[min(2.3vw,34px)]" : "px-3 lg:px-5",
                  contrast
                    ? "text-paper/75 hover:text-paper aria-[current=page]:text-paper"
                    : "text-ink-soft hover:text-ink aria-[current=page]:text-ink",
                )}
              >
                {isActive(item.href) && (
                  <span
                    ref={highlight}
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-0 -z-10 origin-left rounded-full",
                      contrast ? "bg-paper/15" : "bg-chip",
                    )}
                  />
                )}
                {item.label}
              </Link>
            ))}
          </nav>

          <div
            className={cn(
              "flex items-center gap-2 justify-self-end md:col-start-3",
              floating && "max-md:pr-26",
            )}
          >
            <ThemeToggle
              className={contrast ? "text-paper/75 hover:bg-paper/15 hover:text-paper"
                : capsule ? "border border-line text-ink-soft hover:bg-chip hover:text-ink" : undefined}
            />
            {!capsule && contact && (
              <Link
                href={contact.href}
                aria-current={isActive(contact.href) ? "page" : undefined}
                className={cn(
                  "hidden h-10 items-center gap-2 rounded-full px-4 text-body-sm-medium transition-opacity hover:opacity-85 md:flex",
                  contrast ? "bg-[#b34a22] text-white" : "bg-ink text-paper",
                )}
              >
                {contact.label} <IconArrow />
              </Link>
            )}
            <button
              ref={trigger}
              type="button"
              onClick={() => setOpenedAt(open ? null : pathname)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className={cn(
                "flex h-10 items-center gap-2 rounded-full px-4 text-body-sm-medium md:hidden",
                floating && "fixed top-5 right-5 w-24 justify-center shadow-card sm:right-8",
                capsule ? "bg-chip text-ink" : contrast ? "bg-paper text-ink" : "bg-ink text-paper",
              )}
            >
              {open ? "Close" : "Menu"}
              <svg aria-hidden="true" width="14" height="14" stroke="currentColor" strokeWidth="1.5">
                <path d={open ? "M2 2l10 10M12 2L2 12" : "M0 5h14M0 9h14"} />
              </svg>
            </button>
          </div>

          <nav
            id="mobile-nav"
            aria-label="Primary"
            hidden={!open}
            className={cn(
              "mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-card border border-line bg-surface px-5 py-1 text-ink shadow-card md:hidden",
              floating ? "fixed inset-x-5 top-15 sm:inset-x-8" : "absolute inset-x-0 top-full",
            )}
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="flex items-center justify-between border-b border-line py-3 text-body-md-semibold last:border-0 aria-[current=page]:text-accent"
              >
                {item.label}
                {isActive(item.href) && <span className="size-1.5 rounded-full bg-current" />}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
