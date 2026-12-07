import "server-only";
import { getListings, slugTaken } from "./listings";
import { slugify, type Listing } from "./listingTypes";

const str = (v: unknown, n = 300) => String(v ?? "").trim().slice(0, n);
const numStr = (v: unknown) => { const x = String(v ?? "").replace(/[^0-9.]/g, ""); return x ? x : null; };
const okUrl = (u: string) => /^\/(uploads|listings|site|img)\//.test(u) || /^https:\/\/[^\s"'<>]+$/.test(u);
const STATUS = ["For Sale", "For Rent", "Off Market", "Pre-construction", "Sold"];

export type ListingInput = Record<string, unknown>;

/** Validate + normalise form input into a Listing. Returns an error string on bad input. */
export function buildListing(b: ListingInput, id: number, existing?: Listing): Listing | string {
  const title = str(b.title, 160);
  if (!title) return "Title is required.";
  const kind = b.kind === "development" ? "development" : "home";
  let slug = slugify(str(b.slug, 120) || title);
  if (!slug) return "Could not make a web address from that title.";
  if (slugTaken(slug, id)) { if (existing) return "Another listing already uses that web address (slug)."; let n = 2; while (slugTaken(`${slug}-${n}`, id)) n++; slug = `${slug}-${n}`; }
  const status = STATUS.includes(str(b.status)) ? str(b.status) : "For Sale";
  const gallery = (Array.isArray(b.gallery) ? b.gallery : []).map((x) => str(x, 500)).filter(okUrl).slice(0, 60);
  const text = str(b.description, 12000);
  const paragraphs = text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const details: [string, string][] = (Array.isArray(b.details) ? b.details : []).map((r): [string, string] => [str(Array.isArray(r) ? r[0] : "", 60), str(Array.isArray(r) ? r[1] : "", 200)]).filter(([k, v]) => k && v).slice(0, 40);
  const yt = str(b.video, 200).match(/(?:v=|youtu\.be\/|embed\/)?([A-Za-z0-9_-]{11})(?:[?&].*)?$/);
  const mlsUrl = str(b.mlsUrl, 500);
  const lat = b.lat === "" || b.lat == null ? null : Number(b.lat), lng = b.lng === "" || b.lng == null ? null : Number(b.lng);
  const l: Listing = {
    id, slug, title, kind,
    price: numStr(b.price), beds: numStr(b.beds), baths: numStr(b.baths), size: numStr(b.size), land: numStr(b.land),
    address: str(b.address, 200), city: str(b.city, 80), type: str(b.type, 60) || (kind === "development" ? "Condo" : "Single Family Home"), status,
    description: text, paragraphs, headline: str(b.headline, 200) || undefined,
    image: gallery[0] ?? null, gallery,
    mls: str(b.mls, 40) || null, details,
    featured: kind === "home" && !!b.featured,
    tags: Array.isArray(b.tags) ? b.tags.map((t) => str(t, 30)).filter(Boolean).slice(0, 6) : [],
    video: yt ? yt[1] : null,
    mlsUrl: /^https:\/\//.test(mlsUrl) ? mlsUrl : null,
    lat: lat != null && Number.isFinite(lat) && Math.abs(lat) <= 90 ? lat : null,
    lng: lng != null && Number.isFinite(lng) && Math.abs(lng) <= 180 ? lng : null,
  };
  void getListings;
  return l;
}
