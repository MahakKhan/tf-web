"use client";
import { useCallback, useEffect, useState } from "react";
import type { Listing } from "@/lib/listingTypes";
import { money } from "@/lib/listingTypes";
import { api, ui } from "./api";
import PhotoUploader from "./PhotoUploader";

const CITIES = ["Miami", "Miami Beach", "Aventura", "Sunny Isles Beach", "Bay Harbor Islands", "Brickell", "Coconut Grove", "Coral Gables", "Bal Harbour", "Key Biscayne", "Wynwood", "Hallandale Beach", "Weston", "Pompano Beach", "Fort Lauderdale", "Boca Raton", "West Palm Beach"];
const STATUSES = ["For Sale", "For Rent", "Off Market", "Pre-construction", "Sold"];
const TAGS = ["Branded", "Beachfront", "Waterfront"];

type Form = { id?: number; kind: "home" | "development"; title: string; slug: string; status: string; price: string; beds: string; baths: string; size: string; land: string; city: string; type: string; address: string; mls: string; mlsUrl: string; video: string; lat: string; lng: string; headline: string; description: string; details: string; featured: boolean; tags: string[]; gallery: string[] };
const blank = (kind: "home" | "development"): Form => ({ kind, title: "", slug: "", status: kind === "development" ? "Pre-construction" : "For Sale", price: "", beds: "", baths: "", size: "", land: "", city: "", type: kind === "development" ? "Condo" : "Single Family Home", address: "", mls: "", mlsUrl: "", video: "", lat: "", lng: "", headline: "", description: "", details: "", featured: false, tags: [], gallery: [] });
const fromListing = (l: Listing): Form => ({ id: l.id, kind: l.kind ?? "home", title: l.title, slug: l.slug, status: l.status, price: l.price ?? "", beds: l.beds ?? "", baths: l.baths ?? "", size: l.size ?? "", land: l.land ?? "", city: l.city, type: l.type, address: l.address, mls: l.mls ?? "", mlsUrl: l.mlsUrl ?? "", video: l.video ?? "", lat: l.lat != null ? String(l.lat) : "", lng: l.lng != null ? String(l.lng) : "", headline: l.headline ?? "", description: l.paragraphs?.length ? l.paragraphs.join("\n\n") : l.description, details: (l.details ?? []).map(([k, v]) => `${k}: ${v}`).join("\n"), featured: !!l.featured, tags: l.tags ?? [], gallery: l.gallery.length ? l.gallery : l.image ? [l.image] : [] });

function Field({ label, children, wide }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return <label className={wide ? "sm:col-span-2 lg:col-span-3" : ""}><span className={ui.label}>{label}</span>{children}</label>;
}

function ListingForm({ initial, onDone }: { initial: Form; onDone: (msg?: string) => void }) {
  const [f, setF] = useState<Form>(initial); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }));
  const dev = f.kind === "development";
  async function save(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    const body = { ...f, details: f.details.split("\n").map((ln) => { const i = ln.indexOf(":"); return i > 0 ? [ln.slice(0, i).trim(), ln.slice(i + 1).trim()] : null; }).filter(Boolean) };
    const r = f.id ? await api(`/api/admin/listings/${f.id}`, "PUT", body) : await api("/api/admin/listings", "POST", body);
    setBusy(false);
    if (r.ok) onDone("Saved. It is live on the site now."); else setErr(r.error || "Could not save.");
  }
  return (
    <form onSubmit={save} className="space-y-6">
      <div className={ui.card + " grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
        <Field label="Title (name or address) *" wide><input required value={f.title} onChange={(e) => set("title", e.target.value)} className={ui.input} placeholder={dev ? "Project name" : "123 Ocean Dr #1204, Miami Beach"} /></Field>
        <Field label="Status"><select value={f.status} onChange={(e) => set("status", e.target.value)} className={ui.input}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></Field>
        <Field label="Price (USD)"><input inputMode="numeric" value={f.price} onChange={(e) => set("price", e.target.value)} className={ui.input} placeholder="1250000" /></Field>
        <Field label="City / area"><input list="cities" value={f.city} onChange={(e) => set("city", e.target.value)} className={ui.input} /><datalist id="cities">{CITIES.map((c) => <option key={c} value={c} />)}</datalist></Field>
        <Field label="Property type"><input value={f.type} onChange={(e) => set("type", e.target.value)} className={ui.input} placeholder="Condo, Single Family Home…" /></Field>
        {!dev && <><Field label="Bedrooms"><input inputMode="numeric" value={f.beds} onChange={(e) => set("beds", e.target.value)} className={ui.input} /></Field>
          <Field label="Bathrooms"><input inputMode="decimal" value={f.baths} onChange={(e) => set("baths", e.target.value)} className={ui.input} /></Field>
          <Field label="Living area (sq ft)"><input inputMode="numeric" value={f.size} onChange={(e) => set("size", e.target.value)} className={ui.input} /></Field>
          <Field label="Lot size (sq ft)"><input inputMode="numeric" value={f.land} onChange={(e) => set("land", e.target.value)} className={ui.input} /></Field>
          <Field label="Street address"><input value={f.address} onChange={(e) => set("address", e.target.value)} className={ui.input} /></Field>
          <Field label="MLS #"><input value={f.mls} onChange={(e) => set("mls", e.target.value)} className={ui.input} /></Field></>}
        {dev && <Field label="Tags" wide><div className="flex flex-wrap gap-4 pt-1">{TAGS.map((t) => <label key={t} className="flex items-center gap-2 text-sm text-navy"><input type="checkbox" checked={f.tags.includes(t)} onChange={(e) => set("tags", e.target.checked ? [...f.tags, t] : f.tags.filter((x) => x !== t))} />{t}</label>)}</div></Field>}
        {!dev && <Field label="Featured on the home page"><label className="flex items-center gap-2 pt-2 text-sm text-navy"><input type="checkbox" checked={f.featured} onChange={(e) => set("featured", e.target.checked)} /> Show as a featured listing</label></Field>}
      </div>

      <div className={ui.card}><h3 className="mb-3 text-lg text-navy">Photos</h3><PhotoUploader value={f.gallery} onChange={(v) => set("gallery", v)} /></div>

      <div className={ui.card + " space-y-4"}>
        <h3 className="text-lg text-navy">Description</h3>
        <Field label="Short headline (optional)"><input value={f.headline} onChange={(e) => set("headline", e.target.value)} className={ui.input} placeholder="Oceanfront · $699,900 · 2 BD · 2 BA" /></Field>
        <Field label="Description (leave a blank line between paragraphs)"><textarea rows={8} value={f.description} onChange={(e) => set("description", e.target.value)} className={ui.input} /></Field>
        <Field label="Extra details (one per line, “Name: value”)"><textarea rows={6} value={f.details} onChange={(e) => set("details", e.target.value)} className={ui.input} placeholder={"Year built: 2019\nView: Ocean\nHOA: $1,200/month\nTaxes: $9,800 (2025)"} /></Field>
      </div>

      <div className={ui.card + " grid gap-4 sm:grid-cols-2"}>
        <Field label="YouTube video link (optional)"><input value={f.video} onChange={(e) => set("video", e.target.value)} className={ui.input} placeholder="https://www.youtube.com/watch?v=…" /></Field>
        <Field label="Public MLS / IDX link (optional)"><input value={f.mlsUrl} onChange={(e) => set("mlsUrl", e.target.value)} className={ui.input} placeholder="https://…" /></Field>
        <Field label="Map latitude (optional)"><input value={f.lat} onChange={(e) => set("lat", e.target.value)} className={ui.input} placeholder="25.7907" /></Field>
        <Field label="Map longitude (optional)"><input value={f.lng} onChange={(e) => set("lng", e.target.value)} className={ui.input} placeholder="-80.1300" /></Field>
        <Field label="Web address ending (optional)"><input value={f.slug} onChange={(e) => set("slug", e.target.value)} className={ui.input} placeholder="made from the title if empty" /></Field>
      </div>

      {err && <p className="rounded bg-rose-50 p-3 text-sm text-rose-800">{err}</p>}
      <div className="flex gap-3"><button disabled={busy} className={ui.btn}>{busy ? "Saving…" : f.id ? "Save changes" : "Publish"}</button><button type="button" onClick={() => onDone()} className={ui.btn2}>Cancel</button></div>
    </form>
  );
}

