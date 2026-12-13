import { ip, limited, sameOrigin } from "@/lib/auth";
import { update, uid, type Lead } from "@/lib/db";
import { sendToTony } from "@/lib/mail";

const s = (v: unknown, n = 2000) => String(v ?? "").slice(0, n).trim();

export async function POST(req: Request) {
  if (!sameOrigin(req)) return Response.json({ ok: false }, { status: 403 });
  if (limited("lead:" + ip(req), 20)) return Response.json({ ok: false }, { status: 429 });
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return Response.json({ ok: false }, { status: 400 });
  const interest = s(b.interest || b.subject || b.property || b.title, 160);
  const isValuation = /valuation/i.test(interest);
  const name = s(b.name, 120), email = s(b.email, 160), phone = s(b.phone, 60);
  if (isValuation && (!name || !email || !phone)) return Response.json({ ok: false }, { status: 400 });
  if (!isValuation && (!name || !email)) return Response.json({ ok: false }, { status: 400 });
  if (email && !/^\S+@\S+\.\S+$/.test(email)) return Response.json({ ok: false }, { status: 400 });

  const fields: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(b).slice(0, 30)) fields[k.slice(0, 60)] = typeof v === "string" ? v.slice(0, 2000) : v;
  const kind: Lead["kind"] = isValuation ? "valuation" : /tour|visit/i.test(JSON.stringify(Object.keys(b)) + interest) ? "tour" : /enquir|property/i.test(interest) ? "enquiry" : "lead";
  const label = interest || "General enquiry";

  const lead: Lead = { id: uid(), createdAt: new Date().toISOString(), kind, interest: label, name, email, phone, message: s(b.message || b.notes || b.comments, 4000), fields, status: "new", emailed: false };
  await update<Lead[]>("leads", [], (cur) => { cur.unshift(lead); return cur; });

  // Email is a bonus: the lead is already saved and visible in the admin inbox.
  const sent = await sendToTony(`New lead: ${name || "Website visitor"} – ${label}`, fields, email || undefined, name ? `${name} (website)` : undefined);
  if (sent) await update<Lead[]>("leads", [], (cur) => cur.map((l) => (l.id === lead.id ? { ...l, emailed: true } : l)));
  return Response.json({ ok: true, emailed: sent });
}
