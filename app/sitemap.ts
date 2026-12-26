import type { MetadataRoute } from "next";
import { getListings, hrefFor, isActive } from "@/lib/listings";
import { neighborhoods } from "@/lib/neighborhoods";
import { getPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" = "weekly") => ({ url: SITE_URL + path, priority, changeFrequency });
  return [
    page("/", 1, "daily"), page("/listings", 0.9, "daily"), page("/listings/tony", 0.8, "weekly"), page("/developments", 0.9, "weekly"), page("/neighborhoods", 0.8), page("/luxury-home-collection", 0.8),
    page("/market", 0.7), page("/news", 0.7), page("/services", 0.7), page("/home-valuation", 0.8), page("/financing", 0.6), page("/international-buyers", 0.7),
    page("/about", 0.6, "monthly"), page("/faq", 0.6, "monthly"), page("/contact", 0.6, "monthly"),
    ...Object.keys(neighborhoods).map((s) => page(`/neighborhoods/${s}`, 0.7)),
    ...(await getListings()).filter(isActive).map((l) => page(hrefFor(l), l.kind === "home" ? 0.8 : 0.6)),
    ...(await getPosts()).map((p) => page(`/news/${p.slug}`, 0.5, "monthly")),
  ];
}
