"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { places } from "@/lib/places";
import type { Pin } from "./ListingsMap";

const ListingsMap = dynamic(() => import("./ListingsMap"), { ssr: false, loading: () => <div className="h-full w-full bg-silver" /> });

type Item = { id: string; mls: string; price: number | null; beds: number | null; baths: number | null; sqft: number | null; address: string; city: string; zip: string; type: string; status: string; lat: number | null; lng: number | null; photo: string | null; office: string };
type Res = { ok: boolean; total: number; items: Item[]; page: number; pageSize: number; error?: string };

const money = (n: number | null, rent: boolean) => (n ? "$" + n.toLocaleString("en-US") + (rent ? "/mo" : "") : "Contact for price");

export default function IdxSearch() {
  const sp = useSearchParams();
  const [mode, setMode] = useState<"buy" | "rent">(sp.get("status") === "For Rent" ? "rent" : "buy");
  const [q, setQ] = useState(sp.get("q") || "");
  const [sort, setSort] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [state, setState] = useState<"blank" | "loading" | "done" | "error">("blank");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [view, setView] = useState<"list" | "map">("list");
  const seq = useRef(0);

  const hints = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t.length < 1 ? [] : places.filter((p) => p.toLowerCase().includes(t) && p.toLowerCase() !== t).slice(0, 7);
  }, [q]);

  async function run(next: { q: string; mode: "buy" | "rent"; sort: string; page: number }, append = false) {
    const id = ++seq.current;
    setState("loading");
    try {
      const p = new URLSearchParams({ q: next.q, mode: next.mode, page: String(next.page) });
      if (next.sort) p.set("sort", next.sort);
      const r: Res = await fetch(`/api/idx/search?${p}`).then((x) => x.json());
      if (id !== seq.current) return;
      if (!r.ok) throw new Error(r.error);
      setItems((cur) => (append ? [...cur, ...r.items] : r.items));
      setTotal(r.total); setPage(next.page); setState("done");
    } catch {
      if (id === seq.current) setState("error");
    }
  }
  const search = (over: Partial<{ q: string; mode: "buy" | "rent"; sort: string }> = {}) => {
    const n = { q, mode, sort, ...over, page: 0 };
    setOpen(false);
    run(n);
  };
  useEffect(() => { if (sp.get("q") || sp.get("status")) run({ q, mode, sort, page: 0 }); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  const rent = mode === "rent";
  const pins: Pin[] = items.map((i, n) => ({ id: n, lat: i.lat ?? 0, lng: i.lng ?? 0, title: i.address, price: money(i.price, rent), href: `/listings/mls/${i.id}` })).filter((p) => p.lat && p.lng);
  const f = "rounded border px-4 py-3.5 text-sm font-semibold tracking-wider";

  return (
    <div>
      <div className="bg-navy px-5 py-10">
        <form onSubmit={(e) => { e.preventDefault(); search(); }} className="mx-auto flex max-w-5xl flex-col gap-3 md:flex-row md:items-stretch">
          <div className="flex shrink-0 overflow-hidden rounded border border-white/30 bg-white">
            {(["buy", "rent"] as const).map((m) => (
              <button key={m} type="button" onClick={() => { setMode(m); if (state !== "blank") search({ mode: m }); }} aria-pressed={mode === m} className={`px-6 py-3.5 text-sm font-semibold uppercase tracking-wider ${mode === m ? "bg-navy-soft text-white" : "text-navy hover:bg-silver"}`}>{m}</button>
            ))}
          </div>
          <div className="relative min-w-0 flex-1">
            <input value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)} placeholder="Search by Address, City, or Neighborhood" aria-label="Search by Address, City, or Neighborhood" autoComplete="off" className="w-full rounded border border-white/30 bg-white px-4 py-3.5 text-sm text-navy outline-none focus:border-white" />
            {open && hints.length > 0 && (
              <ul className="absolute z-30 mt-1 w-full overflow-hidden rounded border border-silver-dark bg-white text-sm shadow-xl">
                {hints.map((h) => <li key={h}><button type="button" onMouseDown={(e) => { e.preventDefault(); setQ(h); search({ q: h }); }} className="block w-full px-4 py-2.5 text-left text-navy hover:bg-silver">{h}</button></li>)}
              </ul>
            )}
          </div>
          <button className={`${f} border-white bg-white text-navy hover:bg-silver`}>SEARCH</button>
          <Link href="/contact" className={`${f} border-white/60 text-center text-white hover:bg-white hover:text-navy`}>BOOK A CALL</Link>
        </form>
      </div>

      {state === "blank" && <div className="mx-auto max-w-3xl px-5 py-24 text-center text-navy/60"><p className="text-lg">Search by city, neighborhood, ZIP code or street address to see active listings.</p></div>}
      {state === "error" && <div className="mx-auto max-w-3xl px-5 py-20 text-center"><p className="text-navy">The search could not load right now. Please try again, or <Link href="/contact" className="font-semibold underline">contact Tony</Link>.</p></div>}

      {state !== "blank" && state !== "error" && (
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_42%]">
          <div className="px-4 py-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-navy/70"><span className="font-semibold text-navy">{total.toLocaleString("en-US")}</span> {total === 1 ? "listing" : "listings"} found</p>
              <div className="flex items-center gap-3">
                <button onClick={() => setView(view === "list" ? "map" : "list")} className="rounded border border-silver-dark px-3 py-2 text-sm text-navy lg:hidden">{view === "list" ? "Show map" : "Show list"}</button>
                <select value={sort} onChange={(e) => { setSort(e.target.value); search({ sort: e.target.value }); }} className="rounded border border-silver-dark bg-white px-3 py-2 text-sm text-navy">
                  <option value="">Newest</option><option value="low">Price (low to high)</option><option value="high">Price (high to low)</option>
                </select>
              </div>
            </div>
            <div className={`${view === "map" ? "hidden lg:grid" : "grid"} mt-5 gap-5 sm:grid-cols-2`}>
              {items.map((i, n) => (
                <Link key={i.id} href={`/listings/mls/${i.id}`} onMouseEnter={() => setActive(n)} onMouseLeave={() => setActive(null)} className={`group overflow-hidden rounded-lg border bg-white shadow-sm transition hover:shadow-lg ${active === n ? "border-navy" : "border-silver-dark"}`}>
                  <div className="relative aspect-[4/3] bg-silver">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {i.photo && <img src={i.photo} alt={i.address} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />}
                  </div>
                  <div className="p-4">
                    <p className="text-xl font-semibold text-navy">{money(i.price, rent)}</p>
                    <p className="mt-1 text-sm text-navy/75">{[i.beds != null && `${i.beds} bd`, i.baths != null && `${i.baths} ba`, i.sqft && `${i.sqft.toLocaleString("en-US")} sqft`].filter(Boolean).join(" · ")}</p>
                    <p className="mt-1 text-sm text-navy">{i.address}</p>
                    <p className="mt-2 text-[11px] leading-tight text-navy/50">MLS® {i.mls}{i.office ? ` · Listing courtesy of ${i.office}` : ""}</p>
                  </div>
                </Link>
              ))}
            </div>
            {state === "loading" && <p className="mt-6 text-center text-sm text-navy/60">Loading…</p>}
            {state === "done" && !items.length && <p className="mt-10 rounded-lg border border-silver-dark p-10 text-center text-navy/70">No active listings match that search. Try a nearby city or a shorter address.</p>}
            {state === "done" && items.length < total && items.length < 240 && (
              <div className="mt-8 text-center"><button onClick={() => run({ q, mode, sort, page: page + 1 }, true)} className="rounded border border-navy px-8 py-3 text-sm font-semibold text-navy hover:bg-navy hover:text-white">Show more</button></div>
            )}
          </div>
          <div className={`${view === "map" ? "block" : "hidden"} h-[70vh] lg:sticky lg:top-24 lg:block lg:h-[calc(100vh-6rem)]`}>
            <ListingsMap pins={pins} activeId={active} onPick={setActive} />
          </div>
        </div>
      )}
      <p className="mx-auto max-w-4xl px-5 pb-12 pt-6 text-center text-[11px] leading-relaxed text-navy/50">
        Listing information is provided by the MIAMI Association of REALTORS® MLS and is deemed reliable but not guaranteed. Data is for consumers&rsquo; personal, non-commercial use only and may not be used for any purpose other than identifying prospective properties. Tony Fakiri · LoKation Real Estate.
      </p>
    </div>
  );
}
