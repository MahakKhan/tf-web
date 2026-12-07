import { ip, limited, sameOrigin } from "@/lib/auth";
import { update, uid, type Subscriber } from "@/lib/db";
import { sendToTony } from "@/lib/mail";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return Response.json({ ok: false }, { status: 403 });
  if (limited("news:" + ip(req), 10)) return Response.json({ ok: false }, { status: 429 });
  const b = await req.json().catch(() => null);
  const email = String(b?.email ?? "").trim().toLowerCase().slice(0, 160);
  if (!/^\S+@\S+\.\S+$/.test(email)) return Response.json({ ok: false }, { status: 400 });
  let isNew = false;
  await update<Subscriber[]>("subscribers", [], (cur) => {
    if (!cur.some((x) => x.email === email)) { cur.unshift({ id: uid(), email, createdAt: new Date().toISOString() }); isNew = true; }
    return cur;
  });
  if (isNew) await sendToTony("New newsletter subscriber", { email }, email);
  return Response.json({ ok: true });
}
