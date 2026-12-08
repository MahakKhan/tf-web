import { Suspense } from "react";
import ListingsExplorer, { type Item } from "@/components/ListingsExplorer";
import { coordsFor } from "@/lib/coords";
import { getListings, hrefFor, isDevelopment, isFeatured } from "@/lib/listings";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Homes & Condos for Sale in Miami, Broward & Palm Beach", description: "Search luxury homes, condos and new developments for sale across Miami, Miami Beach, Aventura, Weston, Fort Lauderdale and Boca Raton with Tony Fakiri, a South Florida real estate advisor.", path: "/listings" });

const toItems = async (): Promise<Item[]> => (await getListings()).filter((l) => !isDevelopment(l)).map((l) => {
  const c = coordsFor(l);
  return { id: l.id, slug: l.slug, title: l.title, price: l.price, beds: l.beds, baths: l.baths, size: l.size, city: l.city, type: l.type, status: l.status, mls: l.mls ?? null, image: l.image, featured: isFeatured(l), lat: c?.[0] ?? null, lng: c?.[1] ?? null, href: hrefFor(l) };
});

export default async function ListingsPage() {
  return <Suspense fallback={null}><ListingsExplorer items={await toItems()} /></Suspense>;
}
