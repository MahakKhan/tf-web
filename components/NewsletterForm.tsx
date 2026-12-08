"use client";
import { useState } from "react";

export default function NewsletterForm({ dark = false }: { dark?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending");
    const r = await fetch("/api/newsletter", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))) });
    setState(r.ok ? "done" : "error");
  }
  if (state === "done") return <p className={`rounded px-4 py-3 text-sm ${dark ? "bg-white/10 text-white" : "bg-silver text-navy"}`}>You&rsquo;re subscribed. Watch your inbox for new listings and market updates.</p>;
  return (
    <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
      <input name="email" type="email" required placeholder="Your email address" aria-label="Email" className="w-full flex-1 rounded border border-silver-dark bg-white px-4 py-3 text-navy outline-none focus:border-navy" />
      <button disabled={state === "sending"} className={`rounded px-6 py-3 font-semibold ${dark ? "bg-white text-navy hover:bg-silver" : "bg-navy text-white hover:bg-navy-soft"}`}>{state === "sending" ? "Subscribing…" : "Subscribe"}</button>
      {state === "error" && <p className="text-sm text-red-500">Something went wrong. Please try again.</p>}
    </form>
  );
}
