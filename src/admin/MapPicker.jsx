import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { TILE_ATTRIBUTION, TILE_TEMPLATE } from '../lib/tiles';
import { parseCoords } from './coords';

const pinIcon = L.divIcon({
  className: '',
  html: '<svg width="30" height="40" viewBox="0 0 26 34"><path d="M13 34C9 25 0 19 0 12A13 13 0 0 1 26 12C26 19 17 25 13 34Z" fill="#16151a"/><circle cx="13" cy="12" r="5" fill="#f2d7dd"/></svg>',
  iconSize: [30, 40],
  iconAnchor: [15, 40],
});

const DEFAULT = [25.2048, 55.2708];

const round = (value) => Math.round(value * 1e6) / 1e6;

/** Admin: xaritada bosib yoki pinni surib nuqta tanlash */
export default function MapPicker({ lat, lon, onChange }) {
  const element = useRef(null);
  const map = useRef(null);
  const marker = useRef(null);
  const change = useRef(onChange);
  const [link, setLink] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    change.current = onChange;
  });

  useEffect(() => {
    // nuqta hali qo'yilmagan bo'lsa — Dubay
    const hasPoint = Number.isFinite(lat) && Number.isFinite(lon);
    const start = hasPoint ? [lat, lon] : DEFAULT;
    const instance = L.map(element.current, { zoomControl: true }).setView(start, hasPoint ? 16 : 12);
    L.tileLayer(TILE_TEMPLATE, { maxZoom: 19, attribution: TILE_ATTRIBUTION }).addTo(instance);
    const pin = L.marker(start, { draggable: true, icon: pinIcon }).addTo(instance);
    pin.on('dragend', () => {
      const point = pin.getLatLng();
      change.current(round(point.lat), round(point.lng));
    });
    instance.on('click', (event) => change.current(round(event.latlng.lat), round(event.latlng.lng)));
    map.current = instance;
    marker.current = pin;
    return () => instance.remove();
    // xarita bir marta yaratiladi; keyingi o'zgarishlar pastdagi effektda
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!marker.current || !Number.isFinite(lat) || !Number.isFinite(lon)) return;
    marker.current.setLatLng([lat, lon]);
    if (!map.current.getBounds().pad(-0.2).contains([lat, lon])) map.current.panTo([lat, lon]);
  }, [lat, lon]);

  const apply = () => {
    const found = parseCoords(link);
    if (!found) {
      setError('Koordinata topilmadi. Google Maps’da nuqtani bosib, chiqqan «41.22…, 69.19…» raqamlarini yoki brauzerdagi to‘liq havolani qo‘ying (qisqa goo.gl havola ishlamaydi).');
      return;
    }
    setError('');
    setLink('');
    onChange(round(found[0]), round(found[1]));
    map.current?.setView(found, 16);
  };

  const numberInput = (value, set, label) => (
    <label className="block">
      <span className="mb-1 block text-[11px] font-bold text-muted">{label}</span>
      <input
        type="number"
        step="0.000001"
        value={Number.isFinite(value) ? value : ''}
        onChange={(event) => set(Number(event.target.value))}
        className="w-full rounded-xl border border-line bg-white px-3 py-2 text-[14px] outline-none focus:border-amethyst"
      />
    </label>
  );

  return (
    <div className="space-y-3">
      <div ref={element} className="pearl-tiles relative z-0 aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-line" />
      <div className="grid grid-cols-2 gap-2.5">
        {numberInput(lat, (value) => onChange(value, lon), 'Kenglik (lat)')}
        {numberInput(lon, (value) => onChange(lat, value), 'Uzunlik (lon)')}
      </div>
      <div className="flex gap-2">
        <input
          value={link}
          onChange={(event) => setLink(event.target.value)}
          onKeyDown={(event) => event.key === 'Enter' && (event.preventDefault(), apply())}
          placeholder="Google Maps havolasi yoki 41.222417, 69.190056"
          className="min-w-0 flex-1 rounded-xl border border-line bg-white px-3 py-2 text-[14px] outline-none focus:border-amethyst"
        />
        <button type="button" onClick={apply} className="btn btn-soot !min-h-10 !px-4 !text-[13.5px]">
          Qo‘yish
        </button>
      </div>
      {error && <p className="text-[13px] leading-snug font-semibold text-red-700">{error}</p>}
    </div>
  );
}
