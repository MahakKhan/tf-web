"use client";
import Image from "next/image";
import { BLUR } from "@/lib/blur";
import Link from "next/link";
import { useState } from "react";
import type { Listing } from "@/lib/listingTypes";

const tabs = ["New Developments", "Miami", "Pompano Beach", "Bay Harbor Islands", "Sunny Isles Beach"];

export default function DevTabs({ devs }: { devs: Listing[] }) {
  const [tab, setTab] = useState(tabs[0]);
  const shown = (tab === tabs[0] ? devs : devs.filter((d) => d.city === tab)).slice(0, 8);
  return (
    <>
      <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 border-b border-silver-dark">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`-mb-px border-b-2 pb-3 text-xs font-semibold uppercase tracking-widest ${tab === t ? "border-gold text-navy" : "border-transparent text-navy/50 hover:text-navy"}`}>{t}</button>
        ))}
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((l) => (
          <div key={l.id} className="overflow-hidden rounded-lg border border-silver-dark bg-white shadow-sm">
            <div className="relative aspect-[4/3] bg-silver">
              {l.image && <Image src={l.image} alt={l.title} fill sizes="25vw" className="object-cover" placeholder="blur" blurDataURL={BLUR} loading="eager" />}
              <span className="absolute left-3 top-3 rounded bg-navy px-2 py-1 text-[10px] uppercase tracking-wider text-gold">{l.status}</span>
            </div>
            <div className="p-4">
              <p className="text-xs uppercase tracking-wider text-gold-dark">Contact for pricing</p>
              <h3 className="mt-1 line-clamp-2 min-h-[3rem] text-lg text-navy">{l.title}</h3>
              <p className="text-xs text-navy/60">{l.city}</p>
              <Link href={`/developments/${l.slug}`} className="mt-3 block rounded border border-navy py-2 text-center text-xs font-semibold uppercase tracking-wider text-navy hover:bg-navy hover:text-white">View</Link>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 text-center"><Link href="/developments" className="inline-block rounded bg-gold px-8 py-3 font-semibold text-navy hover:bg-gold-light">View All Developments</Link></div>
    </>
  );
}
