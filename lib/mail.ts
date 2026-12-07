// Sends an email through Resend's HTTP API (no extra dependency).
// Required env: RESEND_API_KEY. Optional: LEAD_TO_EMAIL (default below), MAIL_FROM.
const TO = process.env.LEAD_TO_EMAIL || "tony@tonyfakiri.com";
const FROM = process.env.MAIL_FROM || "Tony Fakiri Website <onboarding@resend.dev>";

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendToTony(subject: string, fields: Record<string, unknown>, replyTo?: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("RESEND_API_KEY is not set - form submission could not be emailed:", subject, fields);
    return false;
  }
  const rows = Object.entries(fields).filter(([, v]) => v !== "" && v != null);
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify({ from: FROM, to: [TO], subject, html, text, ...(replyTo ? { reply_to: replyTo } : {}) }),
    });
    if (!r.ok) console.error("Resend error", r.status, await r.text());
    return r.ok;
  } catch (e) {
    console.error("Resend request failed", e);
    return false;
  }
}
