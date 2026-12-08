"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HeroSearch() {
  const router = useRouter();
  const [mode, setMode] = useState<"For Sale" | "For Rent">("For Sale");
  const [q, setQ] = useState("");
  function go(e: React.FormEvent) {
    e.preventDefault();
    const p = new URLSearchParams({ status: mode });
    if (q.trim()) p.set("q", q.trim());
    router.push(`/listings?${p}`);
  }
  const tab = (m: "For Sale" | "For Rent", label: string) => (
    <button type="button" onClick={() => setMode(m)} aria-pressed={mode === m} className={`px-6 py-3.5 text-sm font-semibold tracking-wider ${mode === m ? "bg-navy text-white" : "text-navy hover:bg-silver"}`}>{label}</button>
  );
  return (
    <form onSubmit={go} className="relative z-10 mx-auto mt-10 flex w-full max-w-3xl flex-col gap-3 rounded-lg bg-white p-3 text-left shadow-2xl md:absolute md:inset-x-5 md:bottom-0 md:mx-auto md:mt-0 md:translate-y-1/2 md:flex-row md:items-stretch">
      <div className="flex shrink-0 overflow-hidden rounded border border-silver-dark">{tab("For Sale", "BUY")}{tab("For Rent", "RENT")}</div>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by Address, City, or Neighborhood" aria-label="Search by Address, City, or Neighborhood" className="min-w-0 flex-1 rounded border border-silver-dark px-4 py-3.5 text-sm text-navy outline-none focus:border-navy" />
      <button className="rounded bg-navy px-8 py-3.5 font-semibold text-white hover:bg-navy-soft">Search</button>
    </form>
  );
}
