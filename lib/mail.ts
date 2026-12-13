// Emails each form submission to Tony. Two ways, first one configured wins:
//  1) SMTP (Zoho): SMTP_USER, SMTP_PASS, optional SMTP_HOST (default smtp.zoho.com), SMTP_PORT (465)
//  2) Resend:      RESEND_API_KEY, optional MAIL_FROM
// Optional for both: LEAD_TO_EMAIL (default below).
import nodemailer from "nodemailer";
const TO = process.env.LEAD_TO_EMAIL || "tony@tonyfakiri.com";
const FROM = process.env.MAIL_FROM || "Tony Fakiri Website <onboarding@resend.dev>";

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendToTony(subject: string, fields: Record<string, unknown>, replyTo?: string, fromName?: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const smtpUser = process.env.SMTP_USER, smtpPass = process.env.SMTP_PASS;
  if (!key && !(smtpUser && smtpPass)) {
    console.error("No mail service configured (set SMTP_USER and SMTP_PASS, or RESEND_API_KEY) - form submission could not be emailed:", subject, fields);
    return false;
  }
  const rows = Object.entries(fields).filter(([, v]) => v !== "" && v != null);
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  if (smtpUser && smtpPass) {
    try {
      const port = Number(process.env.SMTP_PORT || 465);
      const tx = nodemailer.createTransport({ host: process.env.SMTP_HOST || "smtp.zoho.com", port, secure: port === 465, auth: { user: smtpUser, pass: smtpPass } });
      await tx.sendMail({ from: `"${(fromName || "Tony Fakiri Website").replace(/["<>\r\n]/g, "")}" <${smtpUser}>`, to: TO, subject, html, text, ...(replyTo ? { replyTo } : {}) });
      return true;
    } catch (e) {
      console.error("SMTP send failed", e);
      return false;
    }
  }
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
