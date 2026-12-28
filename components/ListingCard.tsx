import Image from "next/image";
import { BLUR } from "@/lib/blur";
import Link from "next/link";
import { Heart } from "@/components/Heart";
import { Listing, hrefFor, money } from "@/lib/listingTypes";

export default function ListingCard({ l }: { l: Listing }) {
  return (
    <div className="relative">
    <Link href={hrefFor(l)} className="group block h-full overflow-hidden rounded-lg border border-silver-dark bg-white shadow-sm transition hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden bg-silver">
        {l.image && <Image src={l.image} alt={l.title} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" placeholder="blur" blurDataURL={BLUR} loading="eager" />}
      </div>
      <div className="p-5">
        <p className="text-sm text-navy">{l.city}{l.type ? ` · ${l.type}` : ""}</p>
        <h3 className="mt-1 text-xl text-navy">{l.title}</h3>
        <p className="mt-2 font-semibold">{money(l.price)}</p>
        {(l.beds || l.baths || l.size) && (
          <p className="mt-1 text-sm text-navy/60">{[l.beds && `${l.beds} Beds`, l.baths && `${l.baths} Baths`, l.size && `${/^[\d,]+$/.test(l.size) ? Number(l.size.replace(/,/g, "")).toLocaleString("en-US") : l.size} sqft`].filter(Boolean).join(" · ")}</p>
        )}
      </div>
    </Link>
    <Heart id={l.id} path={hrefFor(l)} title={l.title} />
    </div>
  );
}
