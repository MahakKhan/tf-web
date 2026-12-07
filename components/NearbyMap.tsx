"use client";
import { useState } from "react";

const cats = ["Schools", "Restaurants", "Parks", "Grocery", "Shopping", "Transit"];

export default function NearbyMap({ place }: { place: string }) {
  const [c, setC] = useState(cats[0]);
  const walk = "https://www.walkscore.com/score/" + place.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {cats.map((x) => <button key={x} onClick={() => setC(x)} className={`rounded-full border px-4 py-1.5 text-sm ${c === x ? "border-navy bg-navy text-white" : "border-silver-dark text-navy hover:border-gold"}`}>{x}</button>)}
      </div>
      <div className="relative mt-4 h-80 overflow-hidden rounded bg-silver">
        <iframe key={c} title={`${c} near ${place}`} loading="lazy" className="absolute inset-0 h-full w-full border-0" src={`https://maps.google.com/maps?q=${encodeURIComponent(`${c} near ${place}`)}&output=embed`} />
      </div>
      <p className="mt-3 text-sm text-navy/70">
        School ratings: <a className="font-semibold text-gold-dark hover:underline" href="https://www.greatschools.org/" target="_blank" rel="noreferrer">GreatSchools</a> · Walkability: <a className="font-semibold text-gold-dark hover:underline" href={walk} target="_blank" rel="noreferrer">Walk Score</a>. School assignment depends on the address, so confirm with the district.
      </p>
    </div>
  );
}
