import { bridge, buildFilter, toItem } from "@/lib/bridge";
import { MlsHeart } from "@/components/Heart";
import MarketReport from "@/components/MarketReport";
import { getPosts } from "@/lib/posts";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import LeadForm from "@/components/LeadForm";
import ListingCard from "@/components/ListingCard";
import PageHero from "@/components/PageHero";
import { getListings, isActive } from "@/lib/listings";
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
  const here = (await getListings()).filter((l) => l.city === n.name && isActive(l));
  const news = (await getPosts()).filter((p) => p.title.includes(n.name)).slice(0, 3);
  return (
    <>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Neighborhoods", "/neighborhoods"], [n.name, `/neighborhoods/${slug}`]])} />
      <PageHero eyebrow="Neighborhood guide" title={n.name} image={n.image}>{n.blurb}</PageHero>
      <section className="mx-auto max-w-7xl px-5 py-16">
        <h2 className="text-3xl text-navy">Why {n.name}</h2>
        <ul className="mt-5 grid gap-3 md:grid-cols-3">{n.why.map((w) => <li key={w} className="rounded-lg bg-silver p-5 text-navy"><span className="mr-2 text-navy">✓</span>{w}</li>)}</ul>
        {n.guide && (
          <div className="mt-14 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {n.guide.map(([h, p]) => <div key={h}><h3 className="text-xl text-navy">{h}</h3><p className="mt-2 text-navy/75">{p}</p></div>)}
          </div>
        )}
        {here.length > 0 && (<>
          <h2 className="mt-16 text-3xl text-navy">Tony&rsquo;s listings in {n.name}</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">{here.map((l) => <ListingCard key={l.id} l={l} />)}</div>
        </>)}
        <div id="market-report" className="mt-16 scroll-mt-28">
          <h2 className="text-3xl text-navy">What&rsquo;s new in {n.name}</h2>
          <Suspense fallback={<p className="mt-6 text-navy/60">Loading market report…</p>}><MarketReport term={SEARCH_AS[n.name] || n.name} /></Suspense>
          {news.length > 0 && (
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {news.map((p) => <li key={p.slug}><Link href={`/news/${p.slug}`} className="block h-full rounded-lg border border-silver-dark p-5 font-semibold text-navy hover:shadow-md">{p.title}</Link></li>)}
            </ul>
          )}
        </div>
        <h2 className="mt-16 text-3xl text-navy">Homes for sale in {n.name}</h2>
        <Suspense fallback={<p className="mt-6 text-navy/60">Loading homes…</p>}><MlsHomes name={n.name} /></Suspense>
      </section>
      <section className="bg-silver py-16"><div className="mx-auto max-w-3xl px-5"><h2 className="mb-6 text-center text-3xl text-navy">Interested in {n.name}?</h2><LeadForm /></div></section>
    </>
  );
}

const SEARCH_AS: Record<string, string> = { Brickell: "33131", Wynwood: "33127", "Coconut Grove": "33133", "Las Olas": "Las Olas", Edgewater: "Edgewater" };
async function MlsHomes({ name }: { name: string }) {
  const term = SEARCH_AS[name] || name;
  let items: ReturnType<typeof toItem>[] = [];
  try {
    const j = await bridge("Property", { $filter: buildFilter(term, "buy"), $top: "6", $orderby: "ModificationTimestamp desc", $select: "ListingKey,ListingId,ListPrice,BedroomsTotal,BathroomsTotalInteger,BathroomsFull,LivingArea,BuildingAreaTotal,UnparsedAddress,City,PostalCode,PropertyType,PropertySubType,StandardStatus,Latitude,Longitude,ListOfficeName,Media" });
    items = (j.value || []).map(toItem);
  } catch {}
  return (
    <>
      {items.length > 0 && (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((i) => (
            <div key={i.id} className="relative">
            <Link href={`/listings/mls/${i.id}`} className="group block h-full overflow-hidden rounded-lg border border-silver-dark bg-white shadow-sm transition hover:shadow-lg">
              <div className="aspect-[4/3] bg-silver">{/* eslint-disable-next-line @next/next/no-img-element */}{i.photo && <img src={i.photo} alt={i.address} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />}</div>
              <div className="p-4"><p className="text-xl font-semibold text-navy">{i.price ? "$" + i.price.toLocaleString("en-US") : "Contact for price"}</p>
                <p className="mt-1 text-sm text-navy/75">{[i.beds != null && `${i.beds} bd`, i.baths != null && `${i.baths} ba`, i.sqft && `${i.sqft.toLocaleString("en-US")} sqft`].filter(Boolean).join(" · ")}</p>
                <p className="mt-1 text-sm text-navy">{i.address}</p>
                <p className="mt-2 text-[11px] text-navy/50">{i.office ? `Listing courtesy of ${i.office}` : ""}</p></div>
            </Link>
            <MlsHeart home={i} />
            </div>
          ))}
        </div>
      )}
      <p className="mt-8"><Link href={`/listings?status=For+Sale&q=${encodeURIComponent(term)}`} className="font-semibold text-navy hover:underline">Search all homes in {name} →</Link></p>
    </>
  );
}

// `params` is request data: reading it inside Suspense lets pages added later in the admin render on demand.
export default function Page(props: PageProps<"/neighborhoods/[slug]">) {
  return <Suspense fallback={<div className="min-h-[70vh]" />}><Neighborhood {...props} /></Suspense>;
}
