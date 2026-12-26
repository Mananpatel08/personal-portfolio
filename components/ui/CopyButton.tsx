"use client";

import { useEffect, useState } from "react";

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(""), 2200);
    return () => window.clearTimeout(timer);
  }, [message]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setMessage("Copied");
    } catch {
      setMessage("Select and copy manually");
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      title={message || label}
      className="relative grid size-7 shrink-0 cursor-pointer place-items-center rounded-md text-ink-soft transition-colors after:absolute after:-inset-y-2 after:-right-1 after:-left-1 hover:bg-chip hover:text-accent focus-visible:text-accent"
    >
      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {message === "Copied" ? (
          <path className="text-live" d="m3 10 4.5 4.5L17 5" />
        ) : (
          <>
            <rect x="7" y="7" width="10" height="11" rx="2" />
            <path d="M4 13a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2" />
          </>
        )}
      </svg>
      <span role="status" className={message === "Copied" ? "sr-only" : "absolute right-0 bottom-full mb-1 w-max max-w-28 rounded-md bg-ink px-2 py-1 text-body-2xs-regular text-paper empty:hidden"}>
        {message}
      </span>
    </button>
  );
}
