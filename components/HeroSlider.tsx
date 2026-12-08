"use client";
import Image from "next/image";
import { BLUR } from "@/lib/blur";
import { useEffect, useState } from "react";

export type Slide = { src: string; name: string };

/** Full-bleed hero background slideshow with arrows, dots and a caption naming the photo. */
export default function HeroSlider({ slides, interval = 6000 }: { slides: Slide[]; interval?: number }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), interval);
    return () => clearInterval(t);
  }, [paused, slides.length, interval]);
  const go = (n: number) => setI((n + slides.length) % slides.length);
  return (
    <div className="absolute inset-0" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {slides.map((s, k) => (
        <Image key={s.src} src={s.src} alt="" fill sizes="100vw" priority={k === 0} loading={k === 0 ? undefined : "eager"} className={`object-cover transition-opacity duration-1000 ${k === i ? "opacity-100" : "opacity-0"}`} placeholder="blur" blurDataURL={BLUR} />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/60 via-navy-deep/30 to-navy-deep/60" />
      <button aria-label="Previous photo" onClick={() => go(i - 1)} className="absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-navy-deep/40 text-xl text-white backdrop-blur hover:bg-white hover:text-navy md:flex">‹</button>
      <button aria-label="Next photo" onClick={() => go(i + 1)} className="absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-navy-deep/40 text-xl text-white backdrop-blur hover:bg-white hover:text-navy md:flex">›</button>
      <div className="absolute inset-x-0 bottom-3 z-20 flex flex-col items-center gap-2 md:bottom-28">
        <div className="flex gap-2">{slides.map((s, k) => <button key={s.src} aria-label={`Show ${s.name}`} onClick={() => setI(k)} className={`h-2.5 rounded-full transition-all ${k === i ? "w-7 bg-white" : "w-2.5 bg-white/50 hover:bg-white"}`} />)}</div>
      </div>
    </div>
  );
}
