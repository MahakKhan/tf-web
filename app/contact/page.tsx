import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";
import SocialLinks from "@/components/SocialLinks";
import { T } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Contact Tony Fakiri, Miami Real Estate Advisor", description: "Call or WhatsApp Tony Fakiri at +1 (954) 591-4770 about buying, selling or renting in Miami, Broward and Palm Beach.", path: "/contact" });

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Get in touch" title="The fastest way to reach me" image="/site/hero-boardwalk.jpg">
        <T>Message me on WhatsApp or give me a call. I work with buyers, sellers, renters and investors across South Florida.</T>
      </PageHero>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-5">
        <div className="space-y-5 md:col-span-2">
          {[["WhatsApp", site.phone, "Start a chat", site.whatsapp], ["Call me", site.phone, "Call now", `tel:${site.tel}`], ["Email", site.email, "Send an email", `mailto:${site.email}`]].map(([t, v, c, h]) => (
            <div key={t} className="rounded-lg border border-silver-dark p-6">
              <p className="text-sm uppercase tracking-widest text-gold-dark">{t}</p>
              <p className="mt-1 text-xl text-navy">{v}</p>
              <a href={h} className="mt-3 inline-block rounded bg-gold px-5 py-2.5 text-sm font-semibold text-navy hover:bg-gold-light">{c}</a>
            </div>
          ))}
          <div className="rounded-lg border border-silver-dark p-6">
            <p className="text-sm uppercase tracking-widest text-gold-dark"><T>Follow Tony</T></p>
            <div className="mt-3"><SocialLinks /></div>
          </div>
          <div className="rounded-lg border border-silver-dark p-6">
            <p className="text-sm uppercase tracking-widest text-gold-dark"><T>Service area</T></p>
            <p className="mt-1 text-xl text-navy"><T>Miami • Broward • Palm Beach</T></p>
            <p className="mt-1 text-sm text-navy/70"><T>South Florida, serving local, national and international clients.</T></p>
            <p className="mt-3 text-sm text-navy/70">Tony Fakiri, Real Estate Advisor · {site.brokerage}</p>
          </div>
        </div>
        <div className="md:col-span-3">
          <h2 className="text-3xl text-navy"><T>Send me a message</T></h2>
          <p className="mb-6 mt-2 text-navy/70">Tell me what you&rsquo;re looking for &mdash; buying, selling, renting or a new development &mdash; and I&rsquo;ll get right back to you. No pressure, straight answers.</p>
          <LeadForm />
        </div>
      </section>
    </>
  );
}
