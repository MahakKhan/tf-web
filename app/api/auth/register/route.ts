import { cleanMls } from "@/lib/mlsFavs";
import { hashPassword, ip, limited, sameOrigin, setSessionCookie } from "@/lib/auth";
import { update, uid, type User } from "@/lib/db";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return Response.json({ ok: false }, { status: 403 });
  if (limited("reg:" + ip(req), 6)) return Response.json({ ok: false, error: "Too many attempts. Try again later." }, { status: 429 });
  const b = await req.json().catch(() => null);
  const name = String(b?.name ?? "").trim().slice(0, 80), email = String(b?.email ?? "").trim().toLowerCase().slice(0, 160), password = String(b?.password ?? "");
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) return Response.json({ ok: false, error: "Enter your name and a valid email." }, { status: 400 });
  if (password.length < 8 || password.length > 200) return Response.json({ ok: false, error: "Password must be at least 8 characters." }, { status: 400 });
  if (email === (process.env.ADMIN_EMAIL || "").trim().toLowerCase()) return Response.json({ ok: false, error: "That email can't be used." }, { status: 400 });
  const favs: number[] = Array.isArray(b?.favs) ? b.favs.filter((x: unknown) => Number.isInteger(x)).slice(0, 200) : [];
  const searches = Array.isArray(b?.searches) ? b.searches.slice(0, 50).map((x: { id?: unknown; label?: unknown; query?: unknown }) => ({ id: String(x?.id ?? uid()).slice(0, 40), label: String(x?.label ?? "").slice(0, 120), query: String(x?.query ?? "").slice(0, 500) })) : [];
  let created: User | null = null;
  await update<User[]>("users", [], (cur) => {
    if (cur.some((u) => u.email === email)) return cur;
    created = { id: uid(), email, name, hash: hashPassword(password), createdAt: new Date().toISOString(), favs, searches, mls: cleanMls(b?.mls) };
    cur.push(created);
    return cur;
  });
  if (!created) return Response.json({ ok: false, error: "An account with this email already exists. Please log in." }, { status: 409 });
  const u = created as User;
  await setSessionCookie({ uid: u.id, role: "user", email: u.email, name: u.name });
  return Response.json({ ok: true });
}
