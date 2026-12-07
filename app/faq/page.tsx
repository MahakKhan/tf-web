import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import { T } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export const metadata = pageMeta({ title: "Real Estate FAQ for Buyers & Sellers in South Florida", description: "Straight answers on buying pre-construction, international purchases, down payments, pricing your home and working with Tony Fakiri.", path: "/faq" });

// DRAFT answers: general South Florida guidance. Tony should review before launch.
const groups = [
  { title: "Buying", items: [
    ["How does buying pre-construction work?", "You reserve a unit with a deposit, sign a purchase contract, and pay further deposits on a schedule until completion, when the balance is due at closing. Terms vary by developer, so I walk you through each project’s schedule and risks before you commit."],
    ["Can international buyers purchase in Florida?", "Yes. There are no citizenship requirements to buy property in Florida. Financing and tax treatment differ for non-residents, so it’s worth planning with a lender and tax adviser early."],
    ["How much do I need for a down payment?", "It depends on the loan and property type. Many conventional loans start around 5–20%, while condos and pre-construction often require more. I can connect you with trusted lenders for exact numbers."],
  ]},
  { title: "Selling", items: [
    ["How do you price my home?", "I use recent comparable sales, current competition and market trends to set a price that attracts serious buyers without leaving money on the table. Ask for a free home valuation."],
    ["How long does it take to sell?", "It varies with price, condition and area. Well-priced homes in good locations can sell in weeks, while luxury and unique properties can take longer. I’ll give you a realistic timeline up front."],
  ]},
  { title: "Working with Tony", items: [
    ["Do you work in Spanish?", "Yes, service is available in English and Spanish."],
    ["Which areas do you cover?", "Miami, Broward and Palm Beach counties, including Miami Beach, Aventura, Sunny Isles Beach, Weston, Bay Harbor Islands and Pompano Beach."],
    ["How much does it cost to work with you?", "Commission and fees depend on the type of transaction and are agreed in writing before we start. There is no charge for an initial conversation or a home valuation."],
  ]},
];

export default function FAQ() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: groups.flatMap((g) => g.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))) };
  return (
    <>
      <JsonLd data={ld} />
      <PageHero eyebrow="Questions" title="Frequently Asked Questions" image="/site/hero-weston-exterior.jpg"><T>Straight answers on buying, selling and working together.</T></PageHero>
      <section className="mx-auto max-w-3xl px-5 py-20">
        {groups.map((g) => (
          <div key={g.title} className="mb-12">
            <h2 className="mb-4 text-3xl text-navy">{g.title}</h2>
            {g.items.map(([q, a]) => (
              <details key={q} className="group border-b border-silver-dark py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium text-navy">{q}<span className="ml-4 text-gold-dark transition group-open:rotate-45">+</span></summary>
                <p className="mt-3 text-navy/75">{a}</p>
              </details>
            ))}
          </div>
        ))}
      </section>
      <section className="bg-silver py-16"><div className="mx-auto max-w-3xl px-5"><h2 className="mb-6 text-center text-3xl text-navy"><T>Still have a question?</T></h2><LeadForm /></div></section>
    </>
  );
}
