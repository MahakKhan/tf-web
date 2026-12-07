import Image from "next/image";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import Testimonials from "@/components/Testimonials";
import { site } from "@/lib/site";
import { T } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "About Tony Fakiri, South Florida Real Estate Advisor", description: "Tony Fakiri advises buyers, sellers and investors in Miami, Broward and Palm Beach, with experience across real estate, finance and negotiation.", path: "/about" });

export default function About() {
  return (
    <>
      <PageHero eyebrow="Miami • Broward • Palm Beach" title="South Florida Real Estate Advisor" image="/site/hero-bay-view.jpg">
        <T>Anyone can open a door. My value is in what happens before and after.</T>
      </PageHero>
      <section className="mx-auto grid max-w-7xl items-start gap-12 px-5 py-20 md:grid-cols-5">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg md:col-span-2"><Image src="/site/tony-terrace.jpg" alt="Tony Fakiri" fill sizes="40vw" className="object-cover" /></div>
        <div className="space-y-4 text-navy/85 md:col-span-3">
          <h2 className="text-4xl text-navy"><T>About Tony</T></h2>
          <p>I&rsquo;m Tony Fakiri, a South Florida Real Estate Advisor. I help people buy smart, sell strong, and invest with clarity in one of the most competitive and fast-moving markets in the country.</p>
          <p>For more than 20 years, I have built, scaled, and operated businesses across real estate, finance, hospitality, and consulting. A home is not just a property &mdash; it is a lifestyle decision and a financial asset, and it deserves strategy on both sides.</p>
          <p>I work with buyers, sellers, renters, and investors across Miami, Broward, and Palm Beach &mdash; first homes, condos, luxury homes, waterfront properties, new developments, residential and commercial properties, investment properties, relocations, and foreclosures.</p>
          <p>Whether you&rsquo;re relocating to South Florida, buying your first home, selling a luxury property, or adding to an investment portfolio, my job is to give you straight answers, real numbers, and a clear plan &mdash; then negotiate hard to protect your position.</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href={site.whatsapp} className="rounded bg-gold px-6 py-3 font-semibold text-navy hover:bg-gold-light"><T>Message on WhatsApp</T></a>
            <a href={`tel:${site.tel}`} className="rounded border border-navy px-6 py-3 font-semibold hover:bg-navy hover:text-white">Call {site.phone}</a>
          </div>
        </div>
      </section>
      <section className="bg-navy py-14 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 text-center md:grid-cols-4">
          {[["20+", "Years in the business"], ["3", "Counties served"], ["2", "Languages spoken"], ["FIU", "Finance degree"]].map(([a, b]) => <div key={b}><div className="font-display text-4xl text-gold">{a}</div><div className="mt-1 text-sm text-white/75">{b}</div></div>)}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-20">
        <p className="text-sm uppercase tracking-widest text-gold-dark"><T>Why work with me</T></p>
        <h2 className="mt-2 text-4xl text-navy"><T>What I Bring to the Table</T></h2>
        <div className="mt-10 grid gap-6 md:grid-cols-4">
          {[["An advisor, not a salesperson", "Strategy on the money side and the lifestyle side."], ["Clear plan, real numbers", "Straight answers and a clear plan before you commit to anything."], ["Hard negotiation", "Protecting your position, whether you’re buying, selling, or investing."], ["20+ years of experience", "Across real estate, finance, mortgage operations, and contract negotiation, I see the deal from every angle."]].map(([t, d]) => (
            <div key={t} className="rounded-lg border border-silver-dark p-6"><h3 className="text-xl text-navy">{t}</h3><p className="mt-2 text-sm text-navy/70">{d}</p></div>
          ))}
        </div>
      </section>
      <section className="bg-silver py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-widest text-gold-dark"><T>Background</T></p>
            <h2 className="mt-2 text-4xl text-navy"><T>Experience you can trust</T></h2>
            <p className="mt-4 text-navy/80"><T>I hold a finance degree from Florida International University. My experience spans real estate, finance, mortgage operations, and contract negotiation. I am fluent in English and Spanish, and I work with local, national, and international clients who want a trusted advisor in South Florida.</T></p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {[["🎓", "FIU", "Finance degree"], ["🏆", "20+ years", "Real estate, finance and hospitality"], ["🤝", "Negotiation", "Contract and deal-making experience"], ["🌴", "3 counties", "Miami-Dade, Broward, Palm Beach"]].map(([i, t, d]) => (
              <div key={t} className="rounded-lg bg-white p-6 text-center shadow-sm"><div className="text-3xl">{i}</div><h3 className="mt-2 text-xl text-navy">{t}</h3><p className="mt-1 text-sm text-navy/65">{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-20">
        <p className="text-center text-sm uppercase tracking-widest text-gold-dark"><T>My approach</T></p>
        <h2 className="mt-2 text-center text-4xl text-navy"><T>How I work with clients</T></h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[["Listen first", "Your goals, budget and timeline set the plan, not a template."], ["Show the real numbers", "Comparable sales, costs and trade-offs laid out plainly before you decide."], ["Stay until the keys", "One direct line to me from first call to closing day, and after."]].map(([t, d], i) => (
            <div key={t} className="rounded-lg border border-silver-dark p-7"><span className="font-display text-4xl text-gold">0{i + 1}</span><h3 className="mt-2 text-xl text-navy">{t}</h3><p className="mt-2 text-sm text-navy/70">{d}</p></div>
          ))}
        </div>
      </section>
      <section className="bg-silver py-20">
        <div className="mx-auto max-w-7xl px-5 text-center">
          <p className="text-sm uppercase tracking-widest text-gold-dark"><T>Testimonials</T></p>
          <h2 className="mb-12 mt-2 text-4xl text-navy"><T>What clients say</T></h2>
          <div className="text-left"><Testimonials /></div>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-5 py-20">
        <h2 className="text-center text-4xl text-navy"><T>Thinking of selling, buying, or renting?</T></h2>
        <p className="mb-8 mt-3 text-center text-navy/70">Fastest way to reach me is WhatsApp &mdash; or just call. No pressure, straight answers.</p>
        <LeadForm />
      </section>
    </>
  );
}
