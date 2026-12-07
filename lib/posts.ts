import "server-only";
import { readJson, update } from "./db";
import type { Article } from "./articles";
import { seedGuides, seedLocal } from "./postsSeed";

export type { Article };
type Stored = Article & { deleted?: boolean };
const stored = () => readJson<Stored[]>("posts", []);

/** Built-in posts overlaid with anything added or edited in the admin (matched by slug). */
export function getPosts(includeDrafts = false): Article[] {
  const seeded = new Set([...seedLocal, ...seedGuides].map((p) => p.slug));
  const map = new Map<string, Article>([...seedLocal, ...seedGuides].map((p) => [p.slug, p]));
  for (const s of stored()) {
    if (s.deleted) map.delete(s.slug);
    else map.set(s.slug, s);
  }
  const all = [...map.values()].filter((p) => includeDrafts || p.published !== false);
  // new posts first, then the built-in order
  const rank = (p: Article) => (seeded.has(p.slug) ? 1 : 0);
  return all.sort((a, b) => rank(a) - rank(b));
}
export const getLocalNews = () => getPosts().filter((p) => p.kind === "local");
export const getGuides = () => getPosts().filter((p) => p.kind !== "local");
export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);

export function savePost(p: Article) {
  update<Stored[]>("posts", [], (cur) => { const i = cur.findIndex((x) => x.slug === p.slug); if (i >= 0) cur[i] = p; else cur.push(p); return cur; });
}
export function deletePost(slug: string) {
  update<Stored[]>("posts", [], (cur) => { const i = cur.findIndex((x) => x.slug === slug); const t = { slug, deleted: true } as Stored; if (i >= 0) cur[i] = t; else cur.push(t); return cur; });
}
