"use client";
import { useCallback, useEffect, useState } from "react";
import type { Article } from "@/lib/articles";
import { api, ui } from "./api";
import PhotoUploader from "./PhotoUploader";

type Form = { slug: string; title: string; kind: "local" | "guide"; city: string; date: string; excerpt: string; image: string; body: string; published: boolean; isNew: boolean };
const blank = (): Form => ({ slug: "", title: "", kind: "local", city: "", date: new Date().toLocaleString("en-US", { month: "long", year: "numeric" }), excerpt: "", image: "", body: "", published: true, isNew: true });

export default function PostsAdmin() {
  const [posts, setPosts] = useState<Article[] | null>(null); const [f, setF] = useState<Form | null>(null); const [err, setErr] = useState(""); const [note, setNote] = useState("");
  const load = useCallback(() => { api<{ posts: Article[] }>("/api/admin/posts").then((r) => r.ok && setPosts(r.posts)); }, []);
  useEffect(load, [load]);
  if (!posts) return <p className="text-navy/60">Loading…</p>;
  if (f) {
    const set = <K extends keyof Form>(k: K, v: Form[K]) => setF({ ...f, [k]: v });
    return (
      <form className="space-y-4" onSubmit={async (e) => { e.preventDefault(); setErr(""); const r = await api("/api/admin/posts", "PUT", f); if (r.ok) { setF(null); setNote("Saved. It is live on the site now."); load(); } else setErr(r.error || "Could not save."); }}>
        <div className={ui.card + " grid gap-4 sm:grid-cols-2"}>
          <label className="sm:col-span-2"><span className={ui.label}>Title *</span><input required value={f.title} onChange={(e) => set("title", e.target.value)} className={ui.input} /></label>
          <label><span className={ui.label}>Type</span><select value={f.kind} onChange={(e) => set("kind", e.target.value as Form["kind"])} className={ui.input}><option value="local">Local news (shows in “What’s new locally”)</option><option value="guide">Market guide</option></select></label>
          <label><span className={ui.label}>City (local news)</span><input value={f.city} onChange={(e) => set("city", e.target.value)} className={ui.input} /></label>
          <label><span className={ui.label}>Date label</span><input value={f.date} onChange={(e) => set("date", e.target.value)} className={ui.input} /></label>
          <label className="flex items-center gap-2 pt-6 text-sm text-navy"><input type="checkbox" checked={f.published} onChange={(e) => set("published", e.target.checked)} /> Published (untick to hide it)</label>
          <label className="sm:col-span-2"><span className={ui.label}>Short summary</span><input value={f.excerpt} onChange={(e) => set("excerpt", e.target.value)} className={ui.input} /></label>
        </div>
        <div className={ui.card}><h3 className="mb-3 text-lg text-navy">Cover image</h3><PhotoUploader single value={f.image ? [f.image] : []} onChange={(v) => set("image", v[0] ?? "")} /></div>
        <div className={ui.card}><span className={ui.label}>Article text (blank line between paragraphs)</span><textarea rows={14} value={f.body} onChange={(e) => set("body", e.target.value)} className={ui.input} /></div>
        {err && <p className="rounded bg-rose-50 p-3 text-sm text-rose-800">{err}</p>}
        <div className="flex gap-3"><button className={ui.btn}>Save</button><button type="button" onClick={() => setF(null)} className={ui.btn2}>Cancel</button></div>
      </form>
    );
  }
  return (
    <div className="space-y-4">
      {note && <p className="rounded bg-emerald-50 p-3 text-sm text-emerald-800">{note}</p>}
      <button className={ui.btn} onClick={() => { setNote(""); setF(blank()); }}>+ New post</button>
      {posts.map((p) => (
        <div key={p.slug} className={ui.card + " flex flex-wrap items-center gap-3 !p-3"}>
          <div className="min-w-0 flex-1"><p className="truncate font-semibold text-navy">{p.title}</p><p className="text-sm text-navy/60">{p.kind === "local" ? `Local news · ${p.city ?? ""} · ${p.date ?? ""}` : "Market guide"}{p.published === false && <span className="ml-2 rounded bg-silver px-1.5 text-xs">Hidden</span>}</p></div>
          <a href={`/news/${p.slug}`} target="_blank" className={ui.btn2}>View</a>
          <button className={ui.btn2} onClick={() => { setNote(""); setF({ slug: p.slug, title: p.title, kind: p.kind === "local" ? "local" : "guide", city: p.city ?? "", date: p.date ?? "", excerpt: p.excerpt, image: p.image, body: p.body.join("\n\n"), published: p.published !== false, isNew: false }); }}>Edit</button>
          <button className={ui.danger} onClick={async () => { if (confirm(`Delete “${p.title}”?`)) { await api(`/api/admin/posts?slug=${encodeURIComponent(p.slug)}`, "DELETE"); load(); } }}>Delete</button>
        </div>
      ))}
    </div>
  );
}
