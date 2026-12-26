import type { MlsHome } from "./saved";

/** Clean the saved MLS homes a browser sends before storing them on the account. */
export function cleanMls(v: unknown): MlsHome[] {
  if (!Array.isArray(v)) return [];
  const s = (x: unknown, n: number) => String(x ?? "").slice(0, n);
  const num = (x: unknown) => (typeof x === "number" && Number.isFinite(x) ? x : null);
  return v.slice(0, 100).map((h) => ({ id: s(h?.id, 64), address: s(h?.address, 160), price: num(h?.price), photo: /^https:\/\//.test(s(h?.photo, 300)) ? s(h.photo, 300) : null, beds: num(h?.beds), baths: num(h?.baths), sqft: num(h?.sqft), mls: s(h?.mls, 30), office: s(h?.office, 120), rent: h?.rent === true })).filter((h) => /^[A-Za-z0-9_-]{6,64}$/.test(h.id));
}
