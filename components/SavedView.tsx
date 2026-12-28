"use client";
import Image from "next/image";
import Link from "next/link";
import { useFavs, useMlsFavs, useSavedSearches } from "@/lib/saved";
import { Share } from "./Share";
import type { Item } from "./ListingsExplorer";

const money = (p: string | null) => (p ? "$" + Number(p).toLocaleString("en-US") : "Contact for pricing");

export default function SavedView({ items }: { items: Item[] }) {
  const { ids, toggle } = useFavs();
  const searches = useSavedSearches();
  const mls = useMlsFavs();
  const saved = items.filter((i) => ids.includes(i.id));
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <h1 className="text-4xl text-navy">Saved Homes</h1>
      <p className="mt-2 text-navy/70">Homes you have hearted and searches you have saved. They are stored in this browser.</p>

      <h2 className="mt-12 text-2xl text-navy">Saved homes ({saved.length + mls.items.length})</h2>
      {saved.length + mls.items.length ? (
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {saved.map((i) => (
            <div key={i.id} className="rounded-lg border border-silver-dark bg-white shadow-sm">
              <Link href={i.href} className="relative block aspect-[4/3] overflow-hidden rounded-t-lg bg-silver">{i.image && <Image src={i.image} alt={i.title} fill sizes="33vw" className="object-cover" />}</Link>
              <div className="p-5">
                <p className="text-sm text-navy">{i.city || "South Florida"}</p>
                <h3 className="mt-1 text-lg text-navy"><Link href={i.href} className="hover:text-navy hover:underline">{i.title}</Link></h3>
                <p className="mt-1 font-semibold">{money(i.price)}</p>
                <div className="mt-3 flex items-center justify-between"><button onClick={() => toggle(i.id)} className="text-sm text-navy/60 underline hover:text-navy">Remove</button><Share path={i.href} title={i.title} className="border border-silver-dark" /></div>
              </div>
            </div>
          ))}
          {mls.items.map((h) => (
            <div key={h.id} className="rounded-lg border border-silver-dark bg-white shadow-sm">
              <Link href={`/listings/mls/${h.id}`} className="relative block aspect-[4/3] overflow-hidden rounded-t-lg bg-silver">{/* eslint-disable-next-line @next/next/no-img-element */}{h.photo && <img src={h.photo} alt={h.address} referrerPolicy="no-referrer" className="h-full w-full object-cover" />}</Link>
              <div className="p-5">
                <h3 className="text-lg text-navy"><Link href={`/listings/mls/${h.id}`} className="hover:underline">{h.address}</Link></h3>
                <p className="mt-1 font-semibold">{h.price ? "$" + h.price.toLocaleString("en-US") + (h.rent ? "/mo" : "") : "Contact for price"}</p>
                <p className="mt-1 text-[11px] text-navy/50">MLS® {h.mls}{h.office ? ` · Listing courtesy of ${h.office}` : ""}</p>
                <div className="mt-3 flex items-center justify-between"><button onClick={() => mls.toggle(h)} className="text-sm text-navy/60 underline hover:text-navy">Remove</button><Share path={`/listings/mls/${h.id}`} title={h.address} className="border border-silver-dark" /></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-4 rounded-lg border border-silver-dark p-8 text-center text-navy/70">No saved homes yet. Tap the heart on any listing. <Link href="/listings" className="font-semibold text-navy underline">Browse listings</Link></p>
      )}

      <h2 className="mt-14 text-2xl text-navy">Saved searches ({searches.items.length})</h2>
      {searches.items.length ? (
        <ul className="mt-6 space-y-3">
          {searches.items.map((s) => (
            <li key={s.id} className="flex items-center justify-between rounded-lg border border-silver-dark bg-white px-5 py-4">
              <Link href={`/listings?${s.query}`} className="font-medium text-navy hover:text-navy hover:underline">{s.label || "All listings"}</Link>
              <button onClick={() => searches.remove(s.id)} className="text-sm text-navy/60 underline hover:text-navy">Delete</button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 rounded-lg border border-silver-dark p-8 text-center text-navy/70">No saved searches yet. Use &ldquo;Save search&rdquo; on the listings page.</p>
      )}
    </div>
  );
}
