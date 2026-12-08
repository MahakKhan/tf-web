import DevelopmentsBrowser, { type Dev } from "@/components/DevelopmentsBrowser";
import PageHero from "@/components/PageHero";
import { tagsFor } from "@/lib/developments";
import { getListings, isDevelopment } from "@/lib/listings";
import { site } from "@/lib/site";
import { T } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "New Construction & Pre-Construction Condos in Miami, FL", description: "Branded, beachfront and waterfront pre-construction condos in Miami, Sunny Isles Beach, Bay Harbor Islands and Pompano Beach. Early access, floor plans and pricing from Tony Fakiri.", path: "/developments" });

export default async function Developments() {
  const devs: Dev[] = (await getListings()).filter(isDevelopment).map((l) => ({ id: l.id, slug: l.slug, title: l.title, city: l.city, image: l.image, status: l.status, tags: tagsFor(l) }));
  return (
    <>
      <PageHero eyebrow="Pre-construction" title="New Developments" image="/site/st-regis-sunny-isles-1.jpg" dim={55}>
        <T>Branded towers and new residences across Miami, Broward and Palm Beach. Early access, floor plans and pricing, directly from Tony.</T>
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-12 grid gap-6 rounded-lg bg-silver p-6 md:grid-cols-3">
          {[["Early access", "First look at launches before they reach the public market."], ["Straight numbers", "Deposit schedules, completion dates and pricing explained clearly."], ["One point of contact", "From reservation to closing, you deal with Tony directly."]].map(([t, d]) => (
            <div key={t}><h3 className="text-lg text-navy">{t}</h3><p className="mt-1 text-sm text-navy/70">{d}</p></div>
          ))}
        </div>
        <DevelopmentsBrowser devs={devs} />
        <div className="mt-14 text-center"><a href={site.whatsapp} className="rounded bg-navy px-7 py-3.5 font-semibold text-white hover:bg-navy-soft"><T>Ask Tony about a project</T></a></div>
      </section>
    </>
  );
}
