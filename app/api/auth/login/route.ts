import { checkPassword, ip, limited, safeEqual, sameOrigin, setSessionCookie } from "@/lib/auth";
import { readJson, type User } from "@/lib/db";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return Response.json({ ok: false }, { status: 403 });
  if (limited("login:" + ip(req))) return Response.json({ ok: false, error: "Too many attempts. Try again in a few minutes." }, { status: 429 });
  const b = await req.json().catch(() => null);
  const email = String(b?.email ?? "").trim().toLowerCase(), password = String(b?.password ?? "");
  if (!email || !password) return Response.json({ ok: false, error: "Enter your email and password." }, { status: 400 });

  const aEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase(), aPass = process.env.ADMIN_PASSWORD || "";
  if (aEmail && aPass && email === aEmail) {
    if (!safeEqual(password, aPass)) return Response.json({ ok: false, error: "Wrong email or password." }, { status: 401 });
    await setSessionCookie({ uid: "admin", role: "admin", email: aEmail, name: "Tony" });
    return Response.json({ ok: true, role: "admin" });
  }
  const u = (await readJson<User[]>("users", [])).find((x) => x.email === email);
  if (!u || !checkPassword(password, u.hash)) return Response.json({ ok: false, error: "Wrong email or password." }, { status: 401 });
  await setSessionCookie({ uid: u.id, role: "user", email: u.email, name: u.name });
  return Response.json({ ok: true, role: "user" });
}
