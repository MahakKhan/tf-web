import { bridge, buildFilter } from "@/lib/bridge";

/** Live figures from the MLS for one area: residential homes that are active right now. */
async function stats(term: string, mode: "buy" | "rent") {
  const filter = `${buildFilter(term, mode)} and PropertyType eq '${mode === "rent" ? "Residential Lease" : "Residential"}'`;
  const count = async (f: string) => Number((await bridge("Property", { $filter: f, $top: "1", $count: "true", $select: "ListingKey" }))["@odata.count"] ?? 0);
  const active = await count(filter);
  const week = new Date(Date.now() - 7 * 86400_000).toISOString().slice(0, 10);
  const fresh = mode === "buy" ? await count(`${filter} and OnMarketDate ge ${week}`).catch(() => null) : null;
  let median: number | null = null;
  if (active) {
    const j = await bridge("Property", { $filter: filter, $orderby: "ListPrice asc", $skip: String(Math.floor((active - 1) / 2)), $top: "1", $select: "ListPrice" }).catch(() => null);
    median = (j?.value?.[0]?.ListPrice as number) ?? null;
  }
  return { active, fresh, median };
}

export default async function MarketReport({ term }: { term: string }) {
  let data: Awaited<ReturnType<typeof stats>>[];
  try {
    data = await Promise.all([stats(term, "buy"), stats(term, "rent")]);
  } catch {
    return <p className="mt-4 text-navy/70">Live market figures are not available right now.</p>;
  }
  const [sale, rent] = data;
  const n = (v: number | null) => (v == null ? "—" : v.toLocaleString("en-US"));
  const usd = (v: number | null) => (v == null ? "—" : "$" + v.toLocaleString("en-US"));
  const tiles = [
    ["Homes for sale", n(sale.active)], ["New this week", n(sale.fresh)], ["Median asking price", usd(sale.median)],
    ["Rentals available", n(rent.active)], ["Median asking rent", rent.median == null ? "—" : usd(rent.median) + "/mo"],
  ];
  return (
    <>
      <dl className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-5">
        {tiles.map(([k, v]) => <div key={k} className="rounded-lg bg-silver p-5"><dt className="text-xs uppercase tracking-wider text-navy/60">{k}</dt><dd className="mt-2 font-display text-2xl text-navy">{v}</dd></div>)}
      </dl>
      <p className="mt-3 text-xs text-navy/55">Live MIAMI MLS data for homes and condos currently listed. Asking prices, not sale prices. Deemed reliable but not guaranteed.</p>
    </>
  );
}
