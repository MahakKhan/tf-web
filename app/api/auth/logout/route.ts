import { clearSessionCookie, sameOrigin } from "@/lib/auth";
export async function POST(req: Request) {
  if (!sameOrigin(req)) return Response.json({ ok: false }, { status: 403 });
  await clearSessionCookie();
  return Response.json({ ok: true });
}
