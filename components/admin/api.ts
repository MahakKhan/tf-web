export type ApiResult<T = Record<string, unknown>> = { ok: boolean; error?: string } & T;

export async function api<T = Record<string, unknown>>(path: string, method = "GET", body?: unknown): Promise<ApiResult<T> & { status: number }> {
  try {
    const r = await fetch(path, { method, headers: body !== undefined ? { "content-type": "application/json" } : undefined, body: body !== undefined ? JSON.stringify(body) : undefined, cache: "no-store" });
    const j = await r.json().catch(() => ({}));
    return { ...(j as object), ok: r.ok && j?.ok !== false, status: r.status } as ApiResult<T> & { status: number };
  } catch { return { ok: false, error: "Network error", status: 0 } as ApiResult<T> & { status: number }; }
}
export const ui = {
  input: "w-full rounded border border-silver-dark bg-white px-3 py-2.5 text-sm text-navy outline-none focus:border-gold",
  btn: "rounded bg-gold px-5 py-2.5 text-sm font-semibold text-navy hover:bg-gold-light disabled:opacity-50",
  btn2: "rounded border border-navy/30 px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white",
  danger: "rounded border border-rose-300 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-600 hover:text-white",
  label: "mb-1 block text-xs font-semibold uppercase tracking-wider text-navy/60",
  card: "rounded-lg border border-silver-dark bg-white p-5 shadow-sm",
};
