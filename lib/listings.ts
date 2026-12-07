import "server-only";
import seedData from "@/data/listings.json";
import { readJson, update } from "./db";
import { devTags } from "./developments";
import type { Listing } from "./listingTypes";

export * from "./listingTypes";

// 18917 = Barcelona demo project, 18154 = Houzez demo apartment (lorem ipsum): not Tony's inventory.
const demo = new Set([18917, 18154]);
const homeIds = new Set([19101, 19100, 19099]);

const seed: Listing[] = (seedData as Listing[]).filter((l) => !demo.has(l.id)).map((l) => ({
  ...l,
  kind: homeIds.has(l.id) ? "home" : "development",
  featured: homeIds.has(l.id),
  tags: homeIds.has(l.id) ? [] : devTags[l.id] ?? ["Other"],
}));

type Stored = Listing & { deleted?: boolean };
const stored = () => readJson<Stored[]>("listings", []);

/** Seed listings overlaid with anything added or edited in the admin. */
export function getListings(): Listing[] {
  const order = new Map<number, number>(seed.map((l, i) => [l.id, i]));
  const map = new Map<number, Listing>(seed.map((l) => [l.id, l]));
  for (const s of stored()) {
    if (s.deleted) map.delete(s.id);
    else map.set(s.id, s);
  }
  const rank = (l: Listing) => (l.kind === "home" ? 0 : 1);
  // homes first; listings added in the admin (not in the seed) before the original ones, newest first
  return [...map.values()].sort((a, b) => rank(a) - rank(b) || (order.has(a.id) ? 1 : 0) - (order.has(b.id) ? 1 : 0) || (order.has(a.id) && order.has(b.id) ? order.get(a.id)! - order.get(b.id)! : b.id - a.id));
}
export const getListing = (slug: string) => getListings().find((l) => l.slug === slug);
export const getListingById = (id: number) => getListings().find((l) => l.id === id);

export function saveListing(l: Listing): Listing {
  update<Stored[]>("listings", [], (cur) => {
    const i = cur.findIndex((x) => x.id === l.id);
    if (i >= 0) cur[i] = l; else cur.push(l);
    return cur;
  });
  return l;
}
export function deleteListing(id: number) {
  update<Stored[]>("listings", [], (cur) => {
    const i = cur.findIndex((x) => x.id === id);
    const tomb = { id, deleted: true } as Stored;
    if (i >= 0) cur[i] = tomb; else cur.push(tomb);
    return cur;
  });
}
export function nextId() {
  return Math.max(100000, ...seed.map((l) => l.id), ...stored().map((l) => l.id)) + 1;
}
export const slugTaken = (slug: string, exceptId?: number) => getListings().some((l) => l.slug === slug && l.id !== exceptId);
