import Link from "next/link";
import { MlsHeart } from "@/components/Heart";
import type { IdxItem } from "@/lib/bridge";

export default function MlsCards({ items }: { items: IdxItem[] }) {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <div key={i.id} className="relative">
          <Link href={`/listings/mls/${i.id}`} className="group block h-full overflow-hidden rounded-lg border border-silver-dark bg-white shadow-sm transition hover:shadow-lg">
            <div className="aspect-[4/3] bg-silver">{/* eslint-disable-next-line @next/next/no-img-element */}{i.photo && <img src={i.photo} alt={i.address} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />}</div>
            <div className="p-4">
              <p className="text-xl font-semibold text-navy">{i.price ? "$" + i.price.toLocaleString("en-US") : "Contact for price"}</p>
              <p className="mt-1 text-sm text-navy/75">{[i.beds != null && `${i.beds} bd`, i.baths != null && `${i.baths} ba`, i.sqft && `${i.sqft.toLocaleString("en-US")} sqft`].filter(Boolean).join(" · ")}</p>
              <p className="mt-1 text-sm text-navy">{i.address}</p>
              <p className="mt-2 text-[11px] text-navy/50">MLS® {i.mls}{i.office ? ` · Listing courtesy of ${i.office}` : ""}</p>
            </div>
          </Link>
          <MlsHeart home={i} />
        </div>
      ))}
    </div>
  );
}
