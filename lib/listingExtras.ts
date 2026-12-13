import type { Listing } from "./listingTypes";

// Optional per-listing extras. Add a YouTube video id or an MLS link here when Tony has them.
export const videos: Record<string, string> = { "3961-nighthawk-dr-weston": "azp9Uva637A" }; // slug -> YouTube video id
export const mlsUrls: Record<string, string> = {}; // slug -> public MLS / IDX page

const keep = ["Community", "Views", "Waterfront", "Floor", "Year built", "Flooring", "Parking", "Roof", "Stories", "Pool", "Lot size"];

/** Short highlight list built from the listing's own data. */
export function highlights(l: Listing): string[] {
  const out: string[] = [];
  const spec = [l.beds && `${l.beds} bedrooms`, l.baths && `${l.baths} bathrooms`, l.size && `${Number(l.size).toLocaleString("en-US")} sq ft`].filter(Boolean).join(" · ");
  if (spec) out.push(spec);
  if (/oceanfront/i.test(l.headline || "")) out.push("Oceanfront location on Collins Avenue");
  for (const k of keep) {
    const v = l.details?.find(([x]) => x === k)?.[1];
    if (v) out.push(`${k}: ${v}`);
  }
  if (!out.some((x) => x.startsWith("Community"))) out.push(`Located in ${l.city}`);
  return out.slice(0, 8);
}
