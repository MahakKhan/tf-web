"use client";
import { useState } from "react";

/** Phone/OS share sheet where there is one; otherwise copy the link. */
export function Share({ path, title, className = "" }: { path: string; title: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const share = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const url = new URL(path, location.origin).href;
    if (navigator.share) {
      try { await navigator.share({ title, url }); return; }
      catch (err) { if ((err as Error).name === "AbortError") return; }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { window.prompt("Copy this link", url); }
  };
  return (
    <span className="relative inline-flex">
      <button type="button" onClick={share} aria-label="Share this home" title="Share" className={`flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-navy shadow-md transition hover:scale-110 ${className}`}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 4l7 7-7 7v-4c-6 0-9 2-11 6 0-8 4-12 11-12z" /></svg>
      </button>
      <span role="status" className={copied ? "absolute right-0 top-12 whitespace-nowrap rounded bg-navy px-3 py-1.5 text-xs font-semibold text-white shadow-md" : "sr-only"}>{copied ? "Link copied" : ""}</span>
    </span>
  );
}
