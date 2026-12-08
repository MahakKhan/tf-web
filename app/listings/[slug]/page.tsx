import { Suspense } from "react";
import Image from "next/image";
import { BLUR } from "@/lib/blur";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import EnquiryForm from "@/components/EnquiryForm";
import Gallery from "@/components/Gallery";
import MortgageCalculator from "@/components/MortgageCalculator";
import NearbyMap from "@/components/NearbyMap";
import ListingCard from "@/components/ListingCard";
import TourForm from "@/components/TourForm";
import { getListing, getListings, hrefFor, isActive, isDevelopment, isFeatured, money } from "@/lib/listings";
import { highlights, mlsUrls, videos } from "@/lib/listingExtras";
import { site } from "@/lib/site";
import { social } from "@/lib/social";
import { T } from "@/lib/i18n";
import { pageMeta, breadcrumbs, abs, SITE_NAME } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export async function generateStaticParams() {
  return (await getListings()).map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/listings/[slug]">) {
  const { slug } = await params;
  const l = (await getListing(slug));
  if (!l) return {};
  const where = [l.address, l.city].filter(Boolean).join(", ");
  return pageMeta({ noindex: !isActive(l), title: `${l.title}${l.city && !l.title.includes(l.city) ? `, ${l.city}` : ""}, FL${l.price && isActive(l) ? ` · ${money(l.price)}` : ""}`, description: scrub(l.description || `${l.title} in ${where}, Florida. Listed by Tony Fakiri.`, isActive(l)).replace(/\s+/g, " ").slice(0, 158), path: hrefFor(l), image: l.image });
}

/** Off-market homes must not advertise a price: strip "· $699,900" style figures from copy. */
const scrub = (s: string, active: boolean) => (active ? s : s.replace(/\s*·?\s*\$[\d,]+(?:\.\d+)?/g, ""));

