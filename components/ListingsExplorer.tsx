"use client";
import Image from "next/image";
import { BLUR } from "@/lib/blur";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { Pin } from "./ListingsMap";
import { useFavs, useSavedSearches } from "@/lib/saved";

const ListingsMap = dynamic(() => import("./ListingsMap"), { ssr: false, loading: () => <div className="h-full w-full bg-silver" /> });

export type Item = {
  id: number; slug: string; title: string; price: string | null; beds: string | null; baths: string | null; size: string | null;
  city: string; type: string; status: string; mls: string | null; image: string | null; featured: boolean; lat: number | null; lng: number | null; href: string;
};

const money = (p: string | null) => (p ? "$" + Number(p).toLocaleString("en-US") : "Contact for pricing");
const f = "w-full rounded border border-silver-dark bg-white px-3 py-2.5 text-sm text-navy outline-none focus:border-gold";
const prices = [0, 250000, 500000, 750000, 1000000, 1500000, 2000000, 3000000, 5000000, 10000000];
/** "3465" -> "3,465"; ranges such as "1,848–5,156" are shown as typed (never NaN). */
const sizeText = (s: string) => (/^[\d,]+(\.\d+)?$/.test(s) ? Number(s.replace(/,/g, "")).toLocaleString("en-US") : s);
const blank = { q: "", city: "", status: "", type: "", beds: "", baths: "", minArea: "", maxArea: "", mls: "", minPrice: "", maxPrice: "" };

