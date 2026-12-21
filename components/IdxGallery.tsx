"use client";
import { useState } from "react";

export default function IdxGallery({ photos, title }: { photos: string[]; title: string }) {
  const [i, setI] = useState(0);
  if (!photos.length) return <div className="aspect-[16/9] rounded-lg bg-silver" />;
  const go = (d: number) => setI((x) => (x + d + photos.length) % photos.length);
  return (
    <div>
      <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-navy">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photos[i]} alt={`${title} photo ${i + 1}`} referrerPolicy="no-referrer" className="h-full w-full object-contain" />
        {photos.length > 1 && (<>
          <button onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-white/90 text-xl text-navy">‹</button>
          <button onClick={() => go(1)} aria-label="Next photo" className="absolute right-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-white/90 text-xl text-navy">›</button>
          <span className="absolute bottom-3 right-3 rounded bg-navy/85 px-3 py-1.5 text-xs font-semibold text-white">{i + 1} / {photos.length}</span>
        </>)}
      </div>
      {photos.length > 1 && (
        <div className="mt-2 flex gap-2 overflow-x-auto pb-2">
          {photos.slice(0, 40).map((p, n) => (
            <button key={p} onClick={() => setI(n)} className={`h-16 w-24 shrink-0 overflow-hidden rounded border-2 ${n === i ? "border-navy" : "border-transparent"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
