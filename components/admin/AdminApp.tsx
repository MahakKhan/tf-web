"use client";
import { useCallback, useEffect, useState } from "react";
import { api, ui } from "./api";
import ListingsAdmin from "./ListingsAdmin";
import PostsAdmin from "./PostsAdmin";
import MarketAdmin from "./MarketAdmin";

type Overview = { homes: number; developments: number; featured: number; leads: number; newLeads: number; subscribers: number; users: number; posts: number; mailConfigured: boolean; storageOk?: boolean; recent: { id: string; createdAt: string; name: string; interest: string; status: string }[] };
type Lead = { id: string; createdAt: string; kind: string; interest: string; name: string; email: string; phone: string; message: string; fields: Record<string, unknown>; status: "new" | "contacted" | "closed"; emailed: boolean };
type Tab = "dashboard" | "leads" | "listings" | "developments" | "news" | "market" | "subscribers" | "accounts";

const when = (iso: string) => new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });

function Login({ onDone }: { onDone: () => void }) {
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const f = new FormData(e.currentTarget);
    const r = await api<{ role?: string }>("/api/auth/login", "POST", { email: f.get("email"), password: f.get("password") });
    setBusy(false);
    if (r.ok && r.role === "admin") onDone(); else setErr(r.ok ? "This account is not an admin." : r.error || "Could not sign in.");
  }
  return (
    <div translate="no" className="fixed inset-0 z-[300] flex items-center justify-center overflow-auto bg-navy px-5">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-lg bg-white p-8 shadow-2xl">
        <h1 className="text-2xl text-navy">Tony Fakiri · Admin</h1>
        <p className="text-sm text-navy/60">Sign in to manage listings, leads and content.</p>
        <input name="email" type="email" required placeholder="Email" autoComplete="username" className={ui.input} />
        <input name="password" type="password" required placeholder="Password" autoComplete="current-password" className={ui.input} />
        {err && <p className="text-sm text-rose-700">{err}</p>}
        <button disabled={busy} className={ui.btn + " w-full"}>{busy ? "Signing in…" : "Sign in"}</button>
      </form>
    </div>
  );
}

