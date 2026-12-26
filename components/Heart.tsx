"use client";
import { useFavs, useMlsFavs, type MlsHome } from "@/lib/saved";

function Button({ on, onClick, className }: { on: boolean; onClick: () => void; className: string }) {
  return (
    <button type="button" onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClick(); }} aria-pressed={on} aria-label={on ? "Remove from saved homes" : "Save this home"} title={on ? "Saved" : "Save home"}
      className={`z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-navy shadow-md transition hover:scale-110 ${className}`}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 20.5s-8-4.9-8-11A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8 3.1c0 6.1-8 11-8 11z" /></svg>
    </button>
  );
}
const corner = "absolute right-3 top-3";

export function Heart({ id, className = corner }: { id: number; className?: string }) {
  const { ids, toggle } = useFavs();
  return <Button on={ids.includes(id)} onClick={() => toggle(id)} className={className} />;
}

export function MlsHeart({ home, className = corner }: { home: MlsHome; className?: string }) {
  const { items, toggle } = useMlsFavs();
  const { id, address, price, photo, beds, baths, sqft, mls, office, rent } = home;
  return <Button on={items.some((x) => x.id === id)} onClick={() => toggle({ id, address, price, photo, beds, baths, sqft, mls, office, rent })} className={className} />;
}
