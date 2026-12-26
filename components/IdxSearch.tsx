"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { places } from "@/lib/places";
import type { Pin, LL } from "./ListingsMap";
import { useSavedSearches } from "@/lib/saved";
import { MlsHeart } from "@/components/Heart";

const ListingsMap = dynamic(() => import("./ListingsMap"), { ssr: false, loading: () => <div className="h-full w-full bg-silver" /> });

type Item = { id: string; mls: string; price: number | null; beds: number | null; baths: number | null; sqft: number | null; address: string; city: string; zip: string; type: string; status: string; lat: number | null; lng: number | null; photo: string | null; office: string };
type Res = { ok: boolean; total: number; items: Item[]; page: number; pageSize: number; error?: string };

type Filt = { minPrice: string; maxPrice: string; beds: string; baths: string; types: string[]; minSqft: string; minYear: string; waterfront: boolean; pool: boolean };
const TYPE_LABELS: [string, string][] = [["house", "Single family"], ["condo", "Condo"], ["townhouse", "Townhouse"], ["multi", "Multi-family"], ["land", "Land"]];
const BUY_PRICES = [100000, 200000, 300000, 400000, 500000, 750000, 1000000, 1500000, 2000000, 3000000, 5000000, 10000000];
const RENT_PRICES = [1000, 1500, 2000, 3000, 4000, 5000, 7500, 10000, 15000, 20000];
const short = (n: number) => (n >= 1e6 ? `$${n / 1e6}M` : `$${n / 1e3}K`);
const money = (n: number | null, rent: boolean) => (n ? "$" + n.toLocaleString("en-US") + (rent ? "/mo" : "") : "Contact for price");

