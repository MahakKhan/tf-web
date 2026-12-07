import { guard } from "@/lib/adminGuard";
import { readJson, update, type Lead } from "@/lib/db";

const csv = (rows: string[][]) => rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""').replace(/^([=+\-@])/, "'$1")}"`).join(",")).join("\r\n");

export async function GET(req: Request) {
  const g = await guard(req); if (g) return g;
  const leads = (await readJson<Lead[]>("leads", []));
  if (new URL(req.url).searchParams.get("format") === "csv") {
    const body = csv([["Date", "Type", "Interest", "Name", "Email", "Phone", "Message", "Status"], ...leads.map((l) => [l.createdAt, l.kind, l.interest, l.name, l.email, l.phone, l.message, l.status])]);
    return new Response(body, { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": 'attachment; filename="leads.csv"' } });
  }
  return Response.json({ ok: true, leads }, { headers: { "cache-control": "no-store" } });
}
export async function PATCH(req: Request) {
  const g = await guard(req, true); if (g) return g;
  const b = await req.json().catch(() => null);
  if (!b?.id || !["new", "contacted", "closed"].includes(b.status)) return Response.json({ ok: false }, { status: 400 });
  await update<Lead[]>("leads", [], (cur) => cur.map((l) => (l.id === b.id ? { ...l, status: b.status } : l)));
  return Response.json({ ok: true });
}
export async function DELETE(req: Request) {
  const g = await guard(req, true); if (g) return g;
  const id = new URL(req.url).searchParams.get("id");
  await update<Lead[]>("leads", [], (cur) => cur.filter((l) => l.id !== id));
  return Response.json({ ok: true });
}
