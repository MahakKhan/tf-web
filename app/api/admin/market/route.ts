import { refreshSite } from "@/lib/refresh";
import { guard } from "@/lib/adminGuard";
import { writeJson } from "@/lib/db";
import { getMarketFresh, type MarketData } from "@/lib/marketData";

const n = (v: unknown, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d);
export async function GET(req: Request) {
  const g = await guard(req); if (g) return g;
  return Response.json({ ok: true, market: await getMarketFresh() }, { headers: { "cache-control": "no-store" } });
}
export async function PUT(req: Request) {
  const g = await guard(req, true); if (g) return g;
  const b = await req.json().catch(() => null) as MarketData | null;
  if (!b || !Array.isArray(b.counties) || !b.condo) return Response.json({ ok: false, error: "Bad request" }, { status: 400 });
  const clean = (m: MarketData["condo"], single: boolean) => ({ area: String(m.area).slice(0, 40), kind: String(m.kind).slice(0, 40), median: n(m.median), yoy: n(m.yoy), ...(single ? { sales: n(m.sales), active: n(m.active), days: n(m.days) } : {}), supply: n(m.supply), note: String(m.note ?? "").slice(0, 300) });
  const data: MarketData = { month: String(b.month).slice(0, 40), source: String(b.source).slice(0, 100), counties: b.counties.slice(0, 6).map((m) => clean(m, true)), condo: clean(b.condo, false) };
  await writeJson("market", data);
  refreshSite();
  return Response.json({ ok: true });
}
