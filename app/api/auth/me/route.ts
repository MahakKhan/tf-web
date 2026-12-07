import { getSession } from "@/lib/auth";
export async function GET() {
  const s = await getSession();
  return Response.json(s ? { role: s.role, email: s.email, name: s.name } : null, { headers: { "cache-control": "no-store" } });
}
