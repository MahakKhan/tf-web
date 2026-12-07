import { revalidatePath } from "next/cache";
import { guard } from "@/lib/adminGuard";
import { deletePost, getPosts, savePost } from "@/lib/posts";
import { slugify } from "@/lib/listingTypes";

const str = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);
const okImg = (u: string) => /^\/(uploads|site|listings|img)\//.test(u) || /^https:\/\/[^\s"'<>]+$/.test(u);

export async function GET(req: Request) {
  const g = await guard(req); if (g) return g;
  return Response.json({ ok: true, posts: getPosts(true) }, { headers: { "cache-control": "no-store" } });
}
export async function PUT(req: Request) {
  const g = await guard(req, true); if (g) return g;
  const b = await req.json().catch(() => null);
  const title = str(b?.title, 200);
  if (!title) return Response.json({ ok: false, error: "Title is required." }, { status: 400 });
  const kind = b.kind === "local" ? "local" : "guide";
  const slug = slugify(str(b.slug, 120) || title);
  const body = str(b.body, 30000).split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const image = str(b.image, 500);
  savePost({ slug, title, kind, city: str(b.city, 60) || undefined, date: str(b.date, 40) || undefined, excerpt: str(b.excerpt, 400) || body[0]?.slice(0, 200) || "", image: okImg(image) ? image : "/site/hero-bay-view.jpg", read: str(b.read, 20) || `${Math.max(1, Math.round(body.join(" ").split(/\s+/).length / 200))} min read`, body, published: b.published !== false });
  revalidatePath("/", "layout");
  return Response.json({ ok: true, slug });
}
export async function DELETE(req: Request) {
  const g = await guard(req, true); if (g) return g;
  deletePost(new URL(req.url).searchParams.get("slug") || "");
  revalidatePath("/", "layout");
  return Response.json({ ok: true });
}
