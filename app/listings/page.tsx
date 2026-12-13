import { Suspense } from "react";
import ListingsExplorer, { type Item } from "@/components/ListingsExplorer";
import { coordsFor } from "@/lib/coords";
import { getListings, hrefFor, isDevelopment, isFeatured } from "@/lib/listings";
import { T } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Homes & Condos for Sale in Miami, Broward & Palm Beach", description: "Search luxury homes, condos and new developments for sale across Miami, Miami Beach, Aventura, Weston, Fort Lauderdale and Boca Raton with Tony Fakiri, a South Florida real estate advisor.", path: "/listings" });

const toItems = async (): Promise<Item[]> => (await getListings()).filter((l) => !isDevelopment(l)).map((l) => {
  const c = coordsFor(l);
  return { id: l.id, slug: l.slug, title: l.title, price: l.price, beds: l.beds, baths: l.baths, size: l.size, city: l.city, type: l.type, status: l.status, mls: l.mls ?? null, image: l.image, featured: isFeatured(l), lat: c?.[0] ?? null, lng: c?.[1] ?? null, href: hrefFor(l) };
});

export default async function ListingsPage() {
  return (
    <>
      <Suspense fallback={null}><ListingsExplorer items={await toItems()} /></Suspense>
      <section id="search-mls" className="bg-silver py-14">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="text-center text-3xl text-navy md:text-4xl"><T>Search all active listings</T></h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-navy/70"><T>Live MLS listings across South Florida. Tony&rsquo;s own listings are above.</T></p>
          <div className="mt-8 overflow-hidden rounded-lg bg-white shadow-sm">
            <iframe src="https://sef.mlsmatrix.com/Matrix/public/IDX.aspx?idx=8fda2146" title="Search active MLS listings" width="100%" className="h-[1400px] w-full border-0" loading="lazy" />
          </div>
          <p className="mt-4 text-center text-sm text-navy/60"><a href="https://sef.mlsmatrix.com/Matrix/public/IDX.aspx?idx=8fda2146" target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline"><T>Open the full search in a new window</T></a> · <T>Search not loading? Message Tony and he will send you matching listings.</T></p>
        </div>
      </section>
    </>
  );
}
