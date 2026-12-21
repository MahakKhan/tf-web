import Image from "next/image";
import { BLUR } from "@/lib/blur";
import LeadForm from "@/components/LeadForm";
import MortgageCalculator from "@/components/MortgageCalculator";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";
import { T } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Mortgage & Financing for Florida Home Buyers", description: "Conventional, jumbo, foreign-national and investor loan options for South Florida buyers, plus a mortgage payment calculator.", path: "/financing" });

const options = [
  ["Conventional", "The standard route for many primary homes and second homes, with down payments that vary by loan and property."],
  ["FHA", "Government-insured loans with lower down payments (as low as 3.5% for qualified buyers) and more flexible credit guidelines. Condos must be in an FHA-approved building."],
  ["VA", "For eligible veterans, active-duty service members and surviving spouses, often with no down payment and no monthly mortgage insurance. A VA Certificate of Eligibility is required."],
  ["Jumbo", "For loan amounts above conforming limits, common in luxury purchases. Lenders usually look for stronger credit and reserves."],
  ["Foreign-national", "Programs for buyers who live outside the U.S. and may not have a U.S. credit history. Down payments are typically larger."],
  ["DSCR Loans", "Investor loans qualified on the property's rental income (debt service coverage ratio) rather than your personal income. Popular for rentals and short-term rentals."],
  ["Cash", "Many buyers in South Florida pay cash, which can simplify negotiations and speed up closing."],
  ["New Construction Deposit Structure", "Deposits are paid in stages while the building is built. Plan how you will fund the balance at completion."],
];

export default function Financing() {
  return (
    <>
      <PageHero eyebrow="Mortgage guidance" title="Financing Your South Florida Home" image="/site/hero-bay-view.jpg">
        <T>Understand your options before you shop. With a background in finance and mortgage operations, Tony explains the numbers and introduces you to trusted lenders.</T>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-navy"><T>Loan types</T></p>
        <h2 className="mt-3 text-center text-4xl text-navy"><T>Common ways to buy</T></h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {options.map(([t, d]) => <div key={t} className="rounded-lg border border-silver-dark p-7 shadow-sm"><h3 className="text-2xl text-navy">{t}</h3><p className="mt-3 text-sm text-navy/75">{d}</p></div>)}
        </div>
      </section>

      <section className="bg-silver py-20">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="text-center text-4xl text-navy"><T>Estimate your monthly payment</T></h2>
          <div className="mt-10 rounded-lg bg-white p-6 shadow-sm md:p-10"><MortgageCalculator /></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="text-center text-4xl text-navy"><T>The path to approval</T></h2>
        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {[["1", "Plan", "Set a realistic budget and down payment."], ["2", "Get pre-approved", "A lender reviews your finances so you can shop with confidence."], ["3", "Make an offer", "Tony structures the offer around your financing."], ["4", "Close", "Appraisal, underwriting and closing coordinated to the finish."]].map(([n, t, d]) => (
            <div key={n} className="text-center"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy font-display text-2xl text-white">{n}</div><h3 className="mt-4 text-xl text-navy">{t}</h3><p className="mt-1 text-sm text-navy/70">{d}</p></div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-deep py-20 text-white"><Image src="/site/hero-aerial-2.jpg" alt="" fill sizes="100vw" className="object-cover" placeholder="blur" blurDataURL={BLUR} loading="eager" /><div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy/65 to-navy-deep/85" />
        <div className="relative mx-auto max-w-3xl px-5">
          <div className="text-center"><h2 className="text-4xl"><T>Talk through your options</T></h2><p className="mb-8 mt-3 text-white/75"><T>Tell Tony your plans and he will point you to the right lender and loan type.</T></p></div>
          <div className="rounded-lg bg-navy-soft p-6 md:p-8"><LeadForm dark /></div>
          <p className="mt-6 text-center text-sm"><a href={site.whatsapp} className="text-navy hover:underline"><T>Message Tony on WhatsApp</T></a></p>
          <p className="mt-6 text-center text-xs text-white/50"><T>Tony is a real estate advisor, not a lender. This page is general information, not financial advice. Terms depend on the lender and your situation.</T></p>
        </div>
      </section>
    </>
  );
}
