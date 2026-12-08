"use client";
import { useState } from "react";

export default function ValuationForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending");
    const b = { ...Object.fromEntries(new FormData(e.currentTarget)), interest: "Get a home valuation" };
    const r = await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) });
    setState(r.ok ? "done" : "error");
  }
  if (state === "done") return <p className="rounded bg-silver p-6 text-navy">Thank you! Tony will prepare your valuation and contact you shortly.</p>;
  const f = "w-full rounded border border-silver-dark bg-white px-4 py-3 text-navy outline-none focus:border-navy";
  return (
    <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
      <input name="address" required placeholder="Property address" className={`${f} md:col-span-2`} />
      <select name="propertyType" defaultValue="" className={f}><option value="" disabled>Property type</option><option>Single family home</option><option>Condo</option><option>Townhouse</option><option>Villa</option><option>Land</option><option>Commercial</option></select>
      <select name="condition" defaultValue="" className={f}><option value="" disabled>Condition</option><option>Excellent / renovated</option><option>Good</option><option>Needs some updating</option><option>Needs major work</option></select>
      <input name="beds" inputMode="numeric" placeholder="Bedrooms" className={f} />
      <input name="baths" inputMode="numeric" placeholder="Bathrooms" className={f} />
      <input name="size" inputMode="numeric" placeholder="Approx. size (sqft)" className={f} />
      <select name="timeline" defaultValue="" className={f}><option value="" disabled>When are you thinking of selling?</option><option>As soon as possible</option><option>Within 3 months</option><option>3–6 months</option><option>Just curious</option></select>
      <input name="name" required placeholder="Full name" className={f} />
      <input name="phone" type="tel" required placeholder="Phone / WhatsApp" className={f} />
      <input name="email" type="email" required placeholder="Email" className={`${f} md:col-span-2`} />
      <textarea name="message" rows={3} placeholder="Anything else Tony should know? (upgrades, views, recent sales nearby)" className={`${f} md:col-span-2`} />
      <button disabled={state === "sending"} className="rounded bg-navy px-6 py-3.5 font-semibold text-white hover:bg-navy-soft md:col-span-2">{state === "sending" ? "Sending…" : "Get my free valuation"}</button>
      {state === "error" && <p className="text-red-600 md:col-span-2">Something went wrong. Please try WhatsApp instead.</p>}
    </form>
  );
}
