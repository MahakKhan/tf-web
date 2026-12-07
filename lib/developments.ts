// DRAFT classification, inferred from project names and known locations. Tony should confirm before launch.
// New developments added in the admin carry their own tags (see Listing.tags).
export const devTags: Record<number, string[]> = {
  18933: ["Branded", "Waterfront"], 18893: ["Branded", "Beachfront"], 18895: ["Branded", "Beachfront"], 18935: ["Branded", "Beachfront"],
  18931: ["Branded"], 18899: ["Branded"], 18897: ["Branded"], 18903: ["Branded"], 18888: ["Branded"], 18891: ["Branded"], 18923: ["Branded"],
  18911: ["Beachfront"], 18907: ["Beachfront"], 18927: ["Waterfront"], 18913: ["Waterfront"],
};
export const devFilters = ["Branded", "Beachfront", "Waterfront", "Other"] as const;
export const tagsFor = (l: { id: number; tags?: string[] }) => (l.tags && l.tags.length ? l.tags : devTags[l.id] ?? ["Other"]);
