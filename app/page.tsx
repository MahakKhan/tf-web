import Image from "next/image";
import { BLUR } from "@/lib/blur";
import Link from "next/link";
import DevTabs from "@/components/DevTabs";
import HeroSlider from "@/components/HeroSlider";
import LeadForm from "@/components/LeadForm";
import NewsletterForm from "@/components/NewsletterForm";
import MarketSnapshot from "@/components/MarketSnapshot";
import Testimonials from "@/components/Testimonials";
import { getLocalNews } from "@/lib/posts";
import { getListings, isActive, isDevelopment, money } from "@/lib/listings";
import { neighborhoods } from "@/lib/neighborhoods";
import { site } from "@/lib/site";
import { T, Opt } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Miami Real Estate Agent: Luxury Homes & New Condos in South Florida", description: "Tony Fakiri helps buyers, sellers and investors across Miami, Miami Beach, Aventura, Broward and Palm Beach find luxury homes, waterfront condos and pre-construction developments. English & Spanish.", path: "/" });

// Hero background photos (Tony's aerial shots).
const heroSlides = [
  { src: "/site/hero-aerial-3.jpg", name: "Sunny Isles Beach at sunrise" },
  { src: "/site/hero-aerial-2.jpg", name: "Sunny Isles Beach" },
  { src: "/site/hero-aerial-1.jpg", name: "Hollywood Beach" },
];
const cities = ["Miami", "Miami Beach", "Aventura", "Sunny Isles Beach", "Weston", "Bay Harbor Islands", "Pompano Beach"];
const tiles: [string, string, string][] = [
  ["miami", "Miami", "/site/cipriani-residences-miami-1-1.jpg"],
  ["miami-beach", "Miami Beach", "/site/hero-boardwalk.jpg"],
  ["aventura", "Aventura", "/site/williams-29.jpg"],
  ["sunny-isles-beach", "Sunny Isles Beach", "/site/st-regis-sunny-isles-1.jpg"],
  ["weston", "Weston", "/site/hero-weston-exterior.jpg"],
  ["bay-harbor-islands", "Bay Harbor Islands", "/site/cipriani-residences-miami-2-1.jpg"],
];
const Eyebrow = ({ children, light }: { children: React.ReactNode; light?: boolean }) => (
  <p className={`text-xs font-semibold uppercase tracking-[0.3em] ${light ? "text-white/80" : "text-navy"}`}>{children}</p>
);
const sel = "rounded border border-silver-dark bg-white px-3 py-3.5 text-sm text-navy";

