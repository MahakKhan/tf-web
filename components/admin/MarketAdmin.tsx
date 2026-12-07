"use client";
import { useEffect, useState } from "react";
import type { Market } from "@/lib/market";
import { api, ui } from "./api";

type Data = { month: string; source: string; counties: Market[]; condo: Market };
const num = (v: string) => (v === "" || v === "-" ? 0 : Number(v));

export default function MarketAdmin() {
  const [d, setD] = useState<Data | null>(null); const [msg, setMsg] = useState("");
  useEffect(() => { api<{ market: Data }>("/api/admin/market").then((r) => r.ok && setD(r.market)); }, []);
  if (!d) return <p className="text-navy/60">Loading…</p>;
  const setC = (i: number, k: keyof Market, v: string | number) => setD({ ...d, counties: d.counties.map((c, j) => (j === i ? { ...c, [k]: v } : c)) });
  const F = ({ i, k, label, text }: { i: number; k: keyof Market; label: string; text?: boolean }) => <label><span className={ui.label}>{label}</span><input className={ui.input} value={String(d.counties[i][k] ?? "")} onChange={(e) => setC(i, k, text ? e.target.value : num(e.target.value))} inputMode={text ? undefined : "decimal"} /></label>;
  return (
    <form className="space-y-5" onSubmit={async (e) => { e.preventDefault(); const r = await api("/api/admin/market", "PUT", d); setMsg(r.ok ? "Saved. The market section is updated on the site." : r.error || "Could not save."); }}>
      <div className={ui.card + " grid gap-4 sm:grid-cols-2"}>
        <label><span className={ui.label}>Month shown</span><input className={ui.input} value={d.month} onChange={(e) => setD({ ...d, month: e.target.value })} /></label>
        <label><span className={ui.label}>Data source</span><input className={ui.input} value={d.source} onChange={(e) => setD({ ...d, source: e.target.value })} /></label>
      </div>
      {d.counties.map((c, i) => (
        <div key={c.area} className={ui.card}>
          <h3 className="mb-3 text-lg text-navy">{c.area} · single-family</h3>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6"><F i={i} k="median" label="Median price" /><F i={i} k="yoy" label="Change vs last year (%)" /><F i={i} k="days" label="Days to contract" /><F i={i} k="supply" label="Months of supply" /><F i={i} k="sales" label="Closed sales" /><F i={i} k="active" label="Active listings" /></div>
          <div className="mt-3"><F i={i} k="note" label="One-line comment" text /></div>
        </div>
      ))}
      <div className={ui.card}>
        <h3 className="mb-3 text-lg text-navy">{d.condo.area} · condos</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          <label><span className={ui.label}>Median price</span><input className={ui.input} value={d.condo.median} onChange={(e) => setD({ ...d, condo: { ...d.condo, median: num(e.target.value) } })} /></label>
          <label><span className={ui.label}>Change vs last year (%)</span><input className={ui.input} value={d.condo.yoy} onChange={(e) => setD({ ...d, condo: { ...d.condo, yoy: num(e.target.value) } })} /></label>
          <label><span className={ui.label}>Months of supply</span><input className={ui.input} value={d.condo.supply} onChange={(e) => setD({ ...d, condo: { ...d.condo, supply: num(e.target.value) } })} /></label>
        </div>
        <label className="mt-3 block"><span className={ui.label}>One-line comment</span><input className={ui.input} value={d.condo.note} onChange={(e) => setD({ ...d, condo: { ...d.condo, note: e.target.value } })} /></label>
      </div>
      {msg && <p className="rounded bg-emerald-50 p-3 text-sm text-emerald-800">{msg}</p>}
      <button className={ui.btn}>Save market numbers</button>
    </form>
  );
}
