import Image from "next/image";
import Link from "next/link";
import SavedLink from "./SavedLink";
import { LangToggle } from "@/lib/i18n";
import { nav, site } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-navy text-white shadow-lg">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between gap-4 px-5">
        <Link href="/" aria-label="Tony Fakiri home" className="shrink-0">
          <Image src="/img/tf-brand-horizontal.png" alt="Tony Fakiri" width={1048} height={299} className="h-12 w-auto max-w-none xl:h-14" priority />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <div key={n.href} className="group relative">
              <Link href={n.href} className="flex h-24 items-center whitespace-nowrap px-2 text-sm font-medium hover:text-gold">
                {n.label}
                {n.children && <span className="ml-1 text-[10px]">▾</span>}
              </Link>
              {n.children && (
                <div className="invisible absolute left-0 top-full min-w-56 border border-[#123566] bg-navy py-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                  {n.children.map((c) => (
                    <Link key={c.href} href={c.href} className="block px-5 py-2 text-sm text-white hover:bg-gold hover:text-navy">
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="hidden items-center gap-4 lg:flex">
          <LangToggle />
          <SavedLink />
          <Link href="/account" aria-label="My account" title="My account" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 hover:border-gold hover:text-gold"><svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-none stroke-current" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" strokeLinecap="round" /></svg></Link>
          <a href={`tel:${site.tel}`} className="whitespace-nowrap text-sm font-medium hover:text-gold">{site.phone}</a>
          <a href={site.whatsapp} className="whitespace-nowrap rounded bg-gold px-4 py-2.5 text-sm font-semibold text-navy hover:bg-gold-light">Book a Call</a>
        </div>
        <details className="relative lg:hidden">
          <summary className="cursor-pointer list-none rounded border border-white/30 px-3 py-2 text-sm">Menu</summary>
          <div className="absolute right-0 top-12 w-64 border border-[#123566] bg-navy p-3 shadow-xl">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="block px-3 py-2 hover:bg-gold hover:text-navy">{n.label}</Link>
            ))}
            <Link href="/faq" className="block px-3 py-2 hover:bg-gold hover:text-navy">FAQ</Link>
            <Link href="/contact" className="block px-3 py-2 hover:bg-gold hover:text-navy">Contact</Link>
            <Link href="/account" className="block px-3 py-2 hover:bg-gold hover:text-navy">My account</Link>
            <div className="mt-3 flex justify-center"><LangToggle /></div>
            <a href={site.whatsapp} className="mt-3 block rounded bg-gold px-3 py-2 text-center font-semibold text-navy">Book a Call</a>
          </div>
        </details>
      </div>
    </header>
  );
}
