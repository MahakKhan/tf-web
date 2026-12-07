import "server-only";
import { cacheTag } from "next/cache";
import { readJson } from "./db";
import { condo, market, marketMonth, marketSource, type Market } from "./market";

export type MarketData = { month: string; source: string; counties: Market[]; condo: Market };
/** Defaults from lib/market.ts, replaced by whatever Tony saves in the admin. */
export async function getMarket(): Promise<MarketData> {
  "use cache";
  cacheTag("content");
  return getMarketFresh();
}
export async function getMarketFresh(): Promise<MarketData> {
  return readJson<MarketData>("market", { month: marketMonth, source: marketSource, counties: market, condo });
}
