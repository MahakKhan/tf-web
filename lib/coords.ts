import type { Listing } from "./listingTypes";

const city: Record<string, [number, number]> = {
  Miami: [25.7617, -80.1918], "Miami Beach": [25.7907, -80.13], Aventura: [25.9565, -80.1392],
  "Sunny Isles Beach": [25.9507, -80.1226], Weston: [26.1003, -80.3997], "Bay Harbor Islands": [25.8887, -80.1329], "Pompano Beach": [26.2379, -80.1248],
  Brickell: [25.7617, -80.1918], "Coconut Grove": [25.7270, -80.2420], "Coral Gables": [25.7215, -80.2684], "Bal Harbour": [25.8909, -80.1263], "Key Biscayne": [25.6937, -80.1628],
  Wynwood: [25.8009, -80.1993], "Hallandale Beach": [25.9812, -80.1484], "Fort Lauderdale": [26.1224, -80.1373], "Boca Raton": [26.3683, -80.1289], "West Palm Beach": [26.7153, -80.0534],
  Parkland: [26.3101, -80.2373], Wellington: [26.6618, -80.2684], "Delray Beach": [26.4615, -80.0728],
};
// Exact addresses (geocoded). Everything else is placed near its city centre.
const exact: Record<number, [number, number]> = { 19099: [26.0698162, -80.383304], 19100: [25.8519112, -80.1198325], 19101: [25.9415315, -80.1348571] };

export function coordsFor(l: Listing): [number, number] | null {
  if (l.lat != null && l.lng != null) return [l.lat, l.lng];
  if (exact[l.id]) return exact[l.id];
  const c = city[l.city] ?? city.Miami;
  if (!c) return null;
  const a = ((l.id * 9301 + 49297) % 233280) / 233280, b = ((l.id * 7919 + 12345) % 233280) / 233280;
  return [c[0] + (a - 0.5) * 0.014, c[1] + (b - 0.5) * 0.014];
}
