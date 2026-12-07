import "server-only";
import fs from "node:fs";
import path from "node:path";

/** Where managed data (leads, accounts, listings you add, uploads) is stored. Set DATA_DIR to a folder that survives redeploys. */
export const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "data");
export const DB_DIR = path.join(DATA_DIR, "db");
export const UPLOAD_DIR = path.join(DATA_DIR, "uploads");

const cache = new Map<string, { m: number; v: unknown }>();

export function readJson<T>(name: string, fallback: T): T {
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

export function writeJson(name: string, data: unknown) {
  fs.mkdirSync(DB_DIR, { recursive: true });
  const f = path.join(DB_DIR, name + ".json");
  const tmp = f + "." + process.pid + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, f);
  cache.delete(f);
}

/** Read-modify-write helper (single process; fine for a one-agent site). */
export function update<T>(name: string, fallback: T, fn: (cur: T) => T): T {
  const next = fn(structuredClone(readJson(name, fallback)));
  writeJson(name, next);
  return next;
}

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

// ---- Types ----
export type Lead = { id: string; createdAt: string; kind: "lead" | "valuation" | "tour" | "enquiry"; interest: string; name: string; email: string; phone: string; message: string; fields: Record<string, unknown>; status: "new" | "contacted" | "closed"; emailed: boolean };
export type Subscriber = { id: string; email: string; createdAt: string };
export type User = { id: string; email: string; name: string; hash: string; createdAt: string; favs: number[]; searches: { id: string; label: string; query: string }[] };
