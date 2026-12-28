"use client";
import { useFavs, useMlsFavs, type MlsHome } from "@/lib/saved";
import { Share } from "./Share";

type Spot = { className?: string; bordered?: boolean };

/** Share arrow and heart, side by side. */
function Buttons({ on, onClick, path, title, className = "absolute right-3 top-3", bordered }: { on: boolean; onClick: () => void; path: string; title: string } & Spot) {
  const edge = bordered ? "border border-silver-dark" : "";
  return (
    <div className={`z-10 flex gap-2 ${className}`}>
      <Share path={path} title={title} className={edge} />
      <button type="button" onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClick(); }} aria-pressed={on} aria-label={on ? "Remove from saved homes" : "Save this home"} title={on ? "Saved" : "Save home"}
        className={`flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-navy shadow-md transition hover:scale-110 ${edge}`}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 20.5s-8-4.9-8-11A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8 3.1c0 6.1-8 11-8 11z" /></svg>
      </button>
    </div>
  );
}

export function Heart({ id, path, title, ...spot }: { id: number; path: string; title: string } & Spot) {
  const { ids, toggle } = useFavs();
  return <Buttons on={ids.includes(id)} onClick={() => toggle(id)} path={path} title={title} {...spot} />;
}

export function MlsHeart({ home, ...spot }: { home: MlsHome } & Spot) {
  const { items, toggle } = useMlsFavs();
  const { id, address, price, photo, beds, baths, sqft, mls, office, rent } = home;
  return <Buttons on={items.some((x) => x.id === id)} onClick={() => toggle({ id, address, price, photo, beds, baths, sqft, mls, office, rent })} path={`/listings/mls/${id}`} title={address} {...spot} />;
}