function Dashboard({ go }: { go: (t: Tab) => void }) {
  const [o, setO] = useState<Overview | null>(null);
  useEffect(() => { api<Overview>("/api/admin/overview").then((r) => r.ok && setO(r as unknown as Overview)); }, []);
  if (!o) return <p className="text-navy/60">Loading…</p>;
  const stats: [string, number, Tab][] = [["Homes", o.homes, "listings"], ["Developments", o.developments, "developments"], ["New leads", o.newLeads, "leads"], ["All leads", o.leads, "leads"], ["Subscribers", o.subscribers, "subscribers"], ["Visitor accounts", o.users, "accounts"], ["News posts", o.posts, "news"], ["Featured homes", o.featured, "listings"]];
  return (
    <div className="space-y-8">
      {o.storageOk === false && <div className="rounded border border-rose-300 bg-rose-50 p-4 text-sm text-rose-900"><b>Storage is not connected.</b> Edits, leads and photos can&rsquo;t be saved until an Upstash Redis database and a Vercel Blob store are added to this project.</div>}
      {!o.mailConfigured && <div className="rounded border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900"><b>Email alerts are off.</b> New leads are saved here, but Tony won&rsquo;t get an email until <code>RESEND_API_KEY</code> is set on the server.</div>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{stats.map(([t, n, tab]) => <button key={t} onClick={() => go(tab)} className={ui.card + " text-left hover:shadow-md"}><p className="text-xs uppercase tracking-wider text-navy/55">{t}</p><p className="mt-1 font-display text-4xl text-navy">{n}</p></button>)}</div>
      <div className={ui.card}>
        <div className="mb-3 flex items-center justify-between"><h2 className="text-lg text-navy">Latest leads</h2><button onClick={() => go("leads")} className="text-sm font-semibold text-navy hover:underline">Open inbox →</button></div>
        {o.recent.length === 0 ? <p className="text-sm text-navy/60">No leads yet. They appear here as soon as someone fills in a form on the site.</p> : (
          <ul className="divide-y divide-silver">{o.recent.map((l) => <li key={l.id} className="flex flex-wrap justify-between gap-2 py-2.5 text-sm"><span><b className="text-navy">{l.name || "(no name)"}</b> <span className="text-navy/60">· {l.interest}</span></span><span className="text-navy/50">{when(l.createdAt)}</span></li>)}</ul>
        )}
      </div>
    </div>
  );
}

function Leads() {
  const [leads, setLeads] = useState<Lead[] | null>(null); const [open, setOpen] = useState<string | null>(null); const [f, setF] = useState<"all" | "new" | "contacted" | "closed">("all");
  const load = useCallback(() => { api<{ leads: Lead[] }>("/api/admin/leads").then((r) => r.ok && setLeads(r.leads)); }, []);
  useEffect(load, [load]);
  if (!leads) return <p className="text-navy/60">Loading…</p>;
  const shown = leads.filter((l) => f === "all" || l.status === f);
  const colour = { new: "bg-navy text-white", contacted: "bg-sky-100 text-sky-800", closed: "bg-silver text-navy/60" };
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        {(["all", "new", "contacted", "closed"] as const).map((s) => <button key={s} onClick={() => setF(s)} className={`rounded-full px-4 py-1.5 text-sm capitalize ${f === s ? "bg-navy text-white" : "bg-white text-navy ring-1 ring-silver-dark"}`}>{s}{s === "all" ? ` (${leads.length})` : ` (${leads.filter((l) => l.status === s).length})`}</button>)}
        <a href="/api/admin/leads?format=csv" className={ui.btn2 + " ml-auto"}>Download CSV</a>
      </div>
      {shown.length === 0 && <p className={ui.card + " text-sm text-navy/60"}>Nothing here.</p>}
      {shown.map((l) => (
        <div key={l.id} className={ui.card}>
          <button className="flex w-full flex-wrap items-center gap-3 text-left" onClick={() => setOpen(open === l.id ? null : l.id)}>
            <span className={`rounded px-2 py-0.5 text-xs font-semibold uppercase ${colour[l.status]}`}>{l.status}</span>
            <b className="text-navy">{l.name || "(no name)"}</b><span className="text-sm text-navy/60">{l.interest}</span><span className="ml-auto text-xs text-navy/50">{when(l.createdAt)}</span>
          </button>
          {open === l.id && (
            <div className="mt-4 space-y-3 border-t border-silver pt-4 text-sm">
              <p>{l.email && <a className="text-navy underline" href={`mailto:${l.email}`}>{l.email}</a>} {l.phone && <> · <a className="text-navy underline" href={`tel:${l.phone}`}>{l.phone}</a> · <a className="text-navy underline" href={`https://wa.me/${l.phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">WhatsApp</a></>}</p>
              {l.message && <p className="whitespace-pre-wrap rounded bg-silver/60 p-3 text-navy">{l.message}</p>}
              <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-2">{Object.entries(l.fields).filter(([k, v]) => !["name", "email", "phone", "message"].includes(k) && v !== "").map(([k, v]) => <div key={k} className="flex gap-2"><dt className="font-semibold capitalize text-navy/70">{k}:</dt><dd className="break-all text-navy">{String(v)}</dd></div>)}</dl>
              <div className="flex flex-wrap items-center gap-3">
                <select value={l.status} onChange={async (e) => { await api("/api/admin/leads", "PATCH", { id: l.id, status: e.target.value }); load(); }} className={ui.input + " !w-auto"}><option value="new">New</option><option value="contacted">Contacted</option><option value="closed">Closed</option></select>
                <span className="text-xs text-navy/50">{l.emailed ? "Emailed to Tony" : "Not emailed"}</span>
                <button className={ui.danger + " ml-auto"} onClick={async () => { if (confirm("Delete this lead permanently?")) { await api(`/api/admin/leads?id=${l.id}`, "DELETE"); load(); } }}>Delete</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function Subscribers() {
  const [subs, setSubs] = useState<{ id: string; email: string; createdAt: string }[] | null>(null);
  const load = useCallback(() => { api<{ subscribers: { id: string; email: string; createdAt: string }[] }>("/api/admin/subscribers").then((r) => r.ok && setSubs(r.subscribers)); }, []);
  useEffect(load, [load]);
  if (!subs) return <p className="text-navy/60">Loading…</p>;
  return (
    <div className={ui.card}>
      <div className="mb-3 flex items-center justify-between"><h2 className="text-lg text-navy">{subs.length} newsletter subscribers</h2><a href="/api/admin/subscribers?format=csv" className={ui.btn2}>Download CSV</a></div>
      {subs.length === 0 ? <p className="text-sm text-navy/60">No subscribers yet.</p> : <ul className="divide-y divide-silver text-sm">{subs.map((s) => <li key={s.id} className="flex items-center justify-between gap-3 py-2"><span className="text-navy">{s.email}</span><span className="text-navy/50">{when(s.createdAt)}</span><button className={ui.danger} onClick={async () => { if (confirm(`Remove ${s.email}?`)) { await api(`/api/admin/subscribers?id=${s.id}`, "DELETE"); load(); } }}>Remove</button></li>)}</ul>}
    </div>
  );
}

function Accounts() {
  const [u, setU] = useState<{ id: string; name: string; email: string; createdAt: string; favs: number; searches: number }[] | null>(null);
  useEffect(() => { api<{ users: NonNullable<typeof u> }>("/api/admin/users").then((r) => r.ok && setU(r.users)); }, []);
  if (!u) return <p className="text-navy/60">Loading…</p>;
  return (
    <div className={ui.card}>
      <h2 className="mb-3 text-lg text-navy">{u.length} visitor accounts</h2>
      {u.length === 0 ? <p className="text-sm text-navy/60">No one has registered yet.</p> : <table className="w-full text-left text-sm"><thead className="text-xs uppercase text-navy/50"><tr><th className="py-2">Name</th><th>Email</th><th>Saved homes</th><th>Saved searches</th><th>Joined</th></tr></thead><tbody className="divide-y divide-silver">{u.map((x) => <tr key={x.id}><td className="py-2 font-semibold text-navy">{x.name}</td><td>{x.email}</td><td>{x.favs}</td><td>{x.searches}</td><td className="text-navy/50">{when(x.createdAt)}</td></tr>)}</tbody></table>}
    </div>
  );
}

const TABS: [Tab, string][] = [["dashboard", "Dashboard"], ["leads", "Leads inbox"], ["listings", "Homes"], ["developments", "New developments"], ["news", "News & blog"], ["market", "Market numbers"], ["subscribers", "Subscribers"], ["accounts", "Visitor accounts"]];

export default function AdminApp() {
  const [auth, setAuth] = useState<"loading" | "in" | "out">("loading");
  const [tab, setTab] = useState<Tab>("dashboard");
  const check = useCallback(async () => { const r = await fetch("/api/auth/me", { cache: "no-store" }).then((x) => x.json()).catch(() => null); setAuth(r?.role === "admin" ? "in" : "out"); }, []);
  useEffect(() => { check(); }, [check]);
  if (auth === "loading") return <div className="fixed inset-0 z-[300] bg-silver p-10 text-navy/60">Loading…</div>;
  if (auth === "out") return <Login onDone={check} />;
  return (
    <div translate="no" className="fixed inset-0 z-[300] overflow-auto bg-silver md:flex">
      <aside className="bg-navy p-5 text-white md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 md:overflow-auto">
        <p className="font-display text-xl">Tony Fakiri</p><p className="mb-6 text-xs uppercase tracking-widest text-white">Admin</p>
        <nav className="flex flex-wrap gap-1 md:block md:space-y-1">{TABS.map(([k, l]) => <button key={k} onClick={() => setTab(k)} className={`block rounded px-3 py-2 text-left text-sm md:w-full ${tab === k ? "bg-white text-navy" : "hover:bg-white/10"}`}>{l}</button>)}</nav>
        <div className="mt-6 space-y-2 border-t border-white/15 pt-4 text-sm"><a href="/" target="_blank" className="block hover:text-white hover:underline">View site ↗</a><button className="hover:text-white hover:underline" onClick={async () => { await api("/api/auth/logout", "POST"); setAuth("out"); }}>Sign out</button></div>
      </aside>
      <section className="min-w-0 flex-1 p-5 md:p-10">
        <h1 className="mb-6 text-3xl text-navy">{TABS.find(([k]) => k === tab)![1]}</h1>
        {tab === "dashboard" && <Dashboard go={setTab} />}
        {tab === "leads" && <Leads />}
        {tab === "listings" && <ListingsAdmin kind="home" />}
        {tab === "developments" && <ListingsAdmin kind="development" />}
        {tab === "news" && <PostsAdmin />}
        {tab === "market" && <MarketAdmin />}
        {tab === "subscribers" && <Subscribers />}
        {tab === "accounts" && <Accounts />}
      </section>
    </div>
  );
}
