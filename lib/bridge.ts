import "server-only";

const BASE = "https://api.bridgedataoutput.com/api/v2/OData";

export type IdxItem = {
  id: string; mls: string; price: number | null; beds: number | null; baths: number | null; sqft: number | null;
  address: string; city: string; zip: string; type: string; status: string; lat: number | null; lng: number | null;
  photo: string | null; office: string;
};
export type IdxDetail = IdxItem & { photos: string[]; remarks: string; year: number | null; subdivision: string; subtype: string; lot: number | null; garage: number | null; pool: boolean | null; waterfront: boolean | null; hoa: number | null; taxes: number | null; agent: string };

/** Calls the Bridge RESO Web API with the server token (never exposed to the browser). */
export async function bridge(path: string, params: Record<string, string>) {
  const token = process.env.BRIDGE_SERVER_TOKEN, dataset = process.env.BRIDGE_DATASET;
  if (!token || !dataset) throw new Error("Bridge is not configured");
  const u = new URL(`${BASE}/${dataset}/${path}`);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
  const r = await fetch(u, { headers: { Authorization: `Bearer ${token}`, Accept: "application/json" }, cache: "no-store" });
  const text = await r.text();
  if (!r.ok) throw new Error(`Bridge ${r.status}: ${text.slice(0, 300)}`);
  return JSON.parse(text) as { value?: Record<string, unknown>[]; "@odata.count"?: number } & Record<string, unknown>;
}

const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : null);
const str = (v: unknown) => (typeof v === "string" ? v : "");
type Media = { MediaURL?: string; Order?: number; MediaCategory?: string };
const photosOf = (r: Record<string, unknown>) =>
  ((r.Media as Media[] | undefined) || []).filter((m) => m.MediaURL && (!m.MediaCategory || /photo/i.test(m.MediaCategory))).sort((a, b) => (a.Order ?? 0) - (b.Order ?? 0)).map((m) => m.MediaURL as string);

export function toItem(r: Record<string, unknown>): IdxItem {
  const ph = photosOf(r);
  return {
    id: str(r.ListingKey) || str(r.ListingId), mls: str(r.ListingId), price: num(r.ListPrice), beds: num(r.BedroomsTotal),
    baths: num(r.BathroomsTotalInteger) ?? num(r.BathroomsFull), sqft: num(r.LivingArea) ?? num(r.BuildingAreaTotal),
    address: str(r.UnparsedAddress), city: str(r.City), zip: str(r.PostalCode), type: str(r.PropertySubType) || str(r.PropertyType), status: str(r.StandardStatus),
    lat: num(r.Latitude), lng: num(r.Longitude), photo: ph[0] || null, office: str(r.ListOfficeName),
  };
}
export function toDetail(r: Record<string, unknown>): IdxDetail {
  return {
    ...toItem(r), photos: photosOf(r), remarks: str(r.PublicRemarks), year: num(r.YearBuilt), subdivision: str(r.SubdivisionName), subtype: str(r.PropertySubType),
    lot: num(r.LotSizeSquareFeet), garage: num(r.GarageSpaces), pool: typeof r.PoolPrivateYN === "boolean" ? r.PoolPrivateYN : null,
    waterfront: typeof r.WaterfrontYN === "boolean" ? r.WaterfrontYN : null, hoa: num(r.AssociationFee), taxes: num(r.TaxAnnualAmount), agent: str(r.ListAgentFullName),
  };
}

export const esc = (s: string) => s.replace(/'/g, "''");

export type Filters = { minPrice?: number; maxPrice?: number; beds?: number; baths?: number; types?: string[]; minSqft?: number; minYear?: number; waterfront?: boolean; pool?: boolean; near?: [number, number]; poly?: [number, number][] };
const TYPES: Record<string, string> = {
  condo: "PropertySubType eq 'Condominium'", house: "PropertySubType eq 'Single Family Residence'", townhouse: "PropertySubType eq 'Townhouse'",
  multi: "PropertyType eq 'Residential Income'", land: "PropertyType eq 'Land'",
};

export function buildFilter(q: string, mode: string, x: Filters = {}) {
  const f = ["StandardStatus eq 'Active'"];
  f.push(mode === "rent" ? "contains(PropertyType,'Lease')" : "not contains(PropertyType,'Lease')");
  const t = q.trim().toLowerCase().replace(/,\s*(fl|florida|usa?)\b.*$/i, "").replace(/\s+/g, " ");
  if (t) {
    if (/^\d{5}$/.test(t)) f.push(`PostalCode eq '${esc(t)}'`);
    else f.push(`(contains(tolower(City),'${esc(t)}') or contains(tolower(UnparsedAddress),'${esc(t)}') or contains(tolower(SubdivisionName),'${esc(t)}'))`);
  }
  if (x.minPrice) f.push(`ListPrice ge ${x.minPrice}`);
  if (x.maxPrice) f.push(`ListPrice le ${x.maxPrice}`);
  if (x.beds) f.push(`BedroomsTotal ge ${x.beds}`);
  if (x.baths) f.push(`BathroomsTotalInteger ge ${x.baths}`);
  if (x.minSqft) f.push(`LivingArea ge ${x.minSqft}`);
  if (x.minYear) f.push(`YearBuilt ge ${x.minYear}`);
  if (x.waterfront) f.push("WaterfrontYN eq true");
  if (x.pool) f.push("PoolPrivateYN eq true");
  if (x.near) { const [la, ln] = x.near; f.push(`Latitude ge ${la - 0.07} and Latitude le ${la + 0.07} and Longitude ge ${ln - 0.08} and Longitude le ${ln + 0.08}`); }
  if (x.poly && x.poly.length >= 3) {
    const la = x.poly.map((p) => p[0]), ln = x.poly.map((p) => p[1]);
    f.push(`Latitude ge ${Math.min(...la)} and Latitude le ${Math.max(...la)} and Longitude ge ${Math.min(...ln)} and Longitude le ${Math.max(...ln)}`);
  }
  const tt = (x.types || []).map((k) => TYPES[k]).filter(Boolean);
  if (tt.length) f.push(`(${tt.join(" or ")})`);
  return f.join(" and ");
}

export function inPoly(lat: number, lng: number, poly: [number, number][]) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [yi, xi] = poly[i], [yj, xj] = poly[j];
    if (yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

export const ITEM_FIELDS = "ListingKey,ListingId,ListPrice,BedroomsTotal,BathroomsTotalInteger,BathroomsFull,LivingArea,BuildingAreaTotal,UnparsedAddress,City,PostalCode,PropertyType,PropertySubType,StandardStatus,Latitude,Longitude,ListOfficeName,Media";
