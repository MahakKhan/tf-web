"use client";
import { useState } from "react";

export default function EnquiryForm({ title }: { title: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending");
    const b = { ...Object.fromEntries(new FormData(e.currentTarget)), interest: `Enquiry: ${title}` };
    const r = await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) });
    setState(r.ok ? "done" : "error");
  }
  if (state === "done") return <p className="rounded bg-silver p-5 text-navy">Thank you! Tony will be in touch shortly.</p>;
  const f = "w-full rounded border border-silver-dark bg-white px-3 py-2.5 text-sm text-navy outline-none focus:border-navy";
  return (
    <form onSubmit={submit} className="grid gap-3 md:grid-cols-2">
      <input name="name" required placeholder="Name" className={f} />
      <input name="phone" placeholder="Phone" className={f} />
      <input name="email" type="email" required placeholder="Email" className={f} />
      <select name="role" defaultValue="" className={f}><option value="" disabled>I&rsquo;m a</option><option>Buyer</option><option>Tenant</option><option>Agent</option><option>Other</option></select>
      <textarea name="message" rows={4} defaultValue={`Hello, I am interested in [${title}]`} className={`${f} md:col-span-2`} />
      <button disabled={state === "sending"} className="rounded bg-navy py-3 font-semibold text-white hover:bg-navy-soft md:col-span-2">{state === "sending" ? "Sending…" : "Request Information"}</button>
      {state === "error" && <p className="text-sm text-red-600 md:col-span-2">Something went wrong. Please try WhatsApp instead.</p>}
    </form>
  );
}
