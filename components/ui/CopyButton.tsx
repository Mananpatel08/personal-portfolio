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
    <button type="button" onClick={copy} aria-label={label} title={label}
      className="relative grid size-9 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-surface text-ink-soft transition-colors hover:text-accent">
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="7" y="7" width="10" height="11" rx="2" />
        <path d="M4 13H3V4q0-2 2-2h8v2"/>
      </svg>
      <span role="status" className="absolute right-0 bottom-full mb-1 w-max rounded-md bg-ink px-2 py-1 text-body-2xs-regular text-paper empty:hidden">{message}</span>
    </button>
  );
}
