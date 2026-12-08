"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { es, esPatterns } from "./es";

type Lang = "en" | "es";
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

// Normalize whitespace and typographic quotes so keys match however the text was typed.
const norm = (s: string) => s.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
const table: Record<string, string> = Object.fromEntries(Object.entries(es).map(([k, v]) => [norm(k), v]));

/** Translate an English string to Spanish; returns the input unchanged if there is no translation. */
export function translate(s: string): string {
  const k = norm(s);
  if (!k) return s;
  let out = table[k];
  if (!out) {
    for (const [re, rep] of esPatterns) {
      if (re.test(k)) { out = k.replace(re, rep); break; }
    }
  }
  if (!out) return s;
  const lead = s.match(/^\s*/)?.[0] ?? "", trail = s.match(/\s*$/)?.[0] ?? "";
  return lead + out + trail;
}

const SKIP = new Set(["SCRIPT", "STYLE", "TEXTAREA", "IFRAME", "NOSCRIPT"]);
const ATTRS = ["placeholder", "aria-label", "title", "alt"];

function startDomTranslator() {
  const textRec = new Map<Text, { src: string; out: string }>();
  const attrRec = new Map<Element, Record<string, { src: string; out: string }>>();
  let applying = false;

  const skip = (el: Element | null) => !!el?.closest("[translate=no],[data-no-translate]") || (el ? SKIP.has(el.tagName) : false);

  function doText(n: Text) {
    const el = n.parentElement;
    if (!el || skip(el)) return;
    const rec = textRec.get(n);
    if (rec && n.nodeValue === rec.out) return;
    const src = n.nodeValue ?? "";
    const out = translate(src);
    if (out !== src) { textRec.set(n, { src, out }); n.nodeValue = out; } else textRec.delete(n);
  }
  function doAttrs(el: Element) {
    if (skip(el)) return;
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (!v) continue;
      const rec = attrRec.get(el)?.[a];
      if (rec && v === rec.out) continue;
      const out = translate(v);
      if (out !== v) { const r = attrRec.get(el) ?? {}; r[a] = { src: v, out }; attrRec.set(el, r); el.setAttribute(a, out); }
    }
  }
  function walk(root: Node) {
    if (root.nodeType === Node.TEXT_NODE) return doText(root as Text);
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    const el = root as Element;
    if (skip(el)) return;
    doAttrs(el);
    el.querySelectorAll("[placeholder],[aria-label],[title],[alt]").forEach(doAttrs);
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let n: Node | null;
    while ((n = tw.nextNode())) doText(n as Text);
  }

  const obs = new MutationObserver((muts) => {
    if (applying) return;
    applying = true;
    for (const m of muts) {
      if (m.type === "characterData") doText(m.target as Text);
      else if (m.type === "attributes") doAttrs(m.target as Element);
      else m.addedNodes.forEach(walk);
    }
    obs.takeRecords();
    applying = false;
  });

  applying = true; walk(document.body); applying = false;
  obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });

  return () => {
    obs.disconnect();
    textRec.forEach((r, n) => { if (n.isConnected && n.nodeValue === r.out) n.nodeValue = r.src; });
    attrRec.forEach((rec, el) => { for (const a in rec) if (el.isConnected && el.getAttribute(a) === rec[a].out) el.setAttribute(a, rec[a].src); });
  };
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const saved = sessionStorage.getItem("tf-lang");
    if (saved === "es" || saved === "en") setLangState(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    if (lang !== "es") return;
    return startDomTranslator();
  }, [lang]);
  const setLang = (l: Lang) => { setLangState(l); sessionStorage.setItem("tf-lang", l); };
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
export function useT() {
  const { lang } = useLang();
  return (s: string) => (lang === "es" ? translate(s) : s);
}
export function T({ children }: { children: string }) {
  const t = useT();
  return <>{t(children)}</>;
}
export function Opt({ children, ...rest }: React.OptionHTMLAttributes<HTMLOptionElement> & { children: string }) {
  const t = useT();
  return <option {...rest}>{t(children)}</option>;
}

export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div translate="no" className={`flex items-center overflow-hidden rounded-full border border-white/25 text-xs font-semibold ${className}`} role="group" aria-label="Language">
      {(["en", "es"] as const).map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`px-2.5 py-1.5 uppercase ${lang === l ? "bg-white text-navy" : "text-white/80 hover:text-white"}`}>{l}</button>
      ))}
    </div>
  );
}
