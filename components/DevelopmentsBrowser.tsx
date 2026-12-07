"use client";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

export type Dev = { id: number; slug: string; title: string; city: string; image: string | null; status: string; tags: string[] };
const filters = ["All", "Branded", "Beachfront", "Waterfront", "Other"];

export default function DevelopmentsBrowser({ devs }: { devs: Dev[] }) {
  const [tag, setTag] = useState("All");
  const [city, setCity] = useState("");
  const [q, setQ] = useState("");
  const cities = useMemo(() => [...new Set(devs.map((d) => d.city).filter(Boolean))].sort(), [devs]);
  const shown = devs.filter((d) => (tag === "All" || d.tags.includes(tag)) && (!city || d.city === city) && (!q || d.title.toLowerCase().includes(q.toLowerCase())));
  const count = (t: string) => (t === "All" ? devs.length : devs.filter((d) => d.tags.includes(t)).length);
  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        {filters.map((t) => (
          <button key={t} onClick={() => setTag(t)} className={`rounded-full border px-5 py-2 text-sm font-medium transition ${tag === t ? "border-navy bg-navy text-white" : "border-silver-dark text-navy hover:border-gold"}`}>{t} <span className="opacity-60">({count(t)})</span></button>
        ))}
        <div className="ml-auto flex flex-wrap gap-3">
          <select value={city} onChange={(e) => setCity(e.target.value)} className="rounded border border-silver-dark bg-white px-3 py-2 text-sm text-navy"><option value="">All areas</option>{cities.map((c) => <option key={c}>{c}</option>)}</select>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects" className="rounded border border-silver-dark bg-white px-3 py-2 text-sm text-navy outline-none focus:border-gold" />
        </div>
      </div>
      <p className="mt-6 text-sm text-navy/60">{shown.length} {shown.length === 1 ? "project" : "projects"}</p>
      <div className="mt-4 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((d) => (
          <Link key={d.id} href={`/developments/${d.slug}`} className="group overflow-hidden rounded-lg border border-silver-dark bg-white shadow-sm transition hover:shadow-xl">
            <div className="relative aspect-[4/3] bg-silver">
              {d.image && <Image src={d.image} alt={d.title} fill sizes="33vw" className="object-cover transition duration-500 group-hover:scale-105" />}
              <span className="absolute left-3 top-3 flex gap-1.5">{d.tags.map((t) => <span key={t} className="rounded bg-navy/85 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold">{t}</span>)}</span>
            </div>
            <div className="p-5">
              <p className="text-xs uppercase tracking-widest text-gold-dark">{d.city || "South Florida"}</p>
              <h3 className="mt-1 text-xl text-navy">{d.title}</h3>
              <p className="mt-2 text-sm text-navy/60">Pre-construction · Contact for pricing</p>
              <span className="mt-3 inline-block text-sm font-semibold text-gold-dark">View project →</span>
            </div>
          </Link>
        ))}
      </div>
      {!shown.length && <p className="mt-10 rounded-lg border border-silver-dark p-10 text-center text-navy/70">No projects match. Try another filter.</p>}
    </>
  );
}
