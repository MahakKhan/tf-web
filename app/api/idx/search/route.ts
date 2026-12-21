import { bridge, buildFilter, toItem } from "@/lib/bridge";

const SELECT = "ListingKey,ListingId,ListPrice,BedroomsTotal,BathroomsTotalInteger,BathroomsFull,LivingArea,BuildingAreaTotal,UnparsedAddress,City,PostalCode,PropertyType,PropertySubType,StandardStatus,Latitude,Longitude,ListOfficeName,Media";

export async function GET(req: Request) {
  const u = new URL(req.url);
  const q = (u.searchParams.get("q") || "").slice(0, 120), mode = u.searchParams.get("mode") === "rent" ? "rent" : "buy";
  const page = Math.max(0, Math.min(200, Number(u.searchParams.get("page") || 0)));
  const sort = u.searchParams.get("sort");
  const top = 24;
  try {
    const params: Record<string, string> = {
      $filter: buildFilter(q, mode), $top: String(top), $skip: String(page * top), $count: "true",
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
