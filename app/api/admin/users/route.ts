import { guard } from "@/lib/adminGuard";
import { readJson, type User } from "@/lib/db";

export async function GET(req: Request) {
  const g = await guard(req); if (g) return g;
  const users = (await readJson<User[]>("users", [])).map(({ id, name, email, createdAt, favs, searches }) => ({ id, name, email, createdAt, favs: favs.length, searches: searches.length }));
  return Response.json({ ok: true, users }, { headers: { "cache-control": "no-store" } });
}
