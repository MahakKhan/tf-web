"use client";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { places } from "@/lib/places";

export default function HeroSearch() {
  const router = useRouter();
  const [mode, setMode] = useState<"For Sale" | "For Rent">("For Sale");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const hints = useMemo(() => { const t = q.trim().toLowerCase(); return (t ? places.filter((p) => p.toLowerCase().includes(t) && p.toLowerCase() !== t) : places).slice(0, 8); }, [q]);
  function go(e?: React.FormEvent, val = q) {
    e?.preventDefault();
    const p = new URLSearchParams({ status: mode });
    if (val.trim()) p.set("q", val.trim());
    router.push(`/listings?${p}`);
  }
  const tab = (m: "For Sale" | "For Rent", label: string) => (
    <button type="button" onClick={() => setMode(m)} aria-pressed={mode === m} className={`px-6 py-3.5 text-sm font-semibold tracking-wider ${mode === m ? "bg-navy text-white" : "text-navy hover:bg-silver"}`}>{label}</button>
  );
  return (
    <form onSubmit={go} className="relative z-10 mx-auto mt-10 flex w-full max-w-3xl flex-col gap-3 rounded-lg bg-white p-3 text-left shadow-2xl md:absolute md:inset-x-5 md:bottom-0 md:mx-auto md:mt-0 md:translate-y-1/2 md:flex-row md:items-stretch">
      <div className="flex shrink-0 overflow-hidden rounded border border-silver-dark">{tab("For Sale", "BUY")}{tab("For Rent", "RENT")}</div>
      <div className="relative min-w-0 flex-1">
      <input value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)} autoComplete="off" placeholder="Search by Address, City, or Neighborhood" aria-label="Search by Address, City, or Neighborhood" className="w-full rounded border border-silver-dark px-4 py-3.5 text-sm text-navy outline-none focus:border-navy" />
      {open && hints.length > 0 && (
        <ul className="absolute left-0 top-full z-30 mt-1 max-h-72 w-full overflow-auto rounded border border-silver-dark bg-white text-sm shadow-xl">
          <li><button type="button" onMouseDown={(e) => { e.preventDefault(); setOpen(false); navigator.geolocation?.getCurrentPosition((pos) => router.push(`/listings?${new URLSearchParams({ status: mode, near: `${pos.coords.latitude.toFixed(5)},${pos.coords.longitude.toFixed(5)}` })}`), () => router.push(`/listings?status=${mode}`), { timeout: 10000 }); }} className="block w-full px-4 py-2.5 text-left font-semibold text-navy underline hover:bg-silver">Search Near Me</button></li>
          {!q.trim() && <li className="px-4 pb-1 pt-3 text-xs font-semibold uppercase tracking-wider text-navy/50">Locations</li>}
          {hints.map((h) => <li key={h}><button type="button" onMouseDown={(e) => { e.preventDefault(); setQ(h); setOpen(false); go(undefined, h); }} className="block w-full px-4 py-2.5 text-left text-navy hover:bg-silver">{h}, FL</button></li>)}
        </ul>
      )}
      </div>
      <button className="rounded bg-navy px-8 py-3.5 font-semibold text-white hover:bg-navy-soft">Search</button>
    </form>
  );
}
