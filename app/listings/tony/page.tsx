import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import PageHero from "@/components/PageHero";
import { T } from "@/lib/i18n";
import { getListings, isActive, isDevelopment } from "@/lib/listings";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Tony Fakiri\u2019s Listings", description: "Homes and condos for sale and rent listed with Tony Fakiri across South Florida.", path: "/listings/tony" });

export default async function TonysListings() {
  const homes = (await getListings()).filter((l) => !isDevelopment(l) && isActive(l));
  return (
    <>
      <PageHero eyebrow="Listings" title="Tony’s Listings" image="/site/hero-aerial-3.jpg"><T>Homes and condos listed with Tony, available now.</T></PageHero>
      <section className="mx-auto max-w-7xl px-5 py-16">
        {homes.length ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">{homes.map((l) => <ListingCard key={l.id} l={l} />)}</div>
        ) : (
          <p className="text-center text-navy/70"><T>No listings available right now.</T></p>
        )}
        <p className="mt-10 text-center"><Link href="/listings" className="font-semibold text-navy hover:underline"><T>Search all active listings</T> →</Link></p>
      </section>
    </>
  );
}