export default function ListingsExplorer({ items }: { items: Item[] }) {
  const sp = useSearchParams();
  const [v, setV] = useState(() => Object.fromEntries(Object.entries(blank).map(([k]) => [k, sp.get(k) || ""])) as typeof blank);
  const [sort, setSort] = useState("");
  const [active, setActive] = useState<number | null>(null);
  const [view, setView] = useState<"list" | "map">("list");
  const { ids: favs, toggle: toggleFav } = useFavs();
  const searches = useSavedSearches();
  const [saved, setSaved] = useState(false);
  const set = (k: keyof typeof blank) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setV((o) => ({ ...o, [k]: e.target.value }));

  const cities = useMemo(() => [...new Set(items.map((i) => i.city).filter(Boolean))].sort(), [items]);
  const types = useMemo(() => [...new Set(items.map((i) => i.type).filter(Boolean))].sort(), [items]);
  const shown = useMemo(() => {
    const q = v.q.trim().toLowerCase();
    const r = items.filter((i) =>
      (!q || `${i.title} ${i.city}`.toLowerCase().includes(q)) && (!v.city || i.city === v.city) && (v.status ? i.status === v.status : !/^(off market|sold)$/i.test(i.status)) && (!v.type || i.type === v.type) &&
      (!v.beds || Number(i.beds || 0) >= Number(v.beds)) && (!v.baths || Number(i.baths || 0) >= Number(v.baths)) &&
      (!v.minArea || Number(i.size || 0) >= Number(v.minArea)) && (!v.maxArea || (i.size && Number(i.size) <= Number(v.maxArea))) &&
      (!v.mls || (i.mls || "").toLowerCase().includes(v.mls.toLowerCase())) &&
      (!v.minPrice || Number(i.price || 0) >= Number(v.minPrice)) && (!v.maxPrice || (i.price && Number(i.price) <= Number(v.maxPrice))));
    if (sort === "low") r.sort((a, b) => Number(a.price || 1e12) - Number(b.price || 1e12));
    if (sort === "high") r.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
    return r;
  }, [items, v, sort]);
  const pins: Pin[] = shown.filter((i) => i.lat && i.lng).map((i) => ({ id: i.id, lat: i.lat!, lng: i.lng!, title: i.title, price: money(i.price), href: i.href }));
  const dirty = Object.values(v).some(Boolean);
  function saveSearch() {
    const q = new URLSearchParams(Object.entries(v).filter(([, x]) => x)).toString();
    const label = Object.values(v).filter(Boolean).join(" · ");
    searches.add({ id: String(Date.now()), label, query: q });
    setSaved(true); setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="lg:grid lg:grid-cols-[42%_1fr]">
      <div className={`${view === "map" ? "block" : "hidden"} h-[70vh] lg:sticky lg:top-24 lg:block lg:h-[calc(100vh-6rem)]`}>
        <ListingsMap pins={pins} activeId={active} onPick={setActive} />
      </div>
      <div className={`${view === "list" ? "block" : "hidden"} px-4 py-6 lg:block lg:px-8`}>
        <div className="rounded-lg border border-silver-dark bg-white p-4 shadow-sm">
          <input value={v.q} onChange={set("q")} placeholder="Location, building or keyword" className={f} />
          <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
            <select value={v.city} onChange={set("city")} className={f}><option value="">All cities</option>{cities.map((c) => <option key={c}>{c}</option>)}</select>
            <select value={v.status} onChange={set("status")} className={f}><option value="">Status</option><option>For Sale</option><option>For Rent</option><option>Off Market</option><option>Sold</option></select>
            <select value={v.type} onChange={set("type")} className={f}><option value="">Type</option>{types.map((t) => <option key={t}>{t}</option>)}</select>
            <select value={v.beds} onChange={set("beds")} className={f}><option value="">Bedrooms</option>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+</option>)}</select>
            <select value={v.baths} onChange={set("baths")} className={f}><option value="">Bathrooms</option>{[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}+</option>)}</select>
            <input value={v.minArea} onChange={set("minArea")} inputMode="numeric" placeholder="Min. area (sqft)" className={f} />
            <input value={v.maxArea} onChange={set("maxArea")} inputMode="numeric" placeholder="Max. area (sqft)" className={f} />
            <input value={v.mls} onChange={set("mls")} placeholder="Property ID" className={f} />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <select value={v.minPrice} onChange={set("minPrice")} className={f}><option value="">Min price</option>{prices.slice(1).map((p) => <option key={p} value={p}>{money(String(p))}</option>)}</select>
            <select value={v.maxPrice} onChange={set("maxPrice")} className={f}><option value="">Max price</option>{prices.slice(1).map((p) => <option key={p} value={p}>{money(String(p))}</option>)}</select>
          </div>
          <div className="mt-4 flex gap-3">
            <a href="#results" className="flex-1 rounded bg-gold py-3 text-center font-semibold text-navy hover:bg-gold-light">Search</a>
            <button onClick={saveSearch} disabled={!dirty} className="rounded border border-gold px-4 py-3 text-sm text-gold-dark enabled:hover:bg-gold/20 disabled:opacity-40">{saved ? "Saved ✓" : "Save search"}</button>
            <button onClick={() => setV(blank)} disabled={!dirty} className="rounded border border-silver-dark px-5 py-3 text-sm text-navy/70 enabled:hover:border-gold disabled:opacity-40">Clear</button>
          </div>
        </div>

        <div id="results" className="mt-6 flex scroll-mt-28 flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-navy/70"><span className="font-semibold text-navy">{shown.length}</span> {shown.length === 1 ? "listing" : "listings"} found</p>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded border border-silver-dark bg-white px-3 py-2 text-sm text-navy">
            <option value="">Default order</option><option value="low">Price (low to high)</option><option value="high">Price (high to low)</option>
          </select>
        </div>

        <div className="mt-4 space-y-5">
          {shown.map((i) => (
            <article key={i.id} onMouseEnter={() => setActive(i.id)} onMouseLeave={() => setActive(null)} className={`overflow-hidden rounded-lg border bg-white shadow-sm transition ${active === i.id ? "border-gold shadow-lg" : "border-silver-dark"}`}>
              <div className="md:flex">
                <Link href={i.href} className="relative block aspect-[4/3] bg-silver md:w-[42%] md:shrink-0 md:aspect-auto md:min-h-[210px]">
                  {i.image && <Image src={i.image} alt={i.title} fill sizes="(min-width:1024px) 25vw, 100vw" className="object-cover" placeholder="blur" blurDataURL={BLUR} loading="eager" />}
                  <span className="absolute left-3 top-3 flex gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    <span className="rounded bg-navy/85 px-2 py-1">{i.status}</span>
                    <span className="rounded bg-navy/85 px-2 py-1 text-gold">{i.featured ? "Featured Listing" : "New Development"}</span>
                  </span>
                </Link>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-navy/50">{i.type}</p>
                    <p className="mt-1 text-xl font-semibold text-navy">{money(i.price)}</p>
                    <h3 className="mt-2 !font-sans text-base font-semibold text-navy"><Link href={i.href} className="hover:text-gold-dark">{i.title}</Link></h3>
                    <p className="mt-1 text-sm text-navy/60">{i.city ? `${i.city}, United States` : "South Florida, United States"}</p>
                    {(i.beds || i.baths || i.size) && <p className="mt-3 flex gap-5 text-sm text-navy/75">{i.beds && <span>🛏 {i.beds}</span>}{i.baths && <span>🛁 {i.baths}</span>}{i.size && <span>📐 {sizeText(i.size)} SqFt</span>}</p>}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-silver-dark px-5 py-3">
                <div className="flex items-center gap-3 text-sm text-navy/70"><span className="relative h-8 w-8 overflow-hidden rounded-full"><Image src="/site/tony-portrait.jpg" alt="" fill sizes="32px" className="object-cover" placeholder="blur" blurDataURL={BLUR} loading="eager" /></span>Tony Fakiri</div>
                <div className="flex gap-2">
                  <Link href={`${i.href}#enquiry`} className="rounded border border-gold px-3 py-1.5 text-sm text-gold-dark hover:bg-gold hover:text-navy">✉ Email</Link>
                  <button onClick={() => toggleFav(i.id)} aria-label="Favorite" className={`h-9 w-9 rounded border border-gold ${favs.includes(i.id) ? "bg-gold text-navy" : "text-gold-dark hover:bg-gold/20"}`}>{favs.includes(i.id) ? "♥" : "♡"}</button>
                </div>
              </div>
            </article>
          ))}
          {!shown.length && <div className="rounded-lg border border-silver-dark bg-white p-10 text-center text-navy/70">No listings match those filters. <button onClick={() => setV(blank)} className="font-semibold text-gold-dark underline">Clear filters</button></div>}
        </div>
      </div>
      <button onClick={() => setView(view === "list" ? "map" : "list")} className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white shadow-xl lg:hidden">{view === "list" ? "Show map" : "Show list"}</button>
    </div>
  );
}
