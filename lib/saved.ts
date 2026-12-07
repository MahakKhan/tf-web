"use client";
import { useCallback, useEffect, useState } from "react";

function read<T>(key: string): T[] {
  try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; }
}
function useStore<T>(key: string) {
  const [items, setItems] = useState<T[]>([]);
  useEffect(() => {
    const sync = () => setItems(read<T>(key));
    sync();
    window.addEventListener("tf-store", sync); window.addEventListener("storage", sync);
    return () => { window.removeEventListener("tf-store", sync); window.removeEventListener("storage", sync); };
  }, [key]);
  const write = useCallback((next: T[]) => { localStorage.setItem(key, JSON.stringify(next)); window.dispatchEvent(new Event("tf-store")); }, [key]);
  return [items, write] as const;
}

export function useFavs() {
  const [ids, write] = useStore<number>("tf-fav");
  const toggle = (id: number) => write(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);
  return { ids, toggle };
}
export type SavedSearch = { id: string; label: string; query: string };
export function useSavedSearches() {
  const [items, write] = useStore<SavedSearch>("tf-searches");
  return { items, add: (s: SavedSearch) => write([...items.filter((x) => x.query !== s.query), s]), remove: (id: string) => write(items.filter((x) => x.id !== id)) };
}
