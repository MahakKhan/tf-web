import PageHero from "@/components/PageHero";
import ValuationForm from "@/components/ValuationForm";
import { site } from "@/lib/site";
import { T } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Free Home Valuation in Miami, Broward & Palm Beach", description: "Find out what your South Florida home or condo is worth. Request a free, personal valuation from Tony Fakiri.", path: "/home-valuation" });

export default function HomeValuation() {
  return (
    <>
      <PageHero eyebrow="Free · No obligation" title="What Is Your Home Worth?" image="/site/hero-weston-exterior.jpg">
        Get a clear, honest valuation based on recent comparable sales and today&rsquo;s market, prepared personally by Tony.
      </PageHero>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <h2 className="text-3xl text-navy"><T>Tell Tony about your property</T></h2>
          <p className="mb-8 mt-2 text-navy/70"><T>The more you share, the sharper the number. Tony usually replies within the hour.</T></p>
          <ValuationForm />
        </div>
        <aside className="space-y-5 lg:col-span-2">
          {[["No pressure", "A valuation is information, not a commitment to list."], ["Real numbers", "Based on recent nearby sales, current competition and condition, not an automated guess."], ["Fast", "Most owners hear back the same day."]].map(([t, d]) => (
            <div key={t} className="rounded-lg border border-silver-dark p-6"><h3 className="text-xl text-navy">{t}</h3><p className="mt-1 text-sm text-navy/70">{d}</p></div>
          ))}
          <a href={site.whatsapp} className="block rounded bg-gold px-6 py-3.5 text-center font-semibold text-navy hover:bg-gold-light"><T>Prefer WhatsApp? Message Tony</T></a>
        </aside>
      </section>

      <section className="bg-silver py-20">
        <div className="mx-auto max-w-7xl px-5 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-dark"><T>The process</T></p>
          <h2 className="mt-3 text-4xl text-navy"><T>How a valuation is performed</T></h2>
          <div className="mt-12 grid gap-6 text-left md:grid-cols-3">
            {[["01", "Review your property", "Location, size, layout, upgrades, views and condition all affect value."], ["02", "Compare the market", "Recent sales of similar homes nearby, plus what is currently for sale."], ["03", "Recommend a price", "A realistic range and a pricing strategy tailored to your timeline."]].map(([n, t, d]) => (
              <div key={n} className="relative rounded-lg bg-white p-8 shadow-sm"><span className="absolute right-6 top-4 font-display text-6xl text-gold/25">{n}</span><h3 className="text-xl text-navy">{t}</h3><p className="mt-3 text-sm text-navy/70">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20">
        <h2 className="text-3xl text-navy"><T>Why a valuation matters</T></h2>
        <div className="mt-6 space-y-4 text-navy/80">
          <p><T>Price too high and your home sits while buyers move on. Price too low and you leave money behind. A valuation grounded in real comparable sales is the starting point for a strong listing.</T></p>
          <p><T>It also helps if you are not selling yet: owners use valuations to plan a move, refinance, settle an estate or simply understand their equity.</T></p>
        </div>
      </section>
    </>
  );
}
