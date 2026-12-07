import { revalidatePath } from "next/cache";
import { guard } from "@/lib/adminGuard";
import { getListings, nextId, saveListing } from "@/lib/listings";
import { buildListing } from "@/lib/listingsAdmin";

export async function GET(req: Request) {
  const g = await guard(req); if (g) return g;
  return Response.json({ ok: true, listings: getListings() }, { headers: { "cache-control": "no-store" } });
}
export async function POST(req: Request) {
  const g = await guard(req, true); if (g) return g;
  const b = await req.json().catch(() => null);
  if (!b) return Response.json({ ok: false, error: "Bad request" }, { status: 400 });
  const l = buildListing(b, nextId());
  if (typeof l === "string") return Response.json({ ok: false, error: l }, { status: 400 });
  saveListing(l);
  revalidatePath("/", "layout");
  return Response.json({ ok: true, listing: l });
}
