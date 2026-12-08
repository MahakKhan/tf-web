import Image from "next/image";
import { BLUR } from "@/lib/blur";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";
import { T } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Buying Florida Real Estate as an International Buyer", description: "A guide for overseas buyers purchasing property in Miami, Broward and Palm Beach: financing, closing, ownership and taxes, in English and Spanish.", path: "/international-buyers" });

export default function International() {
  return (
    <>
      <PageHero eyebrow="Buying from abroad" title="International Buyers" image="/site/hero-boardwalk.jpg">
        <T>Miami welcomes buyers from around the world. Tony guides overseas clients from first call to closing, in English and Spanish.</T>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {[["🌎", "Open to foreign buyers", "There is no citizenship or residency requirement to buy a home or condo in Florida."], ["🗣️", "English & Spanish", "Seamless guidance and communication in both languages."], ["💻", "Buy remotely", "Video tours and electronic signing let many buyers complete a purchase without travelling, subject to your attorney and title company."]].map(([i, t, d]) => (
            <div key={t} className="rounded-lg border border-silver-dark p-7 shadow-sm"><div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-xl">{i}</div><h3 className="mt-4 text-2xl text-navy">{t}</h3><p className="mt-2 text-sm text-navy/70">{d}</p></div>
          ))}
        </div>
      </section>

      <section className="bg-silver py-20">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="text-center text-4xl text-navy"><T>How it works</T></h2>
          <ol className="mt-12 space-y-5">
            {[["Define your goals", "Budget, location, use (home, vacation, rental) and timeline."], ["Plan the money", "Cash or financing. Foreign-national loan programs exist and usually need a larger down payment."], ["Find and tour", "Curated shortlists, video tours and in-person visits when you travel."], ["Offer and due diligence", "Negotiation, inspection, title review and association documents."], ["Close", "Funds, title and signing, often coordinated remotely."], ["After closing", "Insurance, property management and rental options, and tax planning with your advisers."]].map(([t, d], i) => (
              <li key={t} className="flex gap-5 rounded-lg bg-white p-6 shadow-sm"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy font-display text-xl text-white">{i + 1}</span><div><h3 className="text-xl text-navy">{t}</h3><p className="text-sm text-navy/70">{d}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20">
        <h2 className="text-3xl text-navy"><T>Things to plan for</T></h2>
        <ul className="mt-6 space-y-3 text-navy/80">
          {["Closing costs, title insurance, association fees and property taxes.", "How you will hold title (personally or through an entity), decided with a qualified attorney or tax adviser.", "Tax rules for foreign owners, including withholding when you later sell.", "Insurance, which has become a larger cost across Florida.", "Condo association documents, reserves and any planned assessments."].map((t) => <li key={t} className="flex gap-3"><span className="text-navy">✓</span>{t}</li>)}
        </ul>
        <p className="mt-6 rounded bg-silver px-4 py-3 text-sm text-navy"><T>General information, not legal or tax advice. Speak to a Florida attorney and your tax adviser before you buy.</T></p>
      </section>

      <section className="relative overflow-hidden bg-navy-deep py-20 text-white"><Image src="/site/hero-aerial-1.jpg" alt="" fill sizes="100vw" className="object-cover" placeholder="blur" blurDataURL={BLUR} loading="eager" /><div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy/65 to-navy-deep/85" />
        <div className="relative mx-auto max-w-3xl px-5">
          <div className="text-center"><h2 className="text-4xl"><T>Start from anywhere</T></h2><p className="mb-8 mt-3 text-white/75"><T>Tell Tony where you are, what you are looking for and when you would like to buy.</T></p></div>
          <div className="rounded-lg bg-navy-soft p-6 md:p-8"><LeadForm dark /></div>
          <p className="mt-6 text-center text-sm"><a href={site.whatsapp} className="text-navy hover:underline"><T>Message Tony on WhatsApp</T></a></p>
        </div>
      </section>
    </>
  );
}
