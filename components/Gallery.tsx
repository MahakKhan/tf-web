"use client";
import Image from "next/image";
import { BLUR } from "@/lib/blur";
import { useEffect, useState } from "react";

export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i + images.length - 1) % images.length));
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, images.length]);
  const show = images.slice(0, 5);
  return (
    <>
      <div className="grid gap-2 md:grid-cols-4 md:grid-rows-2">
        {show.map((src, i) => (
          <button key={src} onClick={() => setOpen(i)} className={`relative overflow-hidden rounded bg-silver ${i === 0 ? "aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto md:min-h-[420px]" : "hidden aspect-[4/3] md:block"}`}>
            <Image src={src} alt={`${title} photo ${i + 1}`} fill priority={i === 0} sizes={i === 0 ? "50vw" : "25vw"} className="object-cover transition duration-500 hover:scale-105" placeholder="blur" blurDataURL={BLUR} />
            {i === show.length - 1 && images.length > 1 && <span className="absolute bottom-3 right-3 rounded bg-navy/85 px-3 py-1.5 text-xs font-semibold text-white">{images.length} Photos</span>}
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4" onClick={() => setOpen(null)}>
          <button aria-label="Close" className="absolute right-5 top-4 text-4xl text-white">×</button>
          <button aria-label="Previous" onClick={(e) => { e.stopPropagation(); setOpen((open + images.length - 1) % images.length); }} className="absolute left-4 text-5xl text-white">‹</button>
          <div className="relative h-[80vh] w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <Image src={images[open]} alt={title} fill sizes="100vw" className="object-contain" placeholder="blur" blurDataURL={BLUR} loading="eager" />
          </div>
          <button aria-label="Next" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % images.length); }} className="absolute right-4 text-5xl text-white">›</button>
          <span className="absolute bottom-4 text-sm text-white/80">{open + 1} / {images.length}</span>
        </div>
      )}
    </>
  );
}
