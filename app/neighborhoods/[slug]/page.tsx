import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import LeadForm from "@/components/LeadForm";
import ListingCard from "@/components/ListingCard";
import PageHero from "@/components/PageHero";
import { getListings } from "@/lib/listings";
import { neighborhoods } from "@/lib/neighborhoods";
import { T } from "@/lib/i18n";
import { pageMeta, breadcrumbs } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export async function generateStaticParams() {
  return Object.keys(neighborhoods).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/neighborhoods/[slug]">) {
  const { slug } = await params;
  const n = neighborhoods[slug];
  if (!n) return {};
  return pageMeta({ title: `${n.name} Real Estate: Homes & Condos for Sale in ${n.name}, FL`, description: `${n.blurb} Browse homes, condos and new developments in ${n.name}, ${n.county} County, Florida with Tony Fakiri.`.slice(0, 160), path: `/neighborhoods/${slug}`, image: n.image });
}

async function Neighborhood({ params }: PageProps<"/neighborhoods/[slug]">) {
  const { slug } = await params;
  const n = neighborhoods[slug];
  if (!n) notFound();
  const here = (await getListings()).filter((l) => l.city === n.name);
  return (
    <>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Neighborhoods", "/neighborhoods"], [n.name, `/neighborhoods/${slug}`]])} />
      <PageHero eyebrow="Neighborhood guide" title={n.name} image={n.image}>{n.blurb}</PageHero>
      <section className="mx-auto max-w-7xl px-5 py-16">
        <h2 className="text-3xl text-navy">Why {n.name}</h2>
        <ul className="mt-5 grid gap-3 md:grid-cols-3">{n.why.map((w) => <li key={w} className="rounded-lg bg-silver p-5 text-navy"><span className="mr-2 text-gold-dark">✓</span>{w}</li>)}</ul>
        {n.guide && (
          <div className="mt-14 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {n.guide.map(([h, p]) => <div key={h}><h3 className="text-xl text-navy">{h}</h3><p className="mt-2 text-navy/75">{p}</p></div>)}
          </div>
        )}
        <h2 className="mt-16 text-3xl text-navy">Properties in {n.name}</h2>
        {here.length ? (
          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">{here.map((l) => <ListingCard key={l.id} l={l} />)}</div>
        ) : (
          <p className="mt-4 text-navy/70"><T>No public listings here right now. Ask Tony about off-market and upcoming properties.</T></p>
        )}
        <p className="mt-8"><Link href={`/listings?city=${encodeURIComponent(n.name)}`} className="font-semibold text-gold-dark hover:underline">Search all homes in {n.name} →</Link></p>
      </section>
      <section className="bg-silver py-16"><div className="mx-auto max-w-3xl px-5"><h2 className="mb-6 text-center text-3xl text-navy">Interested in {n.name}?</h2><LeadForm /></div></section>
    </>
  );
}

// `params` is request data: reading it inside Suspense lets pages added later in the admin render on demand.
export default function Page(props: PageProps<"/neighborhoods/[slug]">) {
  return <Suspense fallback={<div className="min-h-[70vh]" />}><Neighborhood {...props} /></Suspense>;
}
