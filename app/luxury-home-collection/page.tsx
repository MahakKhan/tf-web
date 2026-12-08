import Image from "next/image";
import { BLUR } from "@/lib/blur";
import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import ListingCard from "@/components/ListingCard";
import PageHero from "@/components/PageHero";
import { tagsFor } from "@/lib/developments";
import { getListings, hrefFor, isActive, isDevelopment, isFeatured, money } from "@/lib/listings";
import { T } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Luxury Homes for Sale in Miami & South Florida", description: "Hand-picked luxury homes, waterfront condos and branded residences across Miami, Weston, Aventura and Miami Beach, chosen personally by Tony Fakiri.", path: "/luxury-home-collection" });


const Heading = ({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) => (
  <div className="text-center"><p className="text-xs font-semibold uppercase tracking-[0.3em] text-navy">{eyebrow}</p><h2 className="mt-3 text-4xl text-navy md:text-5xl">{title}</h2><div className="mx-auto mt-4 h-px w-24 bg-navy" />{sub && <p className="mx-auto mt-4 max-w-2xl text-navy/70">{sub}</p>}</div>
);

export default async function Collection() {
  const all = (await getListings());
  const homes = all.filter((l) => isFeatured(l) && isActive(l));
  const branded = all.filter((l) => isDevelopment(l) && tagsFor(l).includes("Branded")).slice(0, 6);
  const [lead, ...rest] = homes;
  return (
    <>
      <PageHero eyebrow="Hand-picked" title="Luxury Home Collection" image="/site/hero-bay-view.jpg">
        <T>A curated selection of homes and residences across Miami, Weston, Aventura and Miami Beach, chosen personally by Tony.</T>
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 py-20">
        <Heading eyebrow="Featured" title="Homes ready to tour" sub="Move-in-ready homes and waterfront residences." />
        {lead && (
          <Link href={hrefFor(lead)} className="group mt-12 grid overflow-hidden rounded-xl bg-navy text-white shadow-xl md:grid-cols-5">
            <div className="relative min-h-72 md:col-span-3">{lead.image && <Image src={lead.image} alt={lead.title} fill sizes="60vw" className="object-cover transition duration-500 group-hover:scale-105" />}<span className="absolute left-5 top-5 rounded bg-white px-3 py-1 text-xs font-semibold text-navy"><T>Featured</T></span></div>
            <div className="flex flex-col justify-center p-8 md:col-span-2 md:p-10"><p className="text-sm uppercase tracking-widest text-white">{lead.city} · {lead.type}</p><h3 className="mt-2 text-3xl">{lead.title}</h3><p className="mt-3 text-xl text-white">{money(lead.price)}</p><p className="mt-4 line-clamp-4 text-sm text-white/75">{lead.description}</p><span className="mt-6 font-semibold text-white"><T>View listing →</T></span></div>
          </Link>
        )}
        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">{rest.map((l) => <ListingCard key={l.id} l={l} />)}</div>
      </section>
      <section className="bg-silver py-20">
        <div className="mx-auto max-w-7xl px-5">
          <Heading eyebrow="Pre-construction" title="Branded residences" sub="Hotel- and designer-branded towers with resort-style amenities." />
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">{branded.map((l) => <ListingCard key={l.id} l={l} />)}</div>
          <p className="mt-10 text-center"><Link href="/developments" className="font-semibold text-navy hover:underline"><T>See all developments →</T></Link></p>
        </div>
      </section>
      <section className="relative overflow-hidden bg-navy-deep py-20 text-white"><Image src="/site/hero-bay-view.jpg" alt="" fill sizes="100vw" className="object-cover" placeholder="blur" blurDataURL={BLUR} loading="eager" /><div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy/65 to-navy-deep/85" /><div className="relative mx-auto max-w-3xl px-5"><div className="text-center"><h2 className="text-4xl"><T>Looking for something specific?</T></h2><p className="mb-8 mt-3 text-white/75">Tell Tony your budget, area and timeline. He&rsquo;ll send a private shortlist, including off-market options.</p></div><div className="rounded-lg bg-navy-soft p-6 md:p-8"><LeadForm dark /></div></div></section>
    </>
  );
}
