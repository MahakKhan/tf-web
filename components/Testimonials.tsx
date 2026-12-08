"use client";
import { useState } from "react";
import { testimonials } from "@/lib/testimonials";

const LONG = 260; // characters before a quote is folded behind "Read more"

function Quote({ name, text }: { name: string; text: string }) {
  const [open, setOpen] = useState(false);
  const long = text.length > LONG;
  return (
    <figure className="flex flex-col rounded-lg border border-silver-dark bg-white p-7 shadow-sm">
      <div className="font-display text-5xl leading-none text-navy">&ldquo;</div>
      <div className="text-navy">★★★★★</div>
      <blockquote className={`mt-3 flex-1 text-sm text-navy/75 ${long && !open ? "line-clamp-6" : ""}`}>{text}</blockquote>
      {long && <button type="button" onClick={() => setOpen(!open)} className="mt-2 self-start text-sm font-semibold text-navy hover:underline">{open ? "Show less" : "Read more"}</button>}
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy font-semibold text-white">{name[0].toUpperCase()}</span>
        <span><span className="block font-semibold text-navy">{name}</span><span className="text-xs text-navy">Verified Client</span></span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const [i, setI] = useState(0);
  const n = testimonials.length;
  const visible = [0, 1, 2].map((k) => testimonials[(i + k) % n]);
  return (
    <div className="relative">
      <div className="grid items-start gap-6 md:grid-cols-3">
        {visible.map(([name, text]) => <Quote key={name} name={name} text={text} />)}
      </div>
      <div className="mt-8 flex items-center justify-center gap-4">
        <button aria-label="Previous" onClick={() => setI((i + n - 1) % n)} className="h-10 w-10 rounded-full border border-silver-dark text-xl text-navy hover:bg-navy hover:text-white">‹</button>
        <span className="text-sm text-navy/60">{i + 1} / {n}</span>
        <button aria-label="Next" onClick={() => setI((i + 1) % n)} className="h-10 w-10 rounded-full border border-silver-dark text-xl text-navy hover:bg-navy hover:text-white">›</button>
      </div>
    </div>
  );
}
