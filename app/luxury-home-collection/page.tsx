import { Suspense } from "react";
import MlsCards from "@/components/MlsCards";
import { bridge, buildFilter, toItem, ITEM_FIELDS } from "@/lib/bridge";
import Image from "next/image";
import { BLUR } from "@/lib/blur";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import ListingCard from "@/components/ListingCard";
import PageHero from "@/components/PageHero";
import { tagsFor } from "@/lib/developments";
import { getListings, isDevelopment } from "@/lib/listings";
import { T } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Luxury Homes for Sale in Miami & South Florida", description: "Multi-million dollar waterfront mansions, high-end waterfront condos and branded residences across South Florida.", path: "/luxury-home-collection" });


const loading = <p className="mt-10 text-center text-navy/60">Loading homes…</p>;

async function LuxuryHomes({ type, min }: { type: "house" | "condo"; min: number }) {
  let items: ReturnType<typeof toItem>[] = [];
  try {
    const j = await bridge("Property", { $filter: buildFilter("", "buy", { types: [type], minPrice: min, waterfront: true }), $top: "9", $orderby: "ModificationTimestamp desc", $select: ITEM_FIELDS });
    items = (j.value || []).map(toItem);
  } catch {}
  return (
    <>
      {items.length ? <MlsCards items={items} /> : <p className="mt-10 text-center text-navy/70">These homes could not load right now. <Link href="/contact" className="font-semibold underline">Ask Tony for a private list</Link>.</p>}
      <p className="mt-10 text-center"><Link href={`/listings?status=For+Sale&types=${type}&minPrice=${min}&waterfront=1`} className="font-semibold text-navy hover:underline">See all →</Link></p>
    </>
  );
}

const Heading = ({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) => (
  <div className="text-center"><p className="text-xs font-semibold uppercase tracking-[0.3em] text-navy">{eyebrow}</p><h2 className="mt-3 text-4xl text-navy md:text-5xl">{title}</h2><div className="mx-auto mt-4 h-px w-24 bg-navy" />{sub && <p className="mx-auto mt-4 max-w-2xl text-navy/70">{sub}</p>}</div>
);

export default async function Collection() {
  const all = (await getListings());
  const branded = all.filter((l) => isDevelopment(l) && tagsFor(l).includes("Branded")).slice(0, 6);
  return (
    <>
      <PageHero eyebrow="Hand-picked" title="Luxury Home Collection" image="/site/hero-bay-view.jpg">
        <T>Waterfront mansions and high-end condos on the water across South Florida.</T>
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 py-20">
        <Heading eyebrow="$3M and up" title="Waterfront mansions" sub="Multi-million dollar single-family homes on the water." />
        <Suspense fallback={loading}><LuxuryHomes type="house" min={3000000} /></Suspense>
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-20">
        <Heading eyebrow="$2M and up" title="Waterfront condos" sub="High-end residences on the ocean, bay and Intracoastal." />
        <Suspense fallback={loading}><LuxuryHomes type="condo" min={2000000} /></Suspense>
      </section>
      <section className="bg-silver py-20">
        <div className="mx-auto max-w-7xl px-5">
          <Heading eyebrow="New Construction" title="Branded residences" sub="Hotel- and designer-branded towers with resort-style amenities." />
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">{branded.map((l) => <ListingCard key={l.id} l={l} />)}</div>
          <p className="mt-10 text-center"><Link href="/developments" className="font-semibold text-navy hover:underline"><T>See all developments →</T></Link></p>
        </div>
      </section>
      <section className="relative overflow-hidden bg-navy-deep py-20 text-white"><Image src="/site/hero-bay-view.jpg" alt="" fill sizes="100vw" className="object-cover" placeholder="blur" blurDataURL={BLUR} loading="eager" /><div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy/65 to-navy-deep/85" /><div className="relative mx-auto max-w-3xl px-5"><div className="text-center"><h2 className="text-4xl"><T>Looking for something specific?</T></h2><p className="mb-8 mt-3 text-white/75">Tell Tony your budget, area and timeline. He&rsquo;ll send a private shortlist, including off-market options.</p></div><div className="rounded-lg bg-navy-soft p-6 md:p-8"><LeadForm dark /></div></div></section>
    </>
  );
}
