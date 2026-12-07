import fs from "node:fs";
import path from "node:path";
import { put } from "@vercel/blob";
import { guard } from "@/lib/adminGuard";
import { UPLOAD_DIR, canPersist, uid } from "@/lib/db";

const MAX = process.env.VERCEL ? 4 * 1024 * 1024 : 12 * 1024 * 1024; // Vercel limits a request body to ~4.5 MB
const blob = !!process.env.BLOB_READ_WRITE_TOKEN;
const MIME = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" } as const;
function kind(b: Buffer): "jpg" | "png" | "webp" | null {
  if (b[0] === 0xff && b[1] === 0xd8) return "jpg";
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP") return "webp";
  return null;
}

export async function POST(req: Request) {
  const g = await guard(req, true); if (g) return g;
  const form = await req.formData().catch(() => null);
  const files = (form?.getAll("files") ?? []).filter((f): f is File => typeof f !== "string").slice(0, 20);
  if (!files.length) return Response.json({ ok: false, error: "No files" }, { status: 400 });
  const d = new Date(), sub = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}`;
  if (!blob && !canPersist) return Response.json({ ok: false, error: "Photo storage is not connected. Add a Vercel Blob store to this project (see README)." }, { status: 503 });
  if (!blob) fs.mkdirSync(path.join(UPLOAD_DIR, sub), { recursive: true });
  const urls: string[] = [], errors: string[] = [];
  for (const f of files) {
    if (f.size > MAX) { errors.push(`${f.name}: larger than ${Math.round(MAX / 1048576)} MB`); continue; }
    const buf = Buffer.from(await f.arrayBuffer()), ext = kind(buf);
    if (!ext) { errors.push(`${f.name}: only JPG, PNG or WebP images`); continue; }
    const name = `${uid()}.${ext}`;
    if (blob) {
      try { urls.push((await put(`uploads/${sub}/${name}`, buf, { access: "public", contentType: MIME[ext], addRandomSuffix: false })).url); }
      catch { errors.push(`${f.name}: upload failed`); }
    } else {
      fs.writeFileSync(path.join(UPLOAD_DIR, sub, name), buf);
      urls.push(`/uploads/${sub}/${name}`);
    }
  }
  return Response.json({ ok: urls.length > 0, urls, errors });
}
