// Pure types + helpers. Safe to import from client components (no Node APIs here).
export type Listing = {
  id: number; slug: string; title: string; price: string | null; beds: string | null; baths: string | null;
  size: string | null; address: string; city: string; type: string; status: string; description: string;
  image: string | null; gallery: string[];
  mls?: string | null; land?: string | null; details?: [string, string][]; headline?: string; paragraphs?: string[];
  /** "home" = single property with its own page, "development" = pre-construction project. */
  kind?: "home" | "development";
  featured?: boolean;
  tags?: string[];
  video?: string | null;   // YouTube video id
  mlsUrl?: string | null;  // public MLS / IDX page
  lat?: number | null; lng?: number | null;
};
export const isDevelopment = (l: Listing) => l.kind === "development";
/** For sale / rent / pre-construction. Off-market and sold homes are not advertised. */
export const isActive = (l: { status: string }) => !/^(off market|sold)$/i.test(l.status);
export const isFeatured = (l: Listing) => !!l.featured;
export const hrefFor = (l: Listing) => (isDevelopment(l) ? `/developments/${l.slug}` : `/listings/${l.slug}`);
export const money = (p: string | null) => (p ? "$" + Number(p).toLocaleString("en-US") : "Contact for pricing");
export const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-");
