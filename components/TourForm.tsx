"use client";
import { useEffect, useState } from "react";

const times = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];

export default function TourForm({ title }: { title: string }) {
  const [days, setDays] = useState<{ iso: string; dow: string; d: string; m: string }[]>([]);
  const [day, setDay] = useState("");
  const [mode, setMode] = useState("In Person");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  useEffect(() => {
    const out = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(); d.setDate(d.getDate() + i + 1);
      return { iso: d.toISOString().slice(0, 10), dow: d.toLocaleDateString("en-US", { weekday: "short" }), d: String(d.getDate()).padStart(2, "0"), m: d.toLocaleDateString("en-US", { month: "short" }) };
    });
    setDays(out); setDay(out[0].iso);
  }, []);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending");
    const b = { ...Object.fromEntries(new FormData(e.currentTarget)), interest: `Tour request: ${title}`, tourDate: day, tourMode: mode };
    const r = await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) });
    setState(r.ok ? "done" : "error");
  }
  if (state === "done") return <p className="rounded bg-silver p-5 text-navy">Tour request received. Tony will confirm your time shortly.</p>;
  const f = "w-full rounded border border-silver-dark bg-white px-3 py-2.5 text-sm text-navy outline-none focus:border-navy";
  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {days.map((d) => (
          <button type="button" key={d.iso} onClick={() => setDay(d.iso)} className={`min-w-14 rounded border px-2 py-2 text-center text-xs ${day === d.iso ? "border-navy bg-navy text-white" : "border-silver-dark text-navy hover:border-navy"}`}>
            <span className="block text-navy/60">{d.dow}</span><span className="block text-lg font-semibold">{d.d}</span><span className="block">{d.m}</span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        {["In Person", "Video Chat"].map((m) => <button type="button" key={m} onClick={() => setMode(m)} className={`rounded border py-2 text-sm ${mode === m ? "border-navy bg-navy/15 font-semibold text-navy" : "border-silver-dark text-navy/70"}`}>{m}</button>)}
      </div>
      <select name="time" required className={f} defaultValue=""><option value="" disabled>Time</option>{times.map((t) => <option key={t}>{t}</option>)}</select>
      <input name="name" required placeholder="Name" className={f} />
      <input name="phone" placeholder="Phone" className={f} />
      <input name="email" type="email" required placeholder="Email" className={f} />
      <textarea name="message" rows={3} placeholder="Enter your message" className={f} />
      <button disabled={state === "sending"} className="w-full rounded bg-navy py-3 font-semibold text-white hover:bg-navy-soft">{state === "sending" ? "Sending…" : "Submit a Tour Request"}</button>
      {state === "error" && <p className="text-sm text-red-600">Something went wrong. Please try WhatsApp instead.</p>}
    </form>
  );
}
