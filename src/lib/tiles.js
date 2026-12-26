/**
 * Xarita plitkalari: OpenStreetMap (kalit shart emas; atributsiya xaritada ko'rsatiladi).
 * Saytning marvarid uslubiga moslash uchun plitkalar deyarli rangsizlantiriladi
 * (saytda — SVG filtr, admin'da — CSS filtr).
 */
export const ZOOM = 16;
export const TILE = 256;

/** lat/lon → shu zoom'dagi «dunyo» pikseli (Web Mercator) */
export function toWorld(lat, lon, zoom = ZOOM) {
  const size = TILE * 2 ** zoom;
  const rad = (lat * Math.PI) / 180;
  const x = ((lon + 180) / 360) * size;
  const y = ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * size;
  return [x, y];
}

export const TILE_TEMPLATE = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
export const TILE_ATTRIBUTION = '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

export function tileUrl(x, y, zoom = ZOOM) {
  return `https://tile.openstreetmap.org/${zoom}/${x}/${y}.png`;
}
