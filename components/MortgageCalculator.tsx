"use client";
import { useState } from "react";

const fmt = (n: number) => "$" + Math.round(Number.isFinite(n) ? n : 0).toLocaleString("en-US");
/** Parse what the user typed ("1,349,900", "6.5") into a non-negative number. */
const num = (s: string) => { const v = parseFloat(s.replace(/,/g, "")); return Number.isFinite(v) && v > 0 ? v : 0; };
const group = (n: number) => (n ? n.toLocaleString("en-US", { maximumFractionDigits: 2 }) : "");

export default function MortgageCalculator({ price = 1000000, hoa = 0, tax = 0 }: { price?: number; hoa?: number; tax?: number }) {
  // Inputs keep the raw text so typing "6.5" or "17170" is never cut short.
  const [p, setP] = useState(group(price));
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState("6.5");
  const [years, setYears] = useState(30);
  const [h, setH] = useState(group(hoa));
  const [t, setT] = useState(group(tax));
  const price$ = num(p), rate$ = num(rate), hoa$ = num(h), tax$ = num(t);
  const loan = price$ * (1 - down / 100);
  const r = rate$ / 100 / 12, n = years * 12;
  const pi = loan <= 0 ? 0 : r === 0 ? loan / n : (loan * r) / (1 - Math.pow(1 + r, -n));
  const total = pi + hoa$ + tax$ / 12;
  const f = "w-full rounded border border-silver-dark bg-white px-3 py-2.5 text-sm text-navy outline-none focus:border-navy";
  const L = ({ l, children }: { l: string; children: React.ReactNode }) => <label className="block text-xs font-semibold uppercase tracking-wider text-navy/60">{l}<div className="mt-1 font-normal normal-case tracking-normal">{children}</div></label>;
  // Keep only digits and one decimal point while typing (commas are allowed and ignored).
  const clean = (v: string) => { const s = v.replace(/[^0-9.,]/g, ""); const i = s.indexOf("."); return i < 0 ? s : s.slice(0, i + 1) + s.slice(i + 1).replace(/\./g, ""); };
  const txt = (val: string, set: (s: string) => void, extra = "") => <input type="text" inputMode="decimal" autoComplete="off" value={val} onChange={(e) => set(clean(e.target.value))} className={f + extra} />;
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="grid grid-cols-2 gap-4">
        <L l="Home price ($)">{txt(p, setP)}</L>
        <L l={`Down payment (${down}%)`}><input type="range" min={0} max={80} step={1} value={down} onChange={(e) => setDown(+e.target.value)} className="w-full accent-[#031a3b]" /></L>
        <L l="Interest rate (%)">{txt(rate, setRate)}</L>
        <L l="Term"><select value={years} onChange={(e) => setYears(+e.target.value)} className={f}><option value={30}>30 years</option><option value={20}>20 years</option><option value={15}>15 years</option></select></L>
        <L l="Monthly HOA ($)">{txt(h, setH)}</L>
        <L l="Annual taxes ($)">{txt(t, setT)}</L>
      </div>
      <div className="flex flex-col justify-center rounded-lg bg-navy p-7 text-white">
        <p className="text-xs uppercase tracking-widest text-white">Estimated monthly payment</p>
        <p className="mt-2 font-display text-5xl">{fmt(total)}</p>
        <dl className="mt-5 space-y-2 text-sm text-white/80">
          <div className="flex justify-between"><dt>Principal &amp; interest</dt><dd>{fmt(pi)}</dd></div>
          <div className="flex justify-between"><dt>Taxes</dt><dd>{fmt(tax$ / 12)}</dd></div>
          <div className="flex justify-between"><dt>HOA</dt><dd>{fmt(hoa$)}</dd></div>
          <div className="flex justify-between border-t border-white/15 pt-2"><dt>Loan amount</dt><dd>{fmt(loan)}</dd></div>
        </dl>
        <p className="mt-4 text-xs text-white/55">Illustrative estimate only. Insurance, mortgage insurance and other costs are not included. Rates and terms vary by lender.</p>
      </div>
    </div>
  );
}