export default function IdxSearch() {
  const sp = useSearchParams();
  const [mode, setMode] = useState<"buy" | "rent">(sp.get("status") === "For Rent" ? "rent" : "buy");
  const [q, setQ] = useState(sp.get("q") || sp.get("city") || "");
  const [sort, setSort] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [state, setState] = useState<"blank" | "loading" | "done" | "error">("blank");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [view, setView] = useState<"list" | "map">("list");
  const seq = useRef(0);
  const [fl, setFl] = useState<Filt>({ minPrice: sp.get("minPrice") || "", maxPrice: sp.get("maxPrice") || "", beds: sp.get("beds") || "", baths: sp.get("baths") || "", types: (sp.get("types") || "").split(",").filter(Boolean), minSqft: sp.get("minSqft") || "", minYear: sp.get("minYear") || "", waterfront: sp.get("waterfront") === "1", pool: sp.get("pool") === "1" });
  const pairOf = (v: string | null): LL | null => { const a = (v || "").split(",").map(Number); return a.length === 2 && a.every(Number.isFinite) ? [a[0], a[1]] : null; };
  const [near, setNear] = useState<LL | null>(() => pairOf(sp.get("near")));
  const [poly, setPoly] = useState<LL[] | null>(() => { const t = (sp.get("poly") || "").split(";").map((x) => pairOf(x)).filter(Boolean) as LL[]; return t.length >= 3 ? t : null; });
  const [drawing, setDrawing] = useState(false);
  const [finishTick, setFinishTick] = useState(0);
  const [drawN, setDrawN] = useState(0);
  const [locErr, setLocErr] = useState("");
  const [saved, setSaved] = useState(false);
  const saver = useSavedSearches();
  const [panel, setPanel] = useState<string | null>(null);

  const hints = useMemo(() => {
    const t = q.trim().toLowerCase();
    return (t ? places.filter((p) => p.toLowerCase().includes(t) && p.toLowerCase() !== t) : places).slice(0, 8);
  }, [q]);

  async function run(next: { q: string; mode: "buy" | "rent"; sort: string; page: number; fl?: Filt; near?: LL | null; poly?: LL[] | null }, append = false) {
    const id = ++seq.current;
    setState("loading");
    try {
      const p = new URLSearchParams({ q: next.q, mode: next.mode, page: String(next.page) });
      if (next.sort) p.set("sort", next.sort);
      const F = next.fl || fl;
      (["minPrice", "maxPrice", "beds", "baths", "minSqft", "minYear"] as const).forEach((k) => F[k] && p.set(k, F[k]));
      if (F.types.length) p.set("types", F.types.join(","));
      if (F.waterfront) p.set("waterfront", "1");
      if (F.pool) p.set("pool", "1");
      const N = next.near === undefined ? near : next.near, P = next.poly === undefined ? poly : next.poly;
      if (N) p.set("near", N.join(","));
      if (P) p.set("poly", P.map((t) => t.map((v) => +v.toFixed(5)).join(",")).join(";"));
      const r: Res = await fetch(`/api/idx/search?${p}`).then((x) => x.json());
      if (id !== seq.current) return;
      if (!r.ok) throw new Error(r.error);
      setItems((cur) => (append ? [...cur, ...r.items] : r.items));
      setTotal(r.total); setPage(next.page); setState("done");
    } catch {
      if (id === seq.current) setState("error");
    }
  }
  const search = (over: Partial<{ q: string; mode: "buy" | "rent"; sort: string; fl: Filt; near: LL | null; poly: LL[] | null }> = {}) => {
    const n = { q, mode, sort, fl, near, poly, ...over, page: 0 };
    setOpen(false);
    run(n);
  };
  useEffect(() => { if (sp.toString()) run({ q, mode, sort, page: 0 }); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);

  const rent = mode === "rent";
  function nearMe() {
    setLocErr(""); setOpen(false);
    if (!navigator.geolocation) { setLocErr("Your browser can't share its location."); return; }
    navigator.geolocation.getCurrentPosition(
      (pos) => { const n: LL = [pos.coords.latitude, pos.coords.longitude]; setNear(n); setPoly(null); setQ(""); search({ q: "", near: n, poly: null }); },
      () => setLocErr("Location is blocked. Allow it in your browser, or search by city instead."),
      { timeout: 10000 },
    );
  }
  function donePoly(pl: LL[]) { setDrawing(false); setPoly(pl); setNear(null); setQ(""); search({ q: "", poly: pl, near: null }); }
  function clearArea() { setPoly(null); setNear(null); setDrawing(false); search({ poly: null, near: null }); }
  function saveSearch() {
    const p = new URLSearchParams({ status: rent ? "For Rent" : "For Sale" });
    if (q.trim()) p.set("q", q.trim());
    (["minPrice", "maxPrice", "beds", "baths", "minSqft", "minYear"] as const).forEach((k) => fl[k] && p.set(k, fl[k]));
    if (fl.types.length) p.set("types", fl.types.join(","));
    if (fl.waterfront) p.set("waterfront", "1");
    if (fl.pool) p.set("pool", "1");
    if (near) p.set("near", near.map((v) => +v.toFixed(5)).join(","));
    if (poly) p.set("poly", poly.map((t) => t.map((v) => +v.toFixed(5)).join(",")).join(";"));
    const bits = [q.trim() || (near ? "Near me" : poly ? "Drawn area" : "All South Florida"), rent ? "for rent" : "for sale"];
    if (fl.beds) bits.push(`${fl.beds}+ beds`);
    if (fl.minPrice || fl.maxPrice) bits.push(`${fl.minPrice ? short(+fl.minPrice) : "Any"}–${fl.maxPrice ? short(+fl.maxPrice) : "Any"}`);
    saver.add({ id: String(Date.now()), label: bits.join(" · "), query: p.toString() });
    setSaved(true); setTimeout(() => setSaved(false), 4000);
  }

  const pins: Pin[] = items.map((i, n) => ({ id: n, lat: i.lat ?? 0, lng: i.lng ?? 0, title: i.address, price: money(i.price, rent), href: `/listings/mls/${i.id}` })).filter((p) => p.lat && p.lng);
  const f = "rounded border px-4 py-3.5 text-sm font-semibold tracking-wider";

  return (
    <div>
      <div className="bg-navy px-5 py-10">
        <form onSubmit={(e) => { e.preventDefault(); if (q.trim()) { setNear(null); setPoly(null); search({ near: null, poly: null }); } else search(); }} className="mx-auto flex max-w-5xl flex-col gap-3 md:flex-row md:items-stretch">
          <div className="flex shrink-0 overflow-hidden rounded border border-white/30 bg-white">
            {(["buy", "rent"] as const).map((m) => (
              <button key={m} type="button" onClick={() => { setMode(m); const nf = { ...fl, minPrice: "", maxPrice: "" }; setFl(nf); if (state !== "blank") search({ mode: m, fl: nf }); }} aria-pressed={mode === m} className={`px-6 py-3.5 text-sm font-semibold uppercase tracking-wider ${mode === m ? "bg-navy-soft text-white" : "text-navy hover:bg-silver"}`}>{m}</button>
            ))}
          </div>
          <div className="relative min-w-0 flex-1">
            <input value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)} placeholder="Search by Address, City, or Neighborhood" aria-label="Search by Address, City, or Neighborhood" autoComplete="off" className="w-full rounded border border-white/30 bg-white px-4 py-3.5 text-sm text-navy outline-none focus:border-white" />
            {open && (
              <ul className="absolute z-30 mt-1 w-full overflow-hidden rounded border border-silver-dark bg-white text-sm shadow-xl">
                <li><button type="button" onMouseDown={(e) => { e.preventDefault(); nearMe(); }} className="block w-full px-4 py-2.5 text-left font-semibold text-navy underline hover:bg-silver">Search Near Me</button></li>
                {!q.trim() && <li className="px-4 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-navy/50">Locations</li>}
                {hints.map((h) => <li key={h}><button type="button" onMouseDown={(e) => { e.preventDefault(); setQ(h); setNear(null); setPoly(null); search({ q: h, near: null, poly: null }); }} className="block w-full px-4 py-2.5 text-left text-navy hover:bg-silver">{h}, FL</button></li>)}
              </ul>
            )}
            {false && (
              <ul className="absolute z-30 mt-1 w-full overflow-hidden rounded border border-silver-dark bg-white text-sm shadow-xl">
                {hints.map((h) => <li key={h}><button type="button" onMouseDown={(e) => { e.preventDefault(); setQ(h); search({ q: h }); }} className="block w-full px-4 py-2.5 text-left text-navy hover:bg-silver">{h}</button></li>)}
              </ul>
            )}
          </div>
          <button className={`${f} border-white bg-white text-navy hover:bg-silver`}>SEARCH</button>
          <Link href="/contact" className={`${f} border-white/60 text-center text-white hover:bg-white hover:text-navy`}>BOOK A CALL</Link>
        </form>
      </div>

      <div className="relative z-20 border-b border-silver-dark bg-white px-4 py-3">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2">
          <Chip id="price" label={fl.minPrice || fl.maxPrice ? `${fl.minPrice ? short(+fl.minPrice) : "Any"} – ${fl.maxPrice ? short(+fl.maxPrice) : "Any"}` : "Any price"} on={!!(fl.minPrice || fl.maxPrice)} panel={panel} setPanel={setPanel}>
            <div className="grid w-64 grid-cols-2 gap-3">
              {(["minPrice", "maxPrice"] as const).map((k) => (
                <label key={k} className="text-xs font-semibold text-navy">{k === "minPrice" ? "Min" : "Max"}
                  <select value={fl[k]} onChange={(e) => setFl({ ...fl, [k]: e.target.value })} className="mt-1 w-full rounded border border-silver-dark bg-white px-2 py-2 text-sm font-normal"><option value="">Any</option>{(rent ? RENT_PRICES : BUY_PRICES).map((v) => <option key={v} value={v}>{short(v)}</option>)}</select>
                </label>
              ))}
            </div>
            <Apply onApply={() => { setPanel(null); search({ fl }); }} />
          </Chip>
          <Chip id="beds" label={fl.beds ? `${fl.beds}+ beds` : "All beds"} on={!!fl.beds} panel={panel} setPanel={setPanel}>
            <Pills value={fl.beds} onPick={(v) => { const nf = { ...fl, beds: v }; setFl(nf); setPanel(null); search({ fl: nf }); }} />
          </Chip>
          <Chip id="baths" label={fl.baths ? `${fl.baths}+ baths` : "All baths"} on={!!fl.baths} panel={panel} setPanel={setPanel}>
            <Pills value={fl.baths} onPick={(v) => { const nf = { ...fl, baths: v }; setFl(nf); setPanel(null); search({ fl: nf }); }} />
          </Chip>
          <Chip id="types" label={fl.types.length ? `${fl.types.length} type${fl.types.length > 1 ? "s" : ""}` : "All property types"} on={fl.types.length > 0} panel={panel} setPanel={setPanel}>
            <TypeBoxes fl={fl} setFl={setFl} />
            <Apply onApply={() => { setPanel(null); search({ fl }); }} />
          </Chip>
          <Chip id="more" label="All filters" on={!!(fl.minSqft || fl.minYear || fl.waterfront || fl.pool)} panel={panel} setPanel={setPanel} right>
            <div className="w-72 space-y-4">
              <TypeBoxes fl={fl} setFl={setFl} />
              <label className="block text-xs font-semibold text-navy">Min. square feet
                <select value={fl.minSqft} onChange={(e) => setFl({ ...fl, minSqft: e.target.value })} className="mt-1 w-full rounded border border-silver-dark bg-white px-2 py-2 text-sm font-normal"><option value="">Any</option>{[500, 750, 1000, 1500, 2000, 3000, 4000, 5000].map((v) => <option key={v} value={v}>{v.toLocaleString("en-US")}+ sqft</option>)}</select>
              </label>
              <label className="block text-xs font-semibold text-navy">Year built
                <select value={fl.minYear} onChange={(e) => setFl({ ...fl, minYear: e.target.value })} className="mt-1 w-full rounded border border-silver-dark bg-white px-2 py-2 text-sm font-normal"><option value="">Any</option>{[1970, 1990, 2000, 2010, 2020, 2024].map((v) => <option key={v} value={v}>{v} or newer</option>)}</select>
              </label>
              <label className="flex items-center gap-2 text-sm text-navy"><input type="checkbox" checked={fl.waterfront} onChange={(e) => setFl({ ...fl, waterfront: e.target.checked })} /> Waterfront</label>
              <label className="flex items-center gap-2 text-sm text-navy"><input type="checkbox" checked={fl.pool} onChange={(e) => setFl({ ...fl, pool: e.target.checked })} /> Private pool</label>
              <div className="flex gap-2">
                <button type="button" onClick={() => { const c = { minPrice: "", maxPrice: "", beds: "", baths: "", types: [], minSqft: "", minYear: "", waterfront: false, pool: false }; setFl(c); setPanel(null); search({ fl: c }); }} className="flex-1 rounded border border-silver-dark py-2 text-sm text-navy">Clear all</button>
                <button type="button" onClick={() => { setPanel(null); search({ fl }); }} className="flex-1 rounded bg-navy py-2 text-sm font-semibold text-white">Apply</button>
              </div>
            </div>
          </Chip>
        </div>
      </div>

      {locErr && <p className="bg-silver px-5 py-3 text-center text-sm text-navy">{locErr}</p>}
      {saved && <p className="bg-navy px-5 py-3 text-center text-sm text-white">Search saved. <Link href="/saved" className="font-semibold underline">View saved searches</Link></p>}
      {state === "blank" && <div className="mx-auto max-w-3xl px-5 py-24 text-center text-navy/60"><p className="text-lg">Search by city, neighborhood, ZIP code or street address to see active listings.</p><div className="mt-6 flex flex-wrap justify-center gap-3"><button onClick={nearMe} className="rounded border border-navy px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white">Search Near Me</button><button onClick={() => { setDrawing(true); setDrawN(0); search({ q: "" }); }} className="rounded border border-navy px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white">Draw an area on the map</button></div></div>}
      {state === "error" && <div className="mx-auto max-w-3xl px-5 py-20 text-center"><p className="text-navy">The search could not load right now. Please try again, or <Link href="/contact" className="font-semibold underline">contact Tony</Link>.</p></div>}

      {state !== "blank" && state !== "error" && (
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_42%]">
          <div className="px-4 py-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-navy/70"><span className="font-semibold text-navy">{total.toLocaleString("en-US")}</span> {total === 1 ? "listing" : "listings"} found</p>
              <div className="flex items-center gap-3">
                <button onClick={saveSearch} className="rounded border border-navy px-3 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white">Save search</button>
                <button onClick={() => setView(view === "list" ? "map" : "list")} className="rounded border border-silver-dark px-3 py-2 text-sm text-navy lg:hidden">{view === "list" ? "Show map" : "Show list"}</button>
                <select value={sort} onChange={(e) => { setSort(e.target.value); search({ sort: e.target.value }); }} className="rounded border border-silver-dark bg-white px-3 py-2 text-sm text-navy">
                  <option value="">Newest</option><option value="low">Price (low to high)</option><option value="high">Price (high to low)</option>
                </select>
              </div>
            </div>
            <div className={`${view === "map" ? "hidden lg:grid" : "grid"} mt-5 gap-5 sm:grid-cols-2`}>
              {items.map((i, n) => (
                <div key={i.id} className="relative">
                <Link href={`/listings/mls/${i.id}`} onMouseEnter={() => setActive(n)} onMouseLeave={() => setActive(null)} className={`group block h-full overflow-hidden rounded-lg border bg-white shadow-sm transition hover:shadow-lg ${active === n ? "border-navy" : "border-silver-dark"}`}>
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
                <MlsHeart home={{ ...i, rent }} />
                </div>
              ))}
            </div>
            {state === "loading" && <p className="mt-6 text-center text-sm text-navy/60">Loading…</p>}
            {state === "done" && !items.length && <p className="mt-10 rounded-lg border border-silver-dark p-10 text-center text-navy/70">No active listings match that search. Try a nearby city or a shorter address.</p>}
            {state === "done" && items.length < total && items.length < 240 && (
              <div className="mt-8 text-center"><button onClick={() => run({ q, mode, sort, page: page + 1 }, true)} className="rounded border border-navy px-8 py-3 text-sm font-semibold text-navy hover:bg-navy hover:text-white">Show more</button></div>
            )}
          </div>
          <div className={`${view === "map" ? "block" : "hidden"} h-[70vh] lg:sticky lg:top-24 lg:block lg:h-[calc(100vh-6rem)]`}>
            <div className="relative h-full w-full">
              <ListingsMap pins={pins} activeId={active} onPick={setActive} drawing={drawing} finishTick={finishTick} polygon={poly} onPolygon={donePoly} onPoints={setDrawN} />
              <div className="absolute left-14 top-3 z-[500] flex gap-2">
                {!drawing && <button onClick={() => { setDrawing(true); setDrawN(0); setView("map"); }} className="rounded bg-white px-4 py-2 text-sm font-semibold text-navy shadow-md hover:bg-silver">{poly ? "Redraw" : "Draw area"}</button>}
                {drawing && <><button onClick={() => setFinishTick((t) => t + 1)} disabled={drawN < 3} className="rounded bg-navy px-4 py-2 text-sm font-semibold text-white shadow-md disabled:opacity-50">Finish ({drawN} points)</button><button onClick={() => setDrawing(false)} className="rounded bg-white px-4 py-2 text-sm text-navy shadow-md">Cancel</button></>}
                {!drawing && (poly || near) && <button onClick={clearArea} className="rounded bg-white px-4 py-2 text-sm text-navy shadow-md hover:bg-silver">✕ Remove</button>}
              </div>
              {drawing && <p className="absolute bottom-6 left-1/2 z-[500] -translate-x-1/2 rounded bg-navy px-4 py-2 text-xs text-white shadow-md">Click the map to outline an area, then press Finish.</p>}
            </div>
          </div>
        </div>
      )}
      <p className="mx-auto max-w-4xl px-5 pb-12 pt-6 text-center text-[11px] leading-relaxed text-navy/50">
        Listing information is provided by the MIAMI Association of REALTORS® MLS and is deemed reliable but not guaranteed. Data is for consumers&rsquo; personal, non-commercial use only and may not be used for any purpose other than identifying prospective properties. Tony Fakiri · LoKation Real Estate.
      </p>
    </div>
  );
}

