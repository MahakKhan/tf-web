"use client";
import { useState } from "react";

const fmt = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

export default function MortgageCalculator({ price = 1000000, hoa = 0, tax = 0 }: { price?: number; hoa?: number; tax?: number }) {
  const [p, setP] = useState(price);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(6.75);
  const [years, setYears] = useState(30);
  const [h, setH] = useState(hoa);
  const [t, setT] = useState(tax);
  const loan = p * (1 - down / 100);
  const r = rate / 100 / 12, n = years * 12;
  const pi = r === 0 ? loan / n : (loan * r) / (1 - Math.pow(1 + r, -n));
  const total = pi + h + t / 12;
  const f = "w-full rounded border border-silver-dark bg-white px-3 py-2.5 text-sm text-navy outline-none focus:border-gold";
  const L = ({ l, children }: { l: string; children: React.ReactNode }) => <label className="block text-xs font-semibold uppercase tracking-wider text-navy/60">{l}<div className="mt-1 font-normal normal-case tracking-normal">{children}</div></label>;
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="grid grid-cols-2 gap-4">
        <L l="Home price ($)"><input type="number" min={0} value={p} onChange={(e) => setP(+e.target.value)} className={f} /></L>
        <L l={`Down payment (${down}%)`}><input type="range" min={3} max={80} value={down} onChange={(e) => setDown(+e.target.value)} className="w-full accent-[#D4A24C]" /></L>
        <L l="Interest rate (%)"><input type="number" step="0.05" min={0} value={rate} onChange={(e) => setRate(+e.target.value)} className={f} /></L>
        <L l="Term"><select value={years} onChange={(e) => setYears(+e.target.value)} className={f}><option value={30}>30 years</option><option value={20}>20 years</option><option value={15}>15 years</option></select></L>
        <L l="Monthly HOA ($)"><input type="number" min={0} value={h} onChange={(e) => setH(+e.target.value)} className={f} /></L>
        <L l="Annual taxes ($)"><input type="number" min={0} value={t} onChange={(e) => setT(+e.target.value)} className={f} /></L>
      </div>
      <div className="flex flex-col justify-center rounded-lg bg-navy p-7 text-white">
        <p className="text-xs uppercase tracking-widest text-gold">Estimated monthly payment</p>
        <p className="mt-2 font-display text-5xl">{fmt(total)}</p>
        <dl className="mt-5 space-y-2 text-sm text-white/80">
          <div className="flex justify-between"><dt>Principal &amp; interest</dt><dd>{fmt(pi)}</dd></div>
          <div className="flex justify-between"><dt>Taxes</dt><dd>{fmt(t / 12)}</dd></div>
          <div className="flex justify-between"><dt>HOA</dt><dd>{fmt(h)}</dd></div>
          <div className="flex justify-between border-t border-white/15 pt-2"><dt>Loan amount</dt><dd>{fmt(loan)}</dd></div>
        </dl>
        <p className="mt-4 text-xs text-white/55">Illustrative estimate only. It excludes insurance and mortgage insurance. Rates and terms vary by lender.</p>
      </div>
    </div>
  );
}
