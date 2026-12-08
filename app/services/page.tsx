import Image from "next/image";
import { BLUR } from "@/lib/blur";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";
import { T } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Real Estate Services in Miami, Broward & Palm Beach", description: "Buying, selling, renting, new developments, investment properties and relocation across South Florida, with one direct advisor and service in English and Spanish.", path: "/services" });

const services = [
  { icon: "🔑", title: "Buying", text: "First homes, condos, luxury homes and waterfront properties. Tony defines your budget and goals, builds a shortlist, tours with you and negotiates hard to protect your position.", pts: ["Needs and budget planning", "Private tours", "Offer strategy and negotiation"] },
  { icon: "🏷️", title: "Selling", text: "A clear pricing strategy backed by real comparable sales, strong presentation and hands-on management from listing day to closing.", pts: ["Free home valuation", "Pricing and marketing plan", "Offer negotiation to closing"], cta: { label: "Get a valuation", href: "/home-valuation" } },
  { icon: "🏠", title: "Renting", text: "Rentals across Miami, Broward and Palm Beach for tenants, and guidance for owners who want to lease a property.", pts: ["Tenant search and tours", "Lease guidance", "Owner leasing support"] },
  { icon: "🏗️", title: "New developments", text: "Early access to branded and pre-construction towers, with straight answers on deposits, timelines and what you are really buying.", pts: ["Launch access and pricing", "Floor plan selection", "Contract and deposit review"], cta: { label: "View developments", href: "/developments" } },
  { icon: "📈", title: "Investment properties", text: "Residential and commercial properties for income and appreciation, evaluated on real numbers rather than marketing.", pts: ["Rental and resale analysis", "Residential and commercial", "Portfolio planning"] },
  { icon: "🌎", title: "Relocation", text: "Moving to South Florida, from another state or another country. Tony helps you compare areas and handles the details before you arrive.", pts: ["Area comparison", "Remote and video tours", "Local and international clients"] },
  { icon: "💳", title: "Financing guidance", text: "With a background in finance and mortgage operations, Tony helps you understand your options and introduces you to trusted lenders.", pts: ["Down payment and loan options", "Lender introductions", "Pre-approval planning"] },
  { icon: "📑", title: "Foreclosures & special situations", text: "Foreclosures and other complex transactions, explained clearly, with the risks laid out before you commit.", pts: ["Due diligence", "Negotiation", "Closing coordination"] },
];

export default function Services() {
  return (
    <>
      <PageHero eyebrow="How I can help" title="Services" image="/site/hero-boardwalk.jpg" dim={80}>
        <T>One advisor for every move you make in South Florida real estate, in English and Spanish.</T>
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((s) => (
            <div key={s.title} className="flex flex-col rounded-xl border border-silver-dark bg-white p-8 shadow-sm transition hover:shadow-xl">
              <div className="flex items-center gap-4"><span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-2xl">{s.icon}</span><h2 className="text-3xl text-navy">{s.title}</h2></div>
              <p className="mt-5 text-navy/75">{s.text}</p>
              <ul className="mt-5 space-y-2 text-sm text-navy/80">{s.pts.map((p) => <li key={p} className="flex items-center gap-2"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-navy/20 text-xs text-navy">✓</span>{p}</li>)}</ul>
              {s.cta && <Link href={s.cta.href} className="mt-6 w-fit font-semibold text-navy hover:underline">{s.cta.label} →</Link>}
            </div>
          ))}
        </div>
      </section>
      <section className="relative overflow-hidden bg-navy-deep py-20 text-white"><Image src="/site/hero-boardwalk.jpg" alt="" fill sizes="100vw" className="object-cover" placeholder="blur" blurDataURL={BLUR} loading="eager" /><div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy/65 to-navy-deep/85" />
        <div className="relative mx-auto max-w-3xl px-5">
          <div className="text-center"><h2 className="text-4xl"><T>Not sure where to start?</T></h2><p className="mb-8 mt-3 text-white/75"><T>Tell Tony what you are trying to do. You will get a straight answer, not a sales pitch.</T></p></div>
          <div className="rounded-lg bg-navy-soft p-6 md:p-8"><LeadForm dark /></div>
          <p className="mt-6 text-center text-sm"><a href={site.whatsapp} className="text-navy hover:underline"><T>Message Tony on WhatsApp</T></a></p>
        </div>
      </section>
    </>
  );
}
