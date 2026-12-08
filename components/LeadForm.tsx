"use client";
import { useState } from "react";

const options = ["Buy a home", "Sell my home", "Get a home valuation", "Rent a home", "Invest in pre-construction"];

export default function LeadForm({ interest = options[0], button = "Request a call", dark = false }: { interest?: string; button?: string; dark?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const body = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    setState(r.ok ? "done" : "error");
  }
  if (state === "done") return <p className="rounded bg-silver p-6 text-navy">Thank you! Tony will reply personally, usually within the hour.</p>;
  const f = `w-full rounded border px-4 py-3 outline-none focus:border-navy ${dark ? "border-[#123566] bg-white text-navy" : "border-silver-dark bg-white text-navy"}`;
  return (
    <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
      <input name="name" required placeholder="Full name" className={f} />
      <input name="phone" placeholder="Phone / WhatsApp" className={f} />
      <input name="email" type="email" required placeholder="Email" className={`${f} md:col-span-2`} />
      <select name="interest" defaultValue={interest} className={`${f} md:col-span-2`}>{options.map((o) => <option key={o}>{o}</option>)}</select>
      <textarea name="message" rows={4} placeholder="Tell Tony what you are looking for" className={`${f} md:col-span-2`} />
      <button disabled={state === "sending"} className={`rounded px-6 py-3 font-semibold md:col-span-2 ${dark ? "bg-white text-navy hover:bg-silver" : "bg-navy text-white hover:bg-navy-soft"}`}>{state === "sending" ? "Sending…" : button}</button>
      {state === "error" && <p className="text-red-400 md:col-span-2">Something went wrong. Please try WhatsApp instead.</p>}
    </form>
  );
}
