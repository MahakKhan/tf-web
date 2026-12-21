"use client";
import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

export type Pin = { id: number; lat: number; lng: number; title: string; price: string; href: string };

export type LL = [number, number];
export default function ListingsMap({ pins, activeId, onPick, drawing = false, finishTick = 0, polygon = null, onPolygon, onPoints }: { pins: Pin[]; activeId: number | null; onPick: (id: number) => void; drawing?: boolean; finishTick?: number; polygon?: LL[] | null; onPolygon?: (p: LL[]) => void; onPoints?: (n: number) => void }) {
  const pts = useRef<LL[]>([]);
  const drawLayer = useRef<import("leaflet").LayerGroup | null>(null);
  const cb = useRef({ onPolygon, onPoints, drawing });
  cb.current = { onPolygon, onPoints, drawing };
  const el = useRef<HTMLDivElement>(null);
  const state = useRef<{ L?: typeof import("leaflet"); map?: import("leaflet").Map; layer?: import("leaflet").LayerGroup; markers: Map<number, import("leaflet").Marker> }>({ markers: new Map() });

  useEffect(() => {
    let dead = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (dead || !el.current || state.current.map) return;
      const map = L.map(el.current, { scrollWheelZoom: false }).setView([25.95, -80.2], 10);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap contributors", maxZoom: 18 }).addTo(map);
      state.current.L = L; state.current.map = map; state.current.layer = L.layerGroup().addTo(map); drawLayer.current = L.layerGroup().addTo(map);
      map.on("click", (e) => {
        if (!cb.current.drawing) return;
        pts.current = [...pts.current, [e.latlng.lat, e.latlng.lng]];
        cb.current.onPoints?.(pts.current.length); preview();
      });
      map.once("focus", () => map.scrollWheelZoom.enable());
      map.on("blur", () => map.scrollWheelZoom.disable());
      draw();
    })();
    return () => { dead = true; state.current.map?.remove(); state.current.map = undefined; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function preview() {
    const { L } = state.current; const g = drawLayer.current; if (!L || !g) return;
    g.clearLayers();
    pts.current.forEach((p) => L.circleMarker(p, { radius: 5, color: "#031A3B", fillColor: "#fff", fillOpacity: 1, weight: 2 }).addTo(g));
    if (pts.current.length > 1) L.polyline(pts.current, { color: "#031A3B", weight: 3, dashArray: "6 6" }).addTo(g);
  }
  useEffect(() => {
    const { map } = state.current; if (!map) return;
    if (drawing) { pts.current = []; preview(); map.getContainer().style.cursor = "crosshair"; map.getContainer().classList.add("tf-drawing"); map.doubleClickZoom.disable(); }
    else { map.getContainer().style.cursor = ""; map.getContainer().classList.remove("tf-drawing"); map.doubleClickZoom.enable(); }
  }, [drawing]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (finishTick && pts.current.length >= 3) { const p = pts.current; pts.current = []; drawLayer.current?.clearLayers(); cb.current.onPolygon?.(p); }
  }, [finishTick]);
  useEffect(() => {
    const { L } = state.current; const g = drawLayer.current; if (!L || !g || cb.current.drawing) return;
    g.clearLayers();
    if (polygon && polygon.length >= 3) L.polygon(polygon, { color: "#031A3B", weight: 3, fillColor: "#031A3B", fillOpacity: 0.08 }).addTo(g);
  }, [polygon, pins]);

  function draw() {
    const { L, map, layer, markers } = state.current;
    if (!L || !map || !layer) return;
    layer.clearLayers(); markers.clear();
    pins.forEach((p) => {
      const icon = L.divIcon({ className: "", iconSize: [34, 34], iconAnchor: [17, 34], html: `<div data-pin="${p.id}" style="width:34px;height:34px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#031A3B;border:3px solid #ffffff;box-shadow:0 2px 6px rgba(0,0,0,.35)"></div>` });
      const m = L.marker([p.lat, p.lng], { icon }).addTo(layer);
      m.bindPopup(`<a href="${p.href}" style="font-weight:600;color:#031A3B">${p.title.replace(/</g, "&lt;")}</a><br/><span style="color:#B98334">${p.price}</span>`);
      m.on("click", () => onPick(p.id));
      markers.set(p.id, m);
    });
    if (polygon && polygon.length >= 3) map.fitBounds(L.latLngBounds(polygon), { padding: [30, 30] });
    else if (pins.length) map.fitBounds(L.latLngBounds(pins.map((p) => [p.lat, p.lng] as [number, number])), { padding: [40, 40], maxZoom: 13 });
  }

  useEffect(draw, [pins]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    state.current.markers.forEach((m, id) => {
      const d = m.getElement()?.querySelector<HTMLElement>("[data-pin]");
      if (d) { d.style.background = id === activeId ? "#ffffff" : "#031A3B"; d.style.borderColor = id === activeId ? "#031A3B" : "#ffffff"; }
      m.setZIndexOffset(id === activeId ? 1000 : 0);
    });
  }, [activeId, pins]);

  return <div ref={el} className="h-full w-full" />;
}
