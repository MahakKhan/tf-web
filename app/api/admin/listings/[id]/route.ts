import { refreshSite } from "@/lib/refresh";
import { guard } from "@/lib/adminGuard";
import { deleteListing, getListingById, saveListing } from "@/lib/listings";
import { buildListing } from "@/lib/listingsAdmin";

export async function PUT(req: Request, ctx: RouteContext<"/api/admin/listings/[id]">) {
  const g = await guard(req, true); if (g) return g;
  const id = Number((await ctx.params).id);
  const old = await getListingById(id);
  if (!old) return Response.json({ ok: false, error: "Not found" }, { status: 404 });
  const b = await req.json().catch(() => null);
  if (!b) return Response.json({ ok: false, error: "Bad request" }, { status: 400 });
  const l = await buildListing(b, id, old);
  if (typeof l === "string") return Response.json({ ok: false, error: l }, { status: 400 });
  await saveListing(l);
  refreshSite();
  return Response.json({ ok: true, listing: l });
}
export async function DELETE(req: Request, ctx: RouteContext<"/api/admin/listings/[id]">) {
  const g = await guard(req, true); if (g) return g;
  await deleteListing(Number((await ctx.params).id));
  refreshSite();
  return Response.json({ ok: true });
}
