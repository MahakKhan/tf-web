"use client";
import { useEffect } from "react";

const read = (k: string) => { try { return JSON.parse(localStorage.getItem(k) || "[]"); } catch { return []; } };

/** When a visitor is signed in, keep their saved homes and searches in step with the server so they follow them across devices. */
export default function AccountSync() {
  useEffect(() => {
    let signedIn = false, timer: ReturnType<typeof setTimeout> | undefined, applying = false;
    const push = () => {
      if (!signedIn || applying) return;
      clearTimeout(timer);
      timer = setTimeout(() => fetch("/api/account", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ favs: read("tf-fav"), searches: read("tf-searches"), mls: read("tf-mls") }) }).catch(() => {}), 600);
    };
    async function start() {
      const me = await fetch("/api/auth/me", { cache: "no-store" }).then((r) => r.json()).catch(() => null);
      if (me?.role !== "user") { signedIn = false; return; }
      const srv = await fetch("/api/account", { cache: "no-store" }).then((r) => r.json()).catch(() => null);
      if (!srv?.ok) return;
      const favs = [...new Set<number>([...srv.favs, ...read("tf-fav")])];
      const seen = new Set<string>(); const searches = [...srv.searches, ...read("tf-searches")].filter((s: { query: string }) => !seen.has(s.query) && seen.add(s.query));
      const have = new Set<string>(); const mls = [...(srv.mls || []), ...read("tf-mls")].filter((h: { id: string }) => !have.has(h.id) && have.add(h.id));
      applying = true;
      localStorage.setItem("tf-mls", JSON.stringify(mls));
      localStorage.setItem("tf-fav", JSON.stringify(favs)); localStorage.setItem("tf-searches", JSON.stringify(searches));
      window.dispatchEvent(new Event("tf-store"));
      applying = false; signedIn = true;
      push();
    }
    start();
    const onLogin = () => start();
    const onLogout = () => { signedIn = false; };
    window.addEventListener("tf-store", push); window.addEventListener("tf-login", onLogin); window.addEventListener("tf-logout", onLogout);
    return () => { clearTimeout(timer); window.removeEventListener("tf-store", push); window.removeEventListener("tf-login", onLogin); window.removeEventListener("tf-logout", onLogout); };
  }, []);
  return null;
}
