import "server-only";
import { readJson } from "./db";
import { condo, market, marketMonth, marketSource, type Market } from "./market";

export type MarketData = { month: string; source: string; counties: Market[]; condo: Market };
/** Defaults from lib/market.ts, replaced by whatever Tony saves in the admin. */
export function getMarket(): MarketData {
  return readJson<MarketData>("market", { month: marketMonth, source: marketSource, counties: market, condo });
}
