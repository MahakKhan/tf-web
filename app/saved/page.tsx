import SavedView from "@/components/SavedView";
import { coordsFor } from "@/lib/coords";
import { getListings, hrefFor, isFeatured } from "@/lib/listings";
import type { Item } from "@/components/ListingsExplorer";

export const metadata = { title: "Saved Homes | Tony Fakiri", robots: { index: false, follow: false } };

const toItems = async (): Promise<Item[]> => (await getListings()).map((l) => {
  const c = coordsFor(l);
  return { id: l.id, slug: l.slug, title: l.title, price: l.price, beds: l.beds, baths: l.baths, size: l.size, city: l.city, type: l.type, status: l.status, mls: l.mls ?? null, image: l.image, featured: isFeatured(l), lat: c?.[0] ?? null, lng: c?.[1] ?? null, href: hrefFor(l) };
});

export default async function Saved() {
  return <SavedView items={await toItems()} />;
}
