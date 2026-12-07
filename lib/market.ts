// Market snapshot: October 2026, MIAMI REALTORS + RWorld data, as shown on Tony's current website.
// TODO (Tony): update this file each month, or connect a data feed.
export const marketMonth = "October 2026";
export const marketSource = "MIAMI REALTORS + RWorld";
export type Market = { area: string; kind: string; median: number; yoy: number; sales?: number; active?: number; supply: number; days?: number; note: string };
export const market: Market[] = [
  { area: "Miami-Dade", kind: "Single-family", median: 706000, yoy: 3.5, sales: 782, active: 4739, supply: 5.4, days: 42, note: "Prices are still rising, and homes take about six weeks to go under contract." },
  { area: "Broward", kind: "Single-family", median: 610000, yoy: -0.2, sales: 892, active: 4467, supply: 4.4, days: 41, note: "Prices are flat. Buyers have a little more room to negotiate." },
  { area: "Palm Beach", kind: "Single-family", median: 682500, yoy: 6.1, sales: 1080, active: 4801, supply: 3.9, days: 37, note: "The fastest-rising and fastest-selling of the three counties." },
];
export const condo: Market = { area: "Miami-Dade", kind: "Condo", median: 397500, yoy: -0.6, supply: 12.7, note: "Condos are a buyer's market while houses stay tight (3.9–5.4 months of supply)." };
