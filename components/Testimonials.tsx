"use client";
import { useState } from "react";
import { testimonials } from "@/lib/testimonials";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const n = testimonials.length;
  const visible = [0, 1, 2].map((k) => testimonials[(i + k) % n]);
  return (
    <div className="relative">
      <div className="grid gap-6 md:grid-cols-3">
        {visible.map(([name, text]) => (
          <figure key={name} className="flex flex-col rounded-lg border border-silver-dark bg-white p-7 shadow-sm">
            <div className="font-display text-5xl leading-none text-gold">&ldquo;</div>
            <div className="text-gold-dark">★★★★★</div>
            <blockquote className="mt-3 line-clamp-6 flex-1 text-sm text-navy/75">{text}</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy font-semibold text-gold">{name[0]}</span>
              <span><span className="block font-semibold text-navy">{name}</span><span className="text-xs text-gold-dark">Verified Client</span></span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-center gap-4">
        <button aria-label="Previous" onClick={() => setI((i + n - 1) % n)} className="h-10 w-10 rounded-full border border-silver-dark text-xl text-navy hover:bg-gold">‹</button>
        <span className="text-sm text-navy/60">{i + 1} / {n}</span>
        <button aria-label="Next" onClick={() => setI((i + 1) % n)} className="h-10 w-10 rounded-full border border-silver-dark text-xl text-navy hover:bg-gold">›</button>
      </div>
    </div>
  );
}
