"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { LangToggle } from "@/lib/i18n";

type Item = { href: string; label: string; children?: { href: string; label: string }[] };

/** Mobile dropdown menu: closes on link tap, outside tap, Escape, page change and scroll. */
export default function MobileMenu({ items, whatsapp }: { items: Item[]; whatsapp: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  const close = () => { if (ref.current) ref.current.open = false; };

  useEffect(close, [pathname]);
  useEffect(() => {
    const onScroll = () => close();
    const onDown = (e: Event) => { if (ref.current && !ref.current.contains(e.target as Node)) close(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const row = "block px-3 py-2 hover:bg-white hover:text-navy";
  return (
    <details ref={ref} className="relative lg:hidden">
      <summary className="cursor-pointer list-none rounded border border-white/30 px-3 py-2 text-sm">Menu</summary>
      <div className="absolute right-0 top-12 max-h-[calc(100dvh-6rem)] w-64 overflow-y-auto overscroll-contain border border-[#123566] bg-navy p-3 shadow-xl" onClick={(e) => { if ((e.target as HTMLElement).closest("a")) close(); }}>
        {items.map((n) => (
          <div key={n.href}>
            <Link href={n.href} className={row}>{n.label}</Link>
            {n.children?.filter((c) => c.href !== n.href).map((c) => <Link key={c.href} href={c.href} className={`${row} pl-7 text-sm text-white/80`}>{c.label}</Link>)}
          </div>
        ))}
        <Link href="/faq" className={row}>FAQ</Link>
        <Link href="/contact" className={row}>Contact</Link>
        <Link href="/account" className={row}>My account</Link>
        <div className="mt-3 flex justify-center"><LangToggle /></div>
        <a href={whatsapp} className="mt-3 block rounded bg-white px-3 py-2 text-center font-semibold text-navy">Book a Call</a>
      </div>
    </details>
  );
}
