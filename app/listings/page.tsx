import { Suspense } from "react";
import IdxSearch from "@/components/IdxSearch";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Homes & Condos for Sale in Miami, Broward & Palm Beach", description: "Search active homes, condos and rentals across Miami, Miami Beach, Aventura, Weston, Fort Lauderdale and Boca Raton with Tony Fakiri, a South Florida real estate advisor.", path: "/listings" });

export default function ListingsPage() {
  return <Suspense fallback={null}><IdxSearch /></Suspense>;
}
