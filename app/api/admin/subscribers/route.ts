import { guard } from "@/lib/adminGuard";
import { readJson, update, type Subscriber } from "@/lib/db";

export async function GET(req: Request) {
  const g = await guard(req); if (g) return g;
  const subs = (await readJson<Subscriber[]>("subscribers", []));
  if (new URL(req.url).searchParams.get("format") === "csv")
    return new Response("Email,Subscribed\r\n" + subs.map((s) => `"${s.email}",${s.createdAt}`).join("\r\n"), { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": 'attachment; filename="subscribers.csv"' } });
  return Response.json({ ok: true, subscribers: subs }, { headers: { "cache-control": "no-store" } });
}
export async function DELETE(req: Request) {
  const g = await guard(req, true); if (g) return g;
  const id = new URL(req.url).searchParams.get("id");
  await update<Subscriber[]>("subscribers", [], (cur) => cur.filter((s) => s.id !== id));
  return Response.json({ ok: true });
}
