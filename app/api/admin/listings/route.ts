import { refreshSite } from "@/lib/refresh";
import { guard } from "@/lib/adminGuard";
import { getListingsFresh, nextId, saveListing } from "@/lib/listings";
import { buildListing } from "@/lib/listingsAdmin";

export async function GET(req: Request) {
  const g = await guard(req); if (g) return g;
  return Response.json({ ok: true, listings: await getListingsFresh() }, { headers: { "cache-control": "no-store" } });
}
export async function POST(req: Request) {
  const g = await guard(req, true); if (g) return g;
  const b = await req.json().catch(() => null);
  if (!b) return Response.json({ ok: false, error: "Bad request" }, { status: 400 });
  const l = await buildListing(b, await nextId());
  if (typeof l === "string") return Response.json({ ok: false, error: l }, { status: 400 });
  await saveListing(l);
  refreshSite();
  return Response.json({ ok: true, listing: l });
}
