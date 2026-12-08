import Image from "next/image";
import { BLUR } from "@/lib/blur";
import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import PageHero from "@/components/PageHero";
import { getGuides, getLocalNews } from "@/lib/posts";
import { T } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "South Florida Real Estate News & Market Guides", description: "Local news on new developments, openings and neighborhood changes in Miami, Broward and Palm Beach, plus plain-language guides for buyers and sellers.", path: "/news" });

export default async function News() {
  const localNews = (await getLocalNews()), guides = (await getGuides());
  return (
    <>
      <PageHero eyebrow="Insights" title="News & Market Guides" image="/site/hero-boardwalk.jpg"><T>Plain-language guides for buying, selling and investing in South Florida.</T></PageHero>
      <section className="mx-auto max-w-7xl px-5 pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-navy"><T>Local news</T> · November 2026</p>
        <h2 className="mt-2 text-3xl text-navy md:text-4xl"><T>What&rsquo;s new locally</T></h2>
        <p className="mt-2 max-w-2xl text-navy/70"><T>What is opening, breaking ground and changing around South Florida this month.</T></p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {localNews.map((a) => (
            <Link key={a.slug} href={`/news/${a.slug}`} className="group overflow-hidden rounded-lg border border-silver-dark bg-white shadow-sm transition hover:shadow-xl">
              <div className="relative aspect-[16/9] bg-silver"><Image src={a.image} alt="" fill sizes="33vw" className="object-cover transition duration-500 group-hover:scale-105" /></div>
              <div className="p-5"><p className="text-xs uppercase tracking-widest text-navy">{a.city} · {a.date}</p><h3 className="mt-2 text-lg leading-snug text-navy">{a.title}</h3><p className="mt-2 text-sm text-navy/70">{a.excerpt}</p></div>
            </Link>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16">
        <h2 className="mb-8 text-3xl text-navy md:text-4xl"><T>Market guides</T></h2>
        <div className="grid gap-8 md:grid-cols-2">
          {guides.map((a) => (
            <Link key={a.slug} href={`/news/${a.slug}`} className="group overflow-hidden rounded-lg border border-silver-dark bg-white shadow-sm transition hover:shadow-xl">
              <div className="relative aspect-[16/9] bg-silver"><Image src={a.image} alt="" fill sizes="50vw" className="object-cover transition duration-500 group-hover:scale-105" /></div>
              <div className="p-6"><p className="text-xs uppercase tracking-widest text-navy">Guide · {a.read}</p><h2 className="mt-2 text-2xl text-navy">{a.title}</h2><p className="mt-2 text-sm text-navy/70">{a.excerpt}</p><span className="mt-4 inline-block text-sm font-semibold text-navy"><T>Read guide →</T></span></div>
            </Link>
          ))}
        </div>
        <div className="mt-14 rounded-lg bg-silver p-8"><h2 className="text-2xl text-navy">Press &amp; media</h2><p className="mt-2 text-navy/70"><T>For interviews, quotes or press enquiries, contact Tony directly on WhatsApp or by phone.</T></p></div>
      </section>
      <section className="relative overflow-hidden bg-navy-deep py-16 text-white"><Image src="/site/hero-aerial-2.jpg" alt="" fill sizes="100vw" className="object-cover" placeholder="blur" blurDataURL={BLUR} loading="eager" /><div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy/65 to-navy-deep/85" /><div className="relative mx-auto max-w-2xl px-5 text-center"><h2 className="text-3xl"><T>Be the first to know</T></h2><p className="mb-6 mt-2 text-white/75"><T>New listings, launches and market updates from Tony.</T></p><NewsletterForm dark /></div></section>
    </>
  );
}
