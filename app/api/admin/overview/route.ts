import { guard } from "@/lib/adminGuard";
import { readJson, usingRedis, canPersist, type Lead, type Subscriber, type User } from "@/lib/db";
import { getListingsFresh, isDevelopment } from "@/lib/listings";
import { getPostsFresh } from "@/lib/posts";

export async function GET(req: Request) {
  const g = await guard(req); if (g) return g;
  const ls = await getListingsFresh(), leads = (await readJson<Lead[]>("leads", []));
  return Response.json({
    ok: true,
    homes: ls.filter((l) => !isDevelopment(l)).length, developments: ls.filter(isDevelopment).length, featured: ls.filter((l) => l.featured).length,
    leads: leads.length, newLeads: leads.filter((l) => l.status === "new").length,
    subscribers: (await readJson<Subscriber[]>("subscribers", [])).length, users: (await readJson<User[]>("users", [])).length, posts: (await getPostsFresh(true)).length,
    recent: leads.slice(0, 5).map((l) => ({ id: l.id, createdAt: l.createdAt, name: l.name, interest: l.interest, status: l.status })),
    storageOk: canPersist, storage: usingRedis ? "redis" : "files", mailConfigured: !!process.env.RESEND_API_KEY,
  }, { headers: { "cache-control": "no-store" } });
}
