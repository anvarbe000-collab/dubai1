/**
 * Havola yoki matndan koordinata: Google Maps (@lat,lon · !3dlat!4dlon · ?q= · destination=),
 * oddiy «41.22, 69.19» va «41°13'20.7"N 69°11'24.2"E».
 */
export function parseCoords(text) {
  const value = decodeURIComponent(text.trim());
  const pairs = [/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/, /@(-?\d+\.\d+),(-?\d+\.\d+)/, /(-?\d{1,2}\.\d+)\s*[, ]\s*(-?\d{1,3}\.\d+)/];
  for (const pattern of pairs) {
    const match = value.match(pattern);
    if (match) return [Number(match[1]), Number(match[2])];
  }
  const dms = [...value.matchAll(/(\d+)°\s*(\d+)['′]\s*([\d.]+)["″]?\s*([NSEW])/gi)];
  if (dms.length >= 2) {
    const toDeg = ([, d, m, s, hemi]) => (Number(d) + Number(m) / 60 + Number(s) / 3600) * (/[SW]/i.test(hemi) ? -1 : 1);
    return [toDeg(dms[0]), toDeg(dms[1])];
  }
  return null;
}
