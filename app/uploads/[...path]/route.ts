import fs from "node:fs";
import path from "node:path";
import { UPLOAD_DIR } from "@/lib/db";

const types: Record<string, string> = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" };

export async function GET(_req: Request, ctx: RouteContext<"/uploads/[...path]">) {
  const parts = (await ctx.params).path;
  const file = path.resolve(UPLOAD_DIR, ...parts);
  const ext = path.extname(file).slice(1).toLowerCase();
  if (!file.startsWith(path.resolve(UPLOAD_DIR) + path.sep) || !types[ext] || !fs.existsSync(file)) return new Response("Not found", { status: 404 });
  return new Response(fs.readFileSync(file), { headers: { "content-type": types[ext], "cache-control": "public, max-age=31536000, immutable", "x-content-type-options": "nosniff" } });
}
