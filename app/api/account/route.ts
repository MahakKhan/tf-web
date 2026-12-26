import { cleanMls } from "@/lib/mlsFavs";
import { getSession, sameOrigin } from "@/lib/auth";
import { readJson, update, type User } from "@/lib/db";

export async function GET() {
  const s = await getSession();
  if (!s || s.role !== "user") return Response.json({ ok: false }, { status: 401 });
  const u = (await readJson<User[]>("users", [])).find((x) => x.id === s.uid);
  if (!u) return Response.json({ ok: false }, { status: 401 });
  return Response.json({ ok: true, name: u.name, email: u.email, favs: u.favs, searches: u.searches, mls: u.mls || [] }, { headers: { "cache-control": "no-store" } });
}

export async function PUT(req: Request) {
  if (!sameOrigin(req)) return Response.json({ ok: false }, { status: 403 });
  const s = await getSession();
  if (!s || s.role !== "user") return Response.json({ ok: false }, { status: 401 });
  const b = await req.json().catch(() => null);
  const favs: number[] = Array.isArray(b?.favs) ? b.favs.filter((x: unknown) => Number.isInteger(x)).slice(0, 200) : [];
  const searches = Array.isArray(b?.searches) ? b.searches.slice(0, 50).map((x: { id?: unknown; label?: unknown; query?: unknown }) => ({ id: String(x?.id ?? "").slice(0, 40), label: String(x?.label ?? "").slice(0, 120), query: String(x?.query ?? "").slice(0, 500) })) : [];
  await update<User[]>("users", [], (cur) => cur.map((u) => (u.id === s.uid ? { ...u, favs, searches, mls: cleanMls(b?.mls) } : u)));
  return Response.json({ ok: true });
}