const Card = ({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) => (
  <section id={id} className="rounded-lg border border-silver-dark bg-white p-6 shadow-sm md:p-8">
    <h2 className="mb-5 border-b border-silver-dark pb-3 text-xl text-navy">{title}</h2>
    {children}
  </section>
);
const Row = ({ k, v }: { k: string; v: string }) => (
  <div className="flex justify-between gap-4 border-b border-silver py-2.5 text-sm"><dt className="font-semibold text-navy">{k}</dt><dd className="text-right text-navy/75">{v}</dd></div>
);

async function ListingPage({ params }: PageProps<"/listings/[slug]">) {
  const { slug } = await params;
  const l = (await getListing(slug));
  if (!l) notFound();
  if (isDevelopment(l)) redirect(hrefFor(l));
  const listings = (await getListings());
  const homes = listings.filter((x) => !isDevelopment(x) && (isActive(x) || x.id === l.id));
  const hi = homes.indexOf(l);
  const prev = homes[(hi + homes.length - 1) % homes.length];
  const next = homes[(hi + 1) % homes.length];
  const similar = listings.filter((x) => isActive(x) && x.id !== l.id && (x.city === l.city || isFeatured(x) === isFeatured(l))).slice(0, 3);
  const images = (l.gallery.length ? l.gallery : [l.image]).filter((x): x is string => !!x);
  const mapQ = encodeURIComponent(`${l.title}${l.title.includes(l.city) ? "" : ", " + l.city}, FL`);
  const facts: [string, string | null][] = [
    ["Property type", l.type], ["Bedrooms", l.beds], ["Bathrooms", l.baths],
    ["Size", l.size ? `${Number(l.size).toLocaleString("en-US")} sqft` : null], ["Land area", l.land ? `${Number(l.land).toLocaleString("en-US")} sqft` : null],
  ];
  const shownFacts = facts.filter((f): f is [string, string] => !!f[1]);
  // First dollar figure in the detail ("$17,170 (2025)" -> 17170); never glue the year onto it.
  const num = (k: string) => { const m = (l.details?.find(([x]) => x === k)?.[1] || "").match(/\d[\d,]*(?:\.\d+)?/); return m ? Math.round(Number(m[0].replace(/,/g, ""))) : 0; };
  const hoa = num("HOA"), tax = num("Taxes");
  const active = isActive(l);
  const hl = highlights(l);
  const video = l.video || videos[l.slug], mlsUrl = l.mlsUrl || mlsUrls[l.slug];
  const mlsAsk = `https://wa.me/19545914770?text=${encodeURIComponent(`Hi Tony, please send me the MLS sheet for ${l.title}${l.mls ? " (MLS #" + l.mls + ")" : ""}.`)}`;
  const paragraphs = (l.paragraphs?.length ? l.paragraphs : [l.description]).filter((p) => !/whatsapp/i.test(p));

  const priceNum = l.price ? Number(l.price.replace(/[^0-9.]/g, "")) : 0;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "RealEstateListing", name: l.title, url: abs(hrefFor(l)), description: scrub(l.description || "", isActive(l)).replace(/\s+/g, " ").slice(0, 300), image: [l.image, ...l.gallery.slice(0, 5)].filter(Boolean).map((i) => abs(i as string)),
        about: { "@type": "Residence", name: l.title, address: { "@type": "PostalAddress", streetAddress: l.address || undefined, addressLocality: l.city || undefined, addressRegion: "FL", addressCountry: "US" } },
        ...(priceNum && isActive(l) ? { offers: { "@type": "Offer", price: priceNum, priceCurrency: "USD", availability: "https://schema.org/InStock", seller: { "@id": abs("/#agent") } } } : {}) },
      breadcrumbs([["Home", "/"], ["Listings", "/listings"], [l.title, hrefFor(l)]]),
    ],
  };
  return (
    <div className="bg-silver/60">
      <JsonLd data={ld} />
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-6">
        <nav className="text-xs text-navy/60"><Link href="/" className="hover:text-navy hover:underline"><T>Home</T></Link> › <Link href="/listings" className="hover:text-navy hover:underline">{l.type || "Listings"}</Link> › <span className="text-navy">{l.title}</span></nav>
        <h1 className="mt-4 text-3xl text-navy md:text-4xl">{l.title}</h1>
        <p className="mt-1 text-sm text-navy/65">{l.city ? `${l.city}, United States` : "South Florida, United States"}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="rounded bg-navy px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">{l.status}</span>
          {isFeatured(l) && <span className="rounded bg-navy px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white"><T>Featured Listing</T></span>}
          <span className="ml-auto flex flex-wrap items-center gap-3">
            {mlsUrl ? <a href={mlsUrl} target="_blank" rel="noopener noreferrer" className="rounded border border-navy px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white"><T>View on MLS</T></a>
              : l.mls ? <a href={mlsAsk} className="rounded border border-navy px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white"><T>Request MLS sheet</T></a> : null}
            <span className="text-2xl font-semibold text-navy">{active ? money(l.price) : l.status}</span>
          </span>
        </div>
        {!active && <p className="mt-4 rounded border border-navy bg-silver px-4 py-3 text-sm font-semibold text-navy"><T>This property is currently off the market and is not available for sale. Contact Tony to hear about similar homes.</T></p>}
        <div className="mt-6"><Gallery images={images} title={l.title} /></div>

        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-3">
          <div className="min-w-0 space-y-8 lg:col-span-2">
            <Card title="Overview">
              <div className="grid gap-6 md:grid-cols-2">
                <dl>{shownFacts.map(([k, v]) => <Row key={k} k={k} v={v} />)}{l.mls && <Row k="MLS #" v={l.mls} />}</dl>
                <div className="relative min-h-52 overflow-hidden rounded bg-silver">
                  <iframe title="Map" loading="lazy" className="absolute inset-0 h-full w-full border-0" src={`https://maps.google.com/maps?q=${mapQ}&output=embed`} />
                </div>
              </div>
            </Card>

            <Card title="Description">
              {l.headline && /·|MLS/.test(l.headline) && <p className="mb-4 rounded bg-silver/70 px-4 py-3 text-sm font-semibold text-navy">{scrub(l.headline, active)}</p>}
              <div className="space-y-4 text-navy/80">{paragraphs.map((p, k) => <p key={k}>{scrub(p, active)}</p>)}</div>
            </Card>

            <Card title="Highlights">
              <ul className="grid gap-3 sm:grid-cols-2">{hl.map((h) => <li key={h} className="flex gap-3 text-sm text-navy/85"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy/25 text-xs text-navy">✓</span>{h}</li>)}</ul>
            </Card>

            <Card title="Video tour">
              {video ? (
                <div className="relative aspect-video overflow-hidden rounded bg-navy"><iframe title={`${l.title} video`} loading="lazy" allowFullScreen className="absolute inset-0 h-full w-full border-0" src={`https://www.youtube-nocookie.com/embed/${video}`} /></div>
              ) : (
                <div className="flex flex-col items-start gap-4 rounded bg-silver/60 p-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-md text-sm text-navy/80"><T>Want to see it before you visit? Ask Tony for a private video walkthrough, or watch his latest tours on YouTube.</T></p>
                  <div className="flex shrink-0 flex-wrap gap-3">
                    <a href={`https://wa.me/19545914770?text=${encodeURIComponent(`Hi Tony, could you send me a video walkthrough of ${l.title}?`)}`} className="rounded bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-soft"><T>Request a video tour</T></a>
                    <a href={social[3].href} target="_blank" rel="noopener noreferrer" className="rounded border border-navy px-5 py-2.5 text-sm font-semibold text-navy hover:bg-navy hover:text-white"><T>Tony on YouTube</T></a>
                  </div>
                </div>
              )}
            </Card>

            <Card title="Details">
              <div className="mb-6 grid gap-x-10 rounded bg-silver/60 px-5 py-2 md:grid-cols-2">
                <dl>{l.mls && <Row k="Property ID" v={l.mls} />}<Row k="Price" v={active ? money(l.price) : l.status} />{l.land && <Row k="Land area" v={`${Number(l.land).toLocaleString("en-US")} sqft`} />}</dl>
                <dl><Row k="Property type" v={l.type || "—"} /><Row k="Property status" v={l.status} /></dl>
              </div>
              {!!l.details?.length && (<>
                <h3 className="mb-2 text-lg text-navy"><T>Additional details</T></h3>
                <dl className="grid gap-x-10 md:grid-cols-2">{l.details.map(([k, v]) => <Row key={k} k={k} v={v} />)}</dl>
              </>)}
            </Card>

            {active && <Card title="Mortgage calculator"><MortgageCalculator price={Number(l.price) || 1000000} hoa={hoa} tax={tax} /></Card>}

            <Card title="Neighborhood, schools & map"><NearbyMap place={`${l.title.includes(l.city) ? l.title : l.title + ", " + l.city}, FL`} /></Card>

            <Card title="Contact Information" id="enquiry">
              <div className="mb-5 flex items-center gap-4">
                <div className="relative h-16 w-16 overflow-hidden rounded-full"><Image src="/site/tony-portrait.jpg" alt="Tony Fakiri" fill sizes="64px" className="object-cover" placeholder="blur" blurDataURL={BLUR} loading="eager" /></div>
                <div><p className="font-semibold text-navy"><T>Tony Fakiri</T></p><p className="text-sm text-navy/65"><a href={`tel:${site.tel}`} className="hover:text-navy hover:underline">{site.phone}</a> · <a href={site.whatsapp} className="hover:text-navy hover:underline"><T>WhatsApp</T></a></p></div>
              </div>
              <h3 className="mb-3 text-lg text-navy"><T>Enquire about this property</T></h3>
              <EnquiryForm title={l.title} />
            </Card>

            <div className="flex justify-between gap-4 text-sm">
              <Link href={hrefFor(prev)} className="flex items-center gap-3 font-semibold text-navy hover:underline">{prev.image && <Image src={prev.image} alt="" width={56} height={40} className="h-10 w-14 rounded object-cover" placeholder="blur" blurDataURL={BLUR} loading="eager" />}‹ Prev</Link>
              <Link href={hrefFor(next)} className="flex items-center gap-3 font-semibold text-navy hover:underline">Next ›{next.image && <Image src={next.image} alt="" width={56} height={40} className="h-10 w-14 rounded object-cover" placeholder="blur" blurDataURL={BLUR} loading="eager" />}</Link>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-lg border border-silver-dark bg-white p-6 shadow-md">
              <h2 className="mb-4 text-xl text-navy"><T>Schedule a tour</T></h2>
              <TourForm title={l.title} />
              <a href={site.whatsapp} className="mt-4 block text-center text-sm font-semibold text-navy hover:underline"><T>Or message Tony on WhatsApp</T></a>
            </div>
          </aside>
        </div>

        {similar.length > 0 && (
          <section className="mt-16">
            <h2 className="text-3xl text-navy"><T>Similar listings</T></h2>
            <div className="mt-6 grid gap-8 md:grid-cols-3">{similar.map((x) => <ListingCard key={x.id} l={x} />)}</div>
          </section>
        )}
      </div>
    </div>
  );
}

// `params` is request data: reading it inside Suspense lets pages added later in the admin render on demand.
export default function Page(props: PageProps<"/listings/[slug]">) {
  return <Suspense fallback={<div className="min-h-[70vh]" />}><ListingPage {...props} /></Suspense>;
}
