import Link from "next/link";
import MarketSnapshot from "@/components/MarketSnapshot";
import PageHero from "@/components/PageHero";
import { T } from "@/lib/i18n";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "South Florida Real Estate Market Report", description: "Current median home prices, year-over-year change, months of supply and days to contract in Miami-Dade, Broward and Palm Beach counties.", path: "/market" });

export default function Market() {
  return (
    <>
      <PageHero eyebrow="Market report" title="South Florida Market, Right Now" image="/site/hero-bay-view.jpg"><T>Prices, supply and speed of sales in Miami-Dade, Broward and Palm Beach.</T></PageHero>
      <section className="mx-auto max-w-7xl px-5 py-16"><MarketSnapshot /></section>
      <section className="bg-silver py-16">
        <div className="mx-auto grid max-w-5xl gap-6 px-5 md:grid-cols-3">
          {[["Median price", "The middle sale price: half of homes sold for more, half for less. It is steadier than an average."], ["Months of supply", "How long current listings would take to sell at today's pace. Under about 5 favors sellers; over 6 favors buyers."], ["Days to contract", "How long a typical home sits before a buyer signs. Lower means a faster market."]].map(([t, d]) => (
            <div key={t} className="rounded-lg bg-white p-6 shadow-sm"><h2 className="text-xl text-navy"><T>{t}</T></h2><p className="mt-2 text-sm text-navy/70"><T>{d}</T></p></div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3"><Link href="/contact" className="rounded bg-gold px-7 py-3.5 font-semibold text-navy hover:bg-gold-light"><T>Ask Tony about your area</T></Link><a href={site.whatsapp} className="rounded border border-navy px-7 py-3.5 font-semibold text-navy hover:bg-navy hover:text-white"><T>WhatsApp Tony</T></a></div>
      </section>
    </>
  );
}
