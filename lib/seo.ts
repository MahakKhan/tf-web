import type { Metadata } from "next";

/** Public address of the site. Set NEXT_PUBLIC_SITE_URL in production. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.tonyfakiri.com").replace(/\/$/, "");
export const SITE_NAME = "Tony Fakiri Real Estate";
export const DEFAULT_OG = "/site/hero-aerial-3.jpg";
export const abs = (p: string) => (p.startsWith("http") ? p : SITE_URL + (p.startsWith("/") ? p : "/" + p));

/** Per-page metadata: title, description, canonical URL and social cards. `title` should already contain the place keywords. */
export function pageMeta(o: { title: string; description: string; path: string; image?: string | null; type?: "website" | "article"; noindex?: boolean }): Metadata {
  const title = `${o.title} | Tony Fakiri`;
  const image = abs(o.image || DEFAULT_OG);
  return {
    title: { absolute: title },
    description: o.description,
    alternates: { canonical: abs(o.path) },
    openGraph: { type: o.type ?? "website", url: abs(o.path), title, description: o.description, siteName: SITE_NAME, locale: "en_US", images: [{ url: image }] },
    twitter: { card: "summary_large_image", title, description: o.description, images: [image] },
    ...(o.noindex ? { robots: { index: false, follow: false } } : {}),
  };
}

export const areaServed = [
  { "@type": "AdministrativeArea", name: "Miami-Dade County, Florida" },
  { "@type": "AdministrativeArea", name: "Broward County, Florida" },
  { "@type": "AdministrativeArea", name: "Palm Beach County, Florida" },
  ...["Miami", "Miami Beach", "Aventura", "Sunny Isles Beach", "Bay Harbor Islands", "Brickell", "Coral Gables", "Hallandale Beach", "Weston", "Pompano Beach", "Fort Lauderdale", "Boca Raton"].map((n) => ({ "@type": "City", name: `${n}, FL` })),
];

export const breadcrumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});