export default async function Home() {
  const all = await getListings();
  const featured = all.filter((l) => !isDevelopment(l) && l.featured);
  const homes = (featured.length ? featured : all.filter((l) => !isDevelopment(l))).slice(0, 3);
  const devs = all.filter(isDevelopment);
  const localNews = (await getLocalNews());
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[640px] flex-col items-center justify-center bg-navy px-5 pb-8 pt-20 text-center text-white md:pb-28">
        <HeroSlider slides={heroSlides} />
        <div className="relative max-w-4xl">
          <Eyebrow light><T>Miami • Broward • Palm Beach</T></Eyebrow>
          <h1 className="mt-5 text-5xl leading-tight md:text-7xl">Miami&rsquo;s Luxury Real Estate Advisor</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/85">Pre-construction towers, waterfront homes and move-in-ready residences &mdash; guided personally by Tony Fakiri, in English and Spanish.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/developments" className="rounded bg-white px-7 py-3.5 font-semibold text-navy hover:bg-silver"><T>View New Developments</T></Link>
            <a href={site.whatsapp} className="rounded border border-white/60 px-7 py-3.5 font-semibold hover:bg-white hover:text-navy"><T>WhatsApp Tony</T></a>
          </div>
        </div>
        <form action="/listings" className="relative z-10 mx-auto mt-10 grid w-full max-w-6xl gap-3 rounded-lg bg-white p-4 text-left shadow-2xl md:absolute md:inset-x-5 md:bottom-0 md:mt-0 md:translate-y-1/2 md:grid-cols-6">
          <select name="status" className={sel}><Opt value="">Status</Opt><Opt>For Sale</Opt><Opt>For Rent</Opt></select>
          <select name="type" className={sel}><Opt value="">Type</Opt><Opt>Condo</Opt><Opt>Single Family Home</Opt><Opt>Apartment</Opt></select>
          <select name="city" className={sel}><Opt value="">All cities</Opt>{cities.map((c) => <option key={c}>{c}</option>)}</select>
          <select name="beds" className={sel}><Opt value="">Bedrooms</Opt>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+</option>)}</select>
          <select name="baths" className={sel}><Opt value="">Bathrooms</Opt>{[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}+</option>)}</select>
          <button className="rounded bg-navy px-5 py-3.5 font-semibold text-white hover:bg-navy-soft"><T>Search</T></button>
        </form>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-16 text-center md:pt-40">
        <Eyebrow><T>Featured</T></Eyebrow>
        <h2 className="mt-3 text-4xl text-navy md:text-5xl"><T>Featured Listings</T></h2>
        <p className="mx-auto mt-3 max-w-2xl text-navy/70"><T>Hand-picked homes and residences across Miami, Weston, Aventura and Miami Beach.</T></p>
        <div className="mt-12 flex flex-wrap justify-center gap-6 text-left">
          {homes.map((l) => (
            <Link key={l.id} href={`/listings/${l.slug}`} className="group relative block aspect-[3/4] w-full overflow-hidden rounded-lg bg-navy md:w-[calc((100%-3rem)/3)]">
              {l.image && <Image src={l.image} alt={l.title} fill sizes="33vw" className="object-cover transition duration-500 group-hover:scale-105" placeholder="blur" blurDataURL={BLUR} loading="eager" />}
              <span className="absolute left-4 top-4 rounded bg-navy px-3 py-1 text-xs font-semibold text-white">{isActive(l) ? <T>Featured</T> : <T>Off Market</T>}</span>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/60 to-transparent p-6 pt-24 text-white">
                <p className="text-sm text-white">{l.city} • {isActive(l) ? money(l.price) : l.status}</p>
                <h3 className="mt-1 text-2xl">{l.title.split(",")[0]}</h3>
                <span className="mt-3 inline-block text-sm font-semibold text-white"><T>View Listing →</T></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New developments */}
      <section className="bg-gradient-to-b from-white to-[#eef2f8] py-20">
        <div className="mx-auto max-w-7xl px-5 text-center">
          <Eyebrow><T>Explore</T></Eyebrow>
          <h2 className="mt-3 text-4xl text-navy md:text-5xl"><T>New Developments</T></h2>
          <p className="mx-auto mt-3 max-w-2xl text-navy/70"><T>Branded pre-construction towers and new residences across South Florida. Contact me for pricing and availability.</T></p>
          <DevTabs devs={devs} />
        </div>
      </section>

      {/* Market */}
      <section className="bg-gradient-to-b from-[#eef2f8] to-[#fbf6ea]"><div className="mx-auto max-w-7xl px-5 py-20 text-center">
        <Eyebrow><T>Market report</T></Eyebrow>
        <h2 className="mt-3 text-4xl text-navy md:text-5xl"><T>South Florida Market, Right Now</T></h2>
        <p className="mx-auto mb-12 mt-3 max-w-2xl text-navy/70"><T>Where prices are heading and how fast homes are selling in Miami-Dade, Broward and Palm Beach.</T></p>
        <MarketSnapshot />
        <Link href="/market" className="mt-8 inline-block text-sm font-semibold text-navy hover:underline"><T>See the full market report →</T></Link>
      </div></section>

      {/* Advisor */}
      <section className="bg-gradient-to-b from-[#fbf6ea] to-white"><div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg shadow-xl"><Image src="/site/tony-portrait.jpg" alt="Tony Fakiri" fill sizes="50vw" className="object-cover" placeholder="blur" blurDataURL={BLUR} loading="eager" /></div>
        <div>
          <Eyebrow><T>Meet your advisor</T></Eyebrow>
          <h2 className="mt-3 text-4xl text-navy md:text-5xl"><T>Tony Fakiri</T></h2>
          <p className="mt-5 text-navy/80">I help buyers, sellers and investors navigate South Florida real estate with clarity and confidence &mdash; from first conversation to closing day.</p>
          <p className="mt-4 text-navy/80"><T>Whether you are eyeing a branded pre-construction residence, a waterfront condo or a family home in Weston, you get one direct line to me, honest guidance and access to the projects that matter.</T></p>
          <ul className="mt-6 grid gap-2 text-navy sm:grid-cols-2">{["Branded pre-construction access", "English & Spanish service", "Buy, sell and rent guidance", "One direct line, no handoffs"].map((t) => <li key={t} className="flex gap-2"><span className="text-navy">✓</span>{t}</li>)}</ul>
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">{[["24+", "New developments"], ["3", "Counties served"], ["EN / ES", "Bilingual service"]].map(([a, b]) => <div key={b}><div className="font-display text-3xl text-navy">{a}</div><div className="text-xs uppercase tracking-wider text-navy/60">{b}</div></div>)}</div>
          <div className="mt-8 flex gap-3">
            <Link href="/about" className="rounded bg-navy px-6 py-3 font-semibold text-white hover:bg-navy-soft"><T>About Tony</T></Link>
            <a href={site.whatsapp} className="rounded border border-navy px-6 py-3 font-semibold text-navy hover:bg-navy hover:text-white"><T>WhatsApp Tony</T></a>
          </div>
        </div>
      </div></section>

      {/* Why */}
      <section className="bg-gradient-to-b from-white to-[#eef2f8] py-20">
        <div className="mx-auto max-w-7xl px-5 text-center">
          <Eyebrow><T>Why Work With Me</T></Eyebrow>
          <h2 className="mt-3 text-4xl text-navy md:text-5xl"><T>A Personal, Premium Experience</T></h2>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {[["🏢", "Pre-Construction Access", "Early access to Miami’s most sought-after branded towers and new developments."], ["🌐", "Bilingual Service", "Seamless guidance in English and Spanish for local and international clients."], ["🔑", "Buy • Sell • Rent", "One advisor for every move you make in South Florida real estate."], ["💬", "Direct Line", "Message me on WhatsApp and get a real answer from me, not a call centre."]].map(([i, t, d]) => (
              <div key={t} className="rounded-lg bg-white p-7 text-left shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-xl">{i}</div>
                <h3 className="mt-5 text-xl text-navy">{t}</h3><p className="mt-2 text-sm text-navy/70">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Neighborhoods */}
      <section className="bg-gradient-to-b from-[#eef2f8] to-white"><div className="mx-auto max-w-7xl px-5 py-24 text-center">
        <h2 className="text-4xl text-navy md:text-5xl">South Florida&rsquo;s Finest Neighborhoods</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map(([slug, name, img]) => (
            <Link key={slug} href={`/neighborhoods/${slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded-lg bg-navy">
              <Image src={img} alt={name} fill sizes="33vw" className="object-cover transition duration-500 group-hover:scale-105" placeholder="blur" blurDataURL={BLUR} loading="eager" />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy-deep/90 via-transparent to-transparent p-6 text-left text-white">
                <h3 className="text-2xl">{name}</h3><span className="text-sm text-white"><T>View properties →</T></span>
              </div>
            </Link>
          ))}
        </div>
      </div></section>

      {/* Local news */}
      <section className="bg-gradient-to-b from-white to-[#fbf6ea] py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4 text-left">
            <div><Eyebrow><T>Local news</T> · November 2026</Eyebrow><h2 className="mt-3 text-4xl text-navy md:text-5xl"><T>What&rsquo;s New Locally</T></h2></div>
            <Link href="/news" className="text-sm font-semibold text-navy hover:underline"><T>All news →</T></Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {localNews.slice(0, 3).map((a) => (
              <Link key={a.slug} href={`/news/${a.slug}`} className="group overflow-hidden rounded-lg bg-white shadow-sm transition hover:shadow-xl">
                <div className="relative aspect-[16/10] bg-navy"><Image src={a.image} alt="" fill sizes="33vw" className="object-cover transition duration-500 group-hover:scale-105" placeholder="blur" blurDataURL={BLUR} loading="eager" /></div>
                <div className="p-6"><p className="text-xs uppercase tracking-widest text-navy">{a.city}</p><h3 className="mt-2 text-xl leading-snug text-navy">{a.title}</h3><p className="mt-2 text-sm text-navy/70">{a.excerpt}</p></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Selling */}
      <section className="relative isolate overflow-hidden bg-navy text-center text-white">
        <Image src="/listings/2000-ocean-2/main.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover" placeholder="blur" blurDataURL={BLUR} loading="eager" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-deep/75 via-navy/55 to-navy-deep/80" />
        <div className="mx-auto max-w-3xl px-5 py-14 md:py-16">
          <Eyebrow light><T>Selling with Tony</T></Eyebrow>
          <h2 className="mt-3 text-3xl md:text-5xl"><T>Thinking of selling your home?</T></h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/85"><T>Get a clear pricing strategy, honest market numbers and hands-on guidance from listing day to closing. Tony handles the details so you can move forward with confidence.</T></p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a href="#lead-form" className="rounded bg-navy px-8 py-3.5 font-semibold text-white hover:bg-navy-soft"><T>Talk to Tony</T></a>
            <Link href="/home-valuation" className="rounded border border-white/70 px-8 py-3.5 font-semibold hover:bg-white hover:text-navy"><T>Free home valuation</T></Link>
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#fbf6ea] to-[#f4e8cf] py-24">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-navy/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-navy/5 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-5 text-center">
          <Eyebrow><T>How it works</T></Eyebrow>
          <h2 className="mt-3 text-4xl text-navy md:text-5xl"><T>Your Journey to a South Florida Home</T></h2>
          <div className="mx-auto mt-4 h-px w-24 bg-navy" />
          <p className="mx-auto mt-5 max-w-xl text-navy/70">A simple, personal process &mdash; from the first message to the keys in your hand.</p>
          <div className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
            <div className="pointer-events-none absolute left-[16.6%] right-[16.6%] top-10 hidden border-t-2 border-dashed border-navy/50 md:block" />
            {[
              ["01", "💬", "Let’s Talk", "Tell me what you are looking for — budget, area, timeline — on WhatsApp or a quick call.", ["Free, no-pressure call", "English or Spanish", "Reply within the hour"]],
              ["02", "🏙️", "Curated Shortlist", "I send you a focused selection of residences and developments that truly fit you.", ["Resale and pre-construction", "Real numbers, no fluff", "Private tours arranged"]],
              ["03", "🔑", "Close With Confidence", "From tours to paperwork, I stay beside you until you have the keys in hand.", ["Negotiation on your side", "Every detail handled", "Keys in your hand"]],
            ].map(([n, icon, t, d, pts]) => (
              <div key={n as string} className="group relative flex flex-col">
                <div className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-full border-4 border-silver bg-navy text-3xl shadow-lg ring-2 ring-navy transition group-hover:-translate-y-1 group-hover:bg-navy">{icon}</div>
                <div className="-mt-10 flex-1 rounded-xl border border-navy/20 bg-white px-7 pb-8 pt-14 text-center shadow-md transition duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl">
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-navy">Step {n}</span>
                  <h3 className="mt-2 text-2xl text-navy">{t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy/70">{d}</p>
                  <ul className="mt-5 space-y-2 border-t border-silver-dark pt-5 text-left text-sm text-navy/80">
                    {(pts as string[]).map((x) => <li key={x} className="flex items-center gap-2"><span className="flex h-5 w-5 items-center justify-center rounded-full bg-navy/20 text-xs text-navy">✓</span>{x}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <a href="#lead-form" className="mt-14 inline-block rounded bg-navy px-9 py-4 font-semibold text-white shadow-md hover:bg-navy-soft"><T>Start the Conversation</T></a>
        </div>
      </section>

      {/* Lead */}
      <section id="lead-form" className="relative overflow-hidden bg-navy-deep py-24 text-white">
        <Image src="/site/hero-aerial-1.jpg" alt="" fill sizes="100vw" className="object-cover" placeholder="blur" blurDataURL={BLUR} loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/85 via-navy/70 to-navy-deep/85" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-5 md:grid-cols-2">
          <div>
            <Eyebrow light><T>Let’s talk</T></Eyebrow>
            <h2 className="mt-3 text-4xl md:text-5xl"><T>Buying, selling or renting?</T></h2>
            <p className="mt-4 text-white/80">Choose what fits &mdash; Tony replies personally, usually within the hour, and continues the chat on WhatsApp. Selling? Ask for a free home valuation.</p>
            <div className="mt-8 space-y-3">
              {[["Buy", "Resale, waterfront or pre-construction"], ["Sell", "Pricing strategy and a free home valuation"], ["Rent", "Rentals across Miami, Broward and Palm Beach"]].map(([t, d]) => (
                <div key={t} className="rounded-lg border border-[#123566] bg-navy-soft px-5 py-4"><span className="font-semibold text-white">{t}</span><span className="block text-sm text-white/70">{d}</span></div>
              ))}
            </div>
            <p className="mt-6 text-sm"><a href={`tel:${site.tel}`} className="text-white hover:underline">Call {site.phone}</a> · <a href={site.whatsapp} className="text-white hover:underline"><T>WhatsApp Tony</T></a></p>
          </div>
          <div className="rounded-lg bg-navy-soft p-6 md:p-8"><LeadForm dark /></div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-b from-white to-[#eef2f8]"><div className="mx-auto max-w-7xl px-5 py-24 text-center">
        <Eyebrow><T>Testimonials</T></Eyebrow>
        <h2 className="mt-3 text-4xl text-navy md:text-5xl"><T>What our customers saying</T></h2>
        <p className="mx-auto mb-12 mt-3 max-w-2xl text-navy/70">Buy or sell your home with Our agents. Our agents are knowledgeable, professional and dedicated to everyone&rsquo;s satisfaction!</p>
        <div className="text-left"><Testimonials /></div>
      </div></section>

      {/* Newsletter */}
      <section className="bg-gradient-to-b from-[#eef2f8] to-white py-20">
        <div className="mx-auto max-w-2xl px-5 text-center">
          <Eyebrow><T>Stay informed</T></Eyebrow>
          <h2 className="mt-3 text-3xl text-navy md:text-4xl"><T>Be the first to know</T></h2>
          <p className="mb-6 mt-3 text-navy/70"><T>New listings, pre-construction launches and market updates, straight to your inbox.</T></p>
          <NewsletterForm />
        </div>
      </section>

      {/* CTA band */}
      <section className="relative overflow-hidden bg-navy-deep py-24 text-center text-white">
        <Image src="/site/hero-aerial-3.jpg" alt="" fill sizes="100vw" className="object-cover" placeholder="blur" blurDataURL={BLUR} loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy/65 to-navy-deep/85" />
        <div className="relative mx-auto max-w-3xl px-5">
          <h2 className="text-4xl md:text-5xl"><T>Ready to Find Your Place in South Florida?</T></h2>
          <p className="mt-4 text-white/85">Let&rsquo;s talk about your goals. No pressure &mdash; just honest advice from someone who knows the market.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="rounded bg-white px-7 py-3.5 font-semibold text-navy hover:bg-silver"><T>Contact Me</T></Link>
            <a href={site.whatsapp} className="rounded border border-white/70 px-7 py-3.5 font-semibold text-white hover:bg-white hover:text-navy"><T>Message on WhatsApp</T></a>
          </div>
        </div>
      </section>
    </>
  );
}
