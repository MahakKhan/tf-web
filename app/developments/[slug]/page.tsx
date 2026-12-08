import { Suspense } from "react";
import Image from "next/image";
import { BLUR } from "@/lib/blur";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import LeadForm from "@/components/LeadForm";
import { tagsFor } from "@/lib/developments";
import { getListing, getListings, hrefFor, isDevelopment } from "@/lib/listings";
import { site } from "@/lib/site";
import { T } from "@/lib/i18n";
import { pageMeta, breadcrumbs, abs, SITE_NAME } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export async function generateStaticParams() {
  return (await getListings()).filter(isDevelopment).map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/developments/[slug]">) {
  const { slug } = await params;
  const l = (await getListing(slug));
  if (!l) return {};
  const d = l.description && !/is one of the new developments featured by/i.test(l.description) ? l.description.replace(/\s+/g, " ").slice(0, 158) : `${l.title}${l.city ? ` in ${l.city}, Florida` : ""}: pre-construction and new-development condos. Request floor plans, pricing and early access from Tony Fakiri.`;
  return pageMeta({ title: `${l.title}${l.city ? `, ${l.city} FL` : ""}: New Development Condos`, description: d, path: hrefFor(l), image: l.image });
}

const placeholder = /is one of the new developments featured by/i;

async function Project({ params }: PageProps<"/developments/[slug]">) {
  const { slug } = await params;
  const l = (await getListing(slug));
  if (!l || !isDevelopment(l)) notFound();
  const tags = tagsFor(l);
  const where = l.city || "South Florida";
  const real = !placeholder.test(l.description);
  const ld = breadcrumbs([["Home", "/"], ["New Developments", "/developments"], [l.title, hrefFor(l)]]);
  const intro = real ? l.description : `${l.title} is a pre-construction residential development in ${where}. Tony can share current pricing, floor plans, deposit structure and availability, including units not yet released to the public.`;
  const images = (l.gallery.length ? l.gallery : [l.image]).filter((x): x is string => !!x);
  const others = (await getListings()).filter((x) => isDevelopment(x) && x.id !== l.id && tagsFor(x).some((t) => tags.includes(t))).slice(0, 3);

  return (
    <>
      <JsonLd data={ld} />
      <section className="relative bg-navy text-white">
        {l.image && <Image src={l.image} alt="" fill priority sizes="100vw" className="object-cover opacity-40" placeholder="blur" blurDataURL={BLUR} />}
        <div className="relative mx-auto max-w-7xl px-5 py-24">
          <nav className="text-xs text-white/70"><Link href="/developments" className="hover:text-navy hover:underline"><T>New Developments</T></Link> › {l.title}</nav>
          <div className="mt-4 flex flex-wrap gap-2">{tags.map((t) => <span key={t} className="rounded bg-navy px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">{t}</span>)}<span className="rounded bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider"><T>Pre-construction</T></span></div>
          <h1 className="mt-4 max-w-3xl text-4xl md:text-6xl">{l.title}</h1>
          <p className="mt-3 text-lg text-white/80">{where}</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-3">
        <div className="space-y-12 lg:col-span-2">
          <section>
            <h2 className="text-3xl text-navy"><T>Overview</T></h2>
            <p className="mt-4 leading-relaxed text-navy/80">{intro}</p>
            <dl className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {[["Location", where], ["Property type", "Condo residences"], ["Stage", "Pre-construction / new development"], ["Pricing", "Contact for pricing"]].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-silver-dark py-3 text-sm"><dt className="font-semibold text-navy">{k}</dt><dd className="text-navy/75">{v}</dd></div>
              ))}
            </dl>
          </section>

          {images.length > 1 && <section><h2 className="mb-4 text-3xl text-navy"><T>Gallery</T></h2><Gallery images={images} title={l.title} /></section>}

          <section>
            <h2 className="text-3xl text-navy"><T>Buying pre-construction with Tony</T></h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {[["1", "Reserve", "Get the current price list and floor plans, then choose a residence and reserve it."], ["2", "Contract & deposits", "Review the purchase contract and deposit schedule with Tony before you sign."], ["3", "Completion", "Stay updated through construction until closing and handover."]].map(([n, t, d]) => (
                <div key={n} className="rounded-lg border border-silver-dark p-5"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy font-display text-white">{n}</div><h3 className="mt-3 text-lg text-navy">{t}</h3><p className="mt-1 text-sm text-navy/70">{d}</p></div>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-lg border border-silver-dark bg-white p-6 shadow-md" id="enquiry">
            <h2 className="text-2xl text-navy">Request pricing &amp; floor plans</h2>
            <p className="mb-5 mt-2 text-sm text-navy/70"><T>Tony replies personally, usually within the hour.</T></p>
            <LeadForm interest="Invest in pre-construction" button="Request information" />
            <a href={site.whatsapp} className="mt-4 block text-center text-sm font-semibold text-navy hover:underline"><T>Or message Tony on WhatsApp</T></a>
          </div>
        </aside>
      </div>

      {others.length > 0 && (
        <section className="bg-silver py-16">
          <div className="mx-auto max-w-7xl px-5">
            <h2 className="text-3xl text-navy">More {tags[0].toLowerCase()} projects</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {others.map((o) => (
                <Link key={o.id} href={`/developments/${o.slug}`} className="group overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-xl">
                  <div className="relative aspect-[4/3]">{o.image && <Image src={o.image} alt={o.title} fill sizes="33vw" className="object-cover transition duration-500 group-hover:scale-105" placeholder="blur" blurDataURL={BLUR} loading="eager" />}</div>
                  <div className="p-4"><h3 className="text-lg text-navy">{o.title}</h3><p className="text-sm text-navy/60">{o.city || "South Florida"}</p></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

// `params` is request data: reading it inside Suspense lets pages added later in the admin render on demand.
export default function Page(props: PageProps<"/developments/[slug]">) {
  return <Suspense fallback={<div className="min-h-[70vh]" />}><Project {...props} /></Suspense>;
}
