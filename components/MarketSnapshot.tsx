import { T } from "@/lib/i18n";
import { getMarket } from "@/lib/marketData";

const usd = (n: number) => "$" + n.toLocaleString("en-US");
const Arrow = ({ v }: { v: number }) => (
  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${v >= 0 ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}`}>
    {v >= 0 ? "▲" : "▼"} {Math.abs(v)}% <T>vs last year</T>
  </span>
);

export default async function MarketSnapshot({ dark = false }: { dark?: boolean }) {
  const { month: marketMonth, source: marketSource, counties: market, condo } = (await getMarket());
  return (
    <div>
      <div className="grid gap-6 md:grid-cols-3">
        {market.map((m) => (
          <div key={m.area} className="rounded-lg border border-silver-dark bg-white p-7 text-left shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">{m.area}</p>
            <p className="mt-1 text-sm text-navy/60"><T>Single-family median price</T></p>
            <p className="mt-2 font-display text-4xl text-navy">{usd(m.median)}</p>
            <div className="mt-3"><Arrow v={m.yoy} /></div>
            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-silver-dark pt-5 text-sm">
              <div><dt className="text-navy/55"><T>Days to contract</T></dt><dd className="font-semibold text-navy">{m.days}</dd></div>
              <div><dt className="text-navy/55"><T>Months of supply</T></dt><dd className="font-semibold text-navy">{m.supply}</dd></div>
              <div><dt className="text-navy/55"><T>Closed sales</T></dt><dd className="font-semibold text-navy">{m.sales?.toLocaleString("en-US")}</dd></div>
              <div><dt className="text-navy/55"><T>Active listings</T></dt><dd className="font-semibold text-navy">{m.active?.toLocaleString("en-US")}</dd></div>
            </dl>
            <p className="mt-5 text-sm text-navy/70"><T>{m.note}</T></p>
          </div>
        ))}
      </div>
      <div className={`mt-6 flex flex-col gap-4 rounded-lg p-6 text-left md:flex-row md:items-center md:justify-between ${dark ? "bg-navy-soft text-white" : "bg-navy text-white"}`}>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{condo.area} · <T>Condos</T></p>
          <p className="mt-1 font-display text-3xl">{usd(condo.median)} <span className="ml-2 align-middle text-base text-rose-300">▼ {Math.abs(condo.yoy)}%</span></p>
        </div>
        <p className="max-w-xl text-sm text-white/80"><T>{condo.note}</T></p>
        <div className="shrink-0 text-center"><p className="font-display text-3xl text-gold">{condo.supply}</p><p className="text-xs uppercase tracking-wider text-white/60"><T>months of supply</T></p></div>
      </div>
      <p className="mt-4 text-center text-xs text-navy/55"><T>Source:</T> {marketSource}, {marketMonth}. <T>Medians and counts are for the whole county, not a single street. Ask Tony what they mean for your search.</T></p>
    </div>
  );
}
