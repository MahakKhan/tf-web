import "server-only";
import crypto from "node:crypto";
import { cookies } from "next/headers";

export type Session = { uid: string; role: "admin" | "user"; email: string; name: string; exp: number };
const COOKIE = "tf_session";

function secret() {
  const s = process.env.AUTH_SECRET;
  if (s) return s;
  if (process.env.NODE_ENV === "production") throw new Error("AUTH_SECRET is not set");
  return "dev-only-secret-change-me";
}
const b64 = (b: Buffer | string) => Buffer.from(b).toString("base64url");
const mac = (p: string) => crypto.createHmac("sha256", secret()).update(p).digest("base64url");

export function signSession(s: Omit<Session, "exp">, days: number) {
  const p = b64(JSON.stringify({ ...s, exp: Date.now() + days * 864e5 }));
  return `${p}.${mac(p)}`;
}
export function verifySession(t: string | undefined): Session | null {
  if (!t) return null;
  const [p, m] = t.split(".");
  if (!p || !m) return null;
  const good = mac(p);
  if (m.length !== good.length || !crypto.timingSafeEqual(Buffer.from(m), Buffer.from(good))) return null;
  try {
    const s = JSON.parse(Buffer.from(p, "base64url").toString()) as Session;
    return s.exp > Date.now() ? s : null;
  } catch { return null; }
}
export async function getSession(): Promise<Session | null> {
  return verifySession((await cookies()).get(COOKIE)?.value);
}
export async function setSessionCookie(s: Omit<Session, "exp">) {
  const days = s.role === "admin" ? 7 : 30;
  (await cookies()).set(COOKIE, signSession(s, days), { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: days * 86400 });
}
export async function clearSessionCookie() { (await cookies()).delete(COOKIE); }
export async function requireAdmin(): Promise<Session | null> {
  const s = await getSession();
  return s?.role === "admin" ? s : null;
}

// ---- passwords ----
export function hashPassword(pw: string) {
  const salt = crypto.randomBytes(16);
  return `${salt.toString("hex")}:${crypto.scryptSync(pw, salt, 64).toString("hex")}`;
}
export function checkPassword(pw: string, stored: string) {
  const [s, h] = stored.split(":");
  if (!s || !h) return false;
  const a = crypto.scryptSync(pw, Buffer.from(s, "hex"), 64), b = Buffer.from(h, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
export function safeEqual(a: string, b: string) {
  const x = crypto.createHash("sha256").update(a).digest(), y = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(x, y);
}

// ---- guards ----
const hits = new Map<string, { n: number; t: number }>();
/** Very small in-memory rate limit (per key). Returns true when the request should be blocked. */
export function limited(key: string, max = 8, windowMs = 10 * 60_000) {
  const now = Date.now(), h = hits.get(key);
  if (!h || h.t < now) { hits.set(key, { n: 1, t: now + windowMs }); return false; }
  return ++h.n > max;
}
/** Reject cross-site form posts. */
export function sameOrigin(req: Request) {
  const o = req.headers.get("origin");
  if (!o) return true;
  try { return new URL(o).host === req.headers.get("host"); } catch { return false; }
}
export const ip = (req: Request) => (req.headers.get("x-forwarded-for") || "local").split(",")[0].trim();
