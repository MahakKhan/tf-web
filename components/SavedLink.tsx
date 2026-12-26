"use client";
import Link from "next/link";
import { useFavs, useMlsFavs } from "@/lib/saved";

export default function SavedLink() {
  const { ids } = useFavs();
  const count = ids.length + useMlsFavs().items.length;
  return (
    <Link href="/saved" aria-label="Saved homes" className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-lg hover:border-white hover:text-white hover:underline">
      ♡{count > 0 && <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[11px] font-bold text-navy">{count}</span>}
    </Link>
  );
}
