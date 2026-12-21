import { bridge, buildFilter, toItem, type Filters } from "@/lib/bridge";

const SELECT = "ListingKey,ListingId,ListPrice,BedroomsTotal,BathroomsTotalInteger,BathroomsFull,LivingArea,BuildingAreaTotal,UnparsedAddress,City,PostalCode,PropertyType,PropertySubType,StandardStatus,Latitude,Longitude,ListOfficeName,Media";

export async function GET(req: Request) {
  const u = new URL(req.url);
  const q = (u.searchParams.get("q") || "").slice(0, 120), mode = u.searchParams.get("mode") === "rent" ? "rent" : "buy";
  const page = Math.max(0, Math.min(200, Number(u.searchParams.get("page") || 0)));
  const sort = u.searchParams.get("sort");
  const top = 24;
  const g = (k: string) => { const n = Number(u.searchParams.get(k)); return Number.isFinite(n) && n > 0 && n < 1e10 ? Math.floor(n) : undefined; };
  const x: Filters = { minPrice: g("minPrice"), maxPrice: g("maxPrice"), beds: g("beds"), baths: g("baths"), minSqft: g("minSqft"), minYear: g("minYear"),
    waterfront: u.searchParams.get("waterfront") === "1", pool: u.searchParams.get("pool") === "1", types: (u.searchParams.get("types") || "").split(",").filter(Boolean).slice(0, 6) };
  try {
    const params: Record<string, string> = {
      $filter: buildFilter(q, mode, x), $top: String(top), $skip: String(page * top), $count: "true",
      $orderby: sort === "low" ? "ListPrice asc" : sort === "high" ? "ListPrice desc" : "ModificationTimestamp desc",
    };
    if (u.searchParams.get("raw") !== "1") params.$select = SELECT;
    const j = await bridge("Property", params);
    const rows = j.value || [];
    if (u.searchParams.get("raw") === "1") return Response.json({ count: j["@odata.count"], first: rows[0] ?? null });
    return Response.json({ ok: true, total: j["@odata.count"] ?? rows.length, items: rows.map(toItem), page, pageSize: top });
  } catch (e) {
    return Response.json({ ok: false, error: e instanceof Error ? e.message : "error" }, { status: 502 });
  }
}