export default function ListingsAdmin({ kind }: { kind: "home" | "development" }) {
  const [all, setAll] = useState<Listing[] | null>(null); const [edit, setEdit] = useState<Form | null>(null); const [note, setNote] = useState(""); const [q, setQ] = useState("");
  const load = useCallback(() => { api<{ listings: Listing[] }>("/api/admin/listings").then((r) => r.ok && setAll(r.listings)); }, []);
  useEffect(load, [load]);
  if (edit) return <ListingForm key={edit.id ?? "new"} initial={edit} onDone={(m) => { setEdit(null); if (m) setNote(m); load(); }} />;
  if (!all) return <p className="text-navy/60">Loading…</p>;
  const rows = all.filter((l) => (l.kind ?? "home") === kind && l.title.toLowerCase().includes(q.toLowerCase()));
  const hrefFor = (l: Listing) => (kind === "development" ? `/developments/${l.slug}` : `/listings/${l.slug}`);
  return (
    <div className="space-y-4">
      {note && <p className="rounded bg-emerald-50 p-3 text-sm text-emerald-800">{note}</p>}
      <div className="flex flex-wrap items-center gap-3"><button onClick={() => { setNote(""); setEdit(blank(kind)); }} className={ui.btn}>+ Add {kind === "home" ? "a home" : "a development"}</button><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className={ui.input + " !w-60"} /><span className="ml-auto text-sm text-navy/55">{rows.length} shown</span></div>
      <div className="space-y-2">
        {rows.map((l) => (
          <div key={l.id} className={ui.card + " flex flex-wrap items-center gap-4 !p-3"}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {l.image ? <img src={l.image} alt="" className="h-16 w-24 rounded object-cover" /> : <div className="h-16 w-24 rounded bg-silver" />}
            <div className="min-w-0 flex-1"><p className="truncate font-semibold text-navy">{l.title}</p><p className="text-sm text-navy/60">{l.city || "—"} · {l.status} · {money(l.price)}{l.featured && <span className="ml-2 rounded bg-navy px-1.5 text-xs font-semibold text-white">Featured</span>}</p></div>
            <a href={hrefFor(l)} target="_blank" className={ui.btn2}>View</a>
            <button onClick={() => { setNote(""); setEdit(fromListing(l)); }} className={ui.btn2}>Edit</button>
            <button className={ui.danger} onClick={async () => { if (confirm(`Delete “${l.title}” from the site?`)) { await api(`/api/admin/listings/${l.id}`, "DELETE"); setNote("Deleted."); load(); } }}>Delete</button>
          </div>
        ))}
        {rows.length === 0 && <p className={ui.card + " text-sm text-navy/60"}>Nothing found.</p>}
      </div>
    </div>
  );
}