function Chip({ id, label, on, panel, setPanel, children, right }: { id: string; label: string; on: boolean; panel: string | null; setPanel: (v: string | null) => void; children: React.ReactNode; right?: boolean }) {
  const open = panel === id;
  return (
    <div className="relative">
      <button type="button" onClick={() => setPanel(open ? null : id)} aria-expanded={open} className={`rounded border px-4 py-2.5 text-sm ${on ? "border-navy bg-navy text-white" : "border-silver-dark text-navy hover:border-navy"}`}>{label} <span className="text-xs opacity-60">▾</span></button>
      {open && (<>
        <div className="fixed inset-0 z-30" onClick={() => setPanel(null)} />
        <div className={`absolute top-full z-40 mt-2 max-h-[70vh] overflow-auto rounded-lg border border-silver-dark bg-white p-4 shadow-xl ${right ? "right-0 md:left-auto" : "left-0"}`}>{children}</div>
      </>)}
    </div>
  );
}
const Apply = ({ onApply }: { onApply: () => void }) => <button type="button" onClick={onApply} className="mt-4 w-full rounded bg-navy py-2 text-sm font-semibold text-white">Apply</button>;
function Pills({ value, onPick }: { value: string; onPick: (v: string) => void }) {
  return <div className="flex gap-1.5">{["", "1", "2", "3", "4", "5"].map((v) => <button key={v} type="button" onClick={() => onPick(v)} className={`rounded border px-3.5 py-2 text-sm ${value === v ? "border-navy bg-navy text-white" : "border-silver-dark text-navy hover:border-navy"}`}>{v ? `${v}+` : "Any"}</button>)}</div>;
}
function TypeBoxes({ fl, setFl }: { fl: Filt; setFl: (f: Filt) => void }) {
  return (
    <div className="space-y-2"><p className="text-xs font-semibold text-navy">Property type</p>
      {TYPE_LABELS.map(([k, l]) => <label key={k} className="flex items-center gap-2 text-sm text-navy"><input type="checkbox" checked={fl.types.includes(k)} onChange={(e) => setFl({ ...fl, types: e.target.checked ? [...fl.types, k] : fl.types.filter((t) => t !== k) })} /> {l}</label>)}
    </div>
  );
}
