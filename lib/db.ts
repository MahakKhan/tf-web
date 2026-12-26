import "server-only";
import fs from "node:fs";
import path from "node:path";

/*
 * Storage for managed data (leads, accounts, listings/posts/market edits).
 *  - On Vercel (or anywhere) set UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN (or the KV_REST_API_* pair that the
 *    Vercel Marketplace "Upstash Redis" integration adds) and data lives in Redis.
 *  - Otherwise it is stored as JSON files in DATA_DIR/db (local development, or a server with a persistent disk).
 */
export const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "data");
export const DB_DIR = path.join(DATA_DIR, "db");
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");

const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
export const usingRedis = Boolean(REDIS_URL && REDIS_TOKEN);
/** True when the host can keep data between requests (Redis, or a normal writable disk). */
export const canPersist = usingRedis || !process.env.VERCEL;

async function redis(cmd: (string | number)[]): Promise<unknown> {
  const r = await fetch(REDIS_URL, { method: "POST", headers: { authorization: `Bearer ${REDIS_TOKEN}`, "content-type": "application/json" }, body: JSON.stringify(cmd), cache: "no-store" });
  const j = (await r.json().catch(() => ({}))) as { result?: unknown; error?: string };
  if (!r.ok || j.error) throw new Error("Redis: " + (j.error || r.status));
  return j.result;
}

const cache = new Map<string, { m: number; v: unknown }>();

export async function readJson<T>(name: string, fallback: T): Promise<T> {
  if (usingRedis) {
    try {
      const raw = (await redis(["GET", "tf:" + name])) as string | null;
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch (e) { console.error(e); return fallback; }
  }
  const f = path.join(DB_DIR, name + ".json");
  try {
    const m = fs.statSync(f).mtimeMs;
    const c = cache.get(f);
    if (c && c.m === m) return c.v as T;
    const v = JSON.parse(fs.readFileSync(f, "utf8")) as T;
    cache.set(f, { m, v });
    return v;
  } catch { return fallback; }
}

export async function writeJson(name: string, data: unknown): Promise<void> {
  if (usingRedis) { await redis(["SET", "tf:" + name, JSON.stringify(data)]); return; }
  if (!canPersist) throw new Error("Storage is not connected. Add an Upstash Redis database to this project (see README).");
  fs.mkdirSync(DB_DIR, { recursive: true });
  const f = path.join(DB_DIR, name + ".json");
  const tmp = f + "." + process.pid + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, f);
  cache.delete(f);
}

/** Read-modify-write helper (one admin, low traffic: no locking). */
export async function update<T>(name: string, fallback: T, fn: (cur: T) => T): Promise<T> {
  const next = fn(structuredClone(await readJson(name, fallback)));
  await writeJson(name, next);
  return next;
}

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

// ---- Types ----
export type Lead = { id: string; createdAt: string; kind: "lead" | "valuation" | "tour" | "enquiry"; interest: string; name: string; email: string; phone: string; message: string; fields: Record<string, unknown>; status: "new" | "contacted" | "closed"; emailed: boolean };
export type Subscriber = { id: string; email: string; createdAt: string };
export type User = { id: string; email: string; name: string; hash: string; createdAt: string; favs: number[]; searches: { id: string; label: string; query: string }[]; mls?: import("./saved").MlsHome[] };
