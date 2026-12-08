import Image from "next/image";
import Link from "next/link";
import NewsletterForm from "./NewsletterForm";
import { neighborhoods } from "@/lib/neighborhoods";
import { site } from "@/lib/site";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-navy-deep text-white/80">
      <div className="border-b border-white/10"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-5 py-10 md:flex-row md:items-center">
        <div><h3 className="text-2xl text-white">Be the first to know</h3><p className="text-sm text-white/65">New listings, launches and market updates from Tony.</p></div>
        <div className="w-full md:max-w-md"><NewsletterForm dark /></div>
      </div></div>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-4">
        <div>
          <Image src="/img/tf-brand-stacked.png" alt="Tony Fakiri" width={1062} height={806} className="w-44" />
          <p className="mt-4 text-sm">South Florida real estate advisor serving Miami, Broward and Palm Beach. Straight answers, real numbers and a clear plan.</p>
          <a href={site.whatsapp} className="mt-5 inline-block rounded bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:bg-silver">Message on WhatsApp</a>
        </div>
        <div>
          <h3 className="mb-4 text-lg text-white">Properties &amp; Services</h3>
          <ul className="space-y-2 text-sm">
            {[["/listings", "Listings"], ["/developments", "New Developments"], ["/luxury-home-collection", "Luxury Home Collection"], ["/neighborhoods", "Neighborhoods"], ["/services", "Services"], ["/financing", "Financing"], ["/international-buyers", "International Buyers"]].map(([h, l]) => <li key={h}><Link href={h} className="hover:text-white hover:underline">{l}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-lg text-white">Company &amp; Resources</h3>
          <ul className="space-y-2 text-sm">
            {[["/", "Home"], ["/about", "About Tony"], ["/market", "Market Report"], ["/news", "News & Guides"], ["/faq", "FAQ"], ["/contact", "Contact"]].map(([h, l]) => <li key={h}><Link href={h} className="hover:text-white hover:underline">{l}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-lg text-white">Contact Us</h3>
          <p className="text-sm">Miami • Broward • Palm Beach, Florida</p>
          <p className="mt-2 text-sm"><a href={`tel:${site.tel}`} className="hover:text-white hover:underline">{site.phone}</a></p>
          <p className="mt-2 text-sm"><a href={`mailto:${site.email}`} className="hover:text-white hover:underline">{site.email}</a></p>
          <p className="mt-2 text-sm"><Link href="/" className="hover:text-white hover:underline">{site.domain}</Link></p>
          <p className="mt-4 text-sm font-semibold text-white">Tony Fakiri, Real Estate Advisor</p>
          <p className="text-sm text-white/70">{site.brokerage}</p>
          <p className="mb-2 mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-white">Follow Tony</p>
          <SocialLinks light />
          <Image src="/site/realtor-equal-housing-logos.png" alt="Realtor and Equal Housing Opportunity" width={355} height={184} className="mt-6 h-14 w-auto" />
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-8 text-center">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-white">Neighborhoods we serve</h3>
        <ul className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-6 gap-y-2 text-sm">{Object.entries(neighborhoods).map(([s, n]) => <li key={s}><Link href={`/neighborhoods/${s}`} className="hover:text-white hover:underline">{n.name}</Link></li>)}</ul>
      </div>
      <div className="border-t border-white/10 px-5 py-6 text-center text-xs text-white/50">
        <p className="mx-auto max-w-4xl">All information provided herein has been obtained from sources believed reliable, but may be subject to errors, omissions, change of price, prior sale, or withdrawal without notice. Tony Fakiri makes no representation, warranty or guaranty as to the accuracy of any information contained herein. You should consult your advisors for an independent verification of any properties.</p>
        <p className="mt-3">© 2026 Tony Fakiri · {site.brokerage} – All rights reserved · <Link href="/privacy" className="hover:text-white hover:underline">Privacy Policy</Link> · <Link href="/terms" className="hover:text-white hover:underline">Terms &amp; Conditions</Link></p>
      </div>
    </footer>
  );
}
