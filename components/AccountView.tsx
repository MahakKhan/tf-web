"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useFavs, useMlsFavs, useSavedSearches } from "@/lib/saved";
import { T } from "@/lib/i18n";

type Me = { role: "admin" | "user"; email: string; name: string } | null;
const input = "w-full rounded border border-silver-dark bg-white px-3 py-3 text-sm text-navy outline-none focus:border-navy";

export default function AccountView() {
  const [me, setMe] = useState<Me | undefined>(undefined);
  const [mode, setMode] = useState<"login" | "register">("login"); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const { ids } = useFavs(); const { items } = useSavedSearches(); const mlsCount = useMlsFavs().items.length;
  const load = useCallback(() => { fetch("/api/auth/me", { cache: "no-store" }).then((r) => r.json()).then(setMe).catch(() => setMe(null)); }, []);
  useEffect(load, [load]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const body = mode === "register" ? { ...f, favs: JSON.parse(localStorage.getItem("tf-fav") || "[]"), searches: JSON.parse(localStorage.getItem("tf-searches") || "[]"), mls: JSON.parse(localStorage.getItem("tf-mls") || "[]") } : f;
    const r = await fetch(`/api/auth/${mode}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }).then((x) => x.json()).catch(() => ({ ok: false, error: "Network error" }));
    setBusy(false);
    if (r.ok) { window.dispatchEvent(new Event("tf-login")); load(); } else setErr(r.error || "Something went wrong.");
  }
  async function logout() { await fetch("/api/auth/logout", { method: "POST" }); window.dispatchEvent(new Event("tf-logout")); load(); }

  if (me === undefined) return <div className="mx-auto max-w-md px-5 py-24 text-center text-navy/60">…</div>;
  if (me) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-navy"><T>My account</T></p>
        <h1 className="mt-2 text-4xl text-navy">{me.name}</h1><p className="text-navy/60">{me.email}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link href="/saved" className="rounded-lg border border-silver-dark p-6 hover:shadow-md"><p className="font-display text-4xl text-navy">{ids.length + mlsCount}</p><p className="text-sm text-navy"><T>Saved homes</T></p></Link>
          <Link href="/saved" className="rounded-lg border border-silver-dark p-6 hover:shadow-md"><p className="font-display text-4xl text-navy">{items.length}</p><p className="text-sm text-navy"><T>Saved searches</T></p></Link>
        </div>
        <p className="mt-6 text-sm text-navy/65"><T>Your saved homes and searches are kept with your account, so they follow you to any phone or computer.</T></p>
        <div className="mt-8 flex flex-wrap gap-3">
          {me.role === "admin" && <Link href="/admin" className="rounded bg-navy px-6 py-3 font-semibold text-white hover:bg-navy-soft">Open admin</Link>}
          <Link href="/listings" className="rounded border border-navy px-6 py-3 font-semibold text-navy hover:bg-navy hover:text-white"><T>Browse listings</T></Link>
          <button onClick={logout} className="rounded border border-navy/30 px-6 py-3 font-semibold text-navy hover:bg-silver"><T>Sign out</T></button>
        </div>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-md px-5 py-20">
      <h1 className="text-center text-4xl text-navy"><T>{mode === "login" ? "Welcome back" : "Create your account"}</T></h1>
      <p className="mb-8 mt-2 text-center text-navy/65"><T>Save homes and searches and get them on every device.</T></p>
      <div className="mb-5 grid grid-cols-2 overflow-hidden rounded border border-silver-dark text-sm font-semibold">
        {(["login", "register"] as const).map((m) => <button key={m} onClick={() => { setMode(m); setErr(""); }} className={`py-3 ${mode === m ? "bg-navy text-white" : "text-navy hover:bg-silver"}`}><T>{m === "login" ? "Log in" : "Register"}</T></button>)}
      </div>
      <form onSubmit={submit} className="space-y-3">
        {mode === "register" && <input name="name" required placeholder="Full name" autoComplete="name" className={input} />}
        <input name="email" type="email" required placeholder="Email" autoComplete="email" className={input} />
        <input name="password" type="password" required minLength={mode === "register" ? 8 : undefined} placeholder={mode === "register" ? "Password (8+ characters)" : "Password"} autoComplete={mode === "register" ? "new-password" : "current-password"} className={input} />
        {err && <p className="text-sm text-rose-700">{err}</p>}
        <button disabled={busy} className="w-full rounded bg-navy py-3 font-semibold text-white hover:bg-navy-soft disabled:opacity-60"><T>{mode === "login" ? "Log in" : "Create account"}</T></button>
      </form>
    </div>
  );
}
