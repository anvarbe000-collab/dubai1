import { lazy, Suspense, useState } from 'react';
import { ArrowDown, ArrowUp, ChevronDown, ImagePlus, Loader2, Plus, Trash2 } from 'lucide-react';
import { getAt } from './path';
import { uploadImage } from '../lib/api';

const MapPicker = lazy(() => import('./MapPicker'));
const LANGS = ['en', 'ar'];
const join = (base, path) => (base ? `${base}.${path}` : path);

const inputClass =
  'w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[15px] text-ink outline-none transition-shadow focus:border-amethyst focus:ring-2 focus:ring-lilac';

function Label({ children, hint }) {
  return (
    <span className="mb-1.5 block">
      <span className="text-[13px] font-bold text-ink">{children}</span>
      {hint && <span className="mt-0.5 block text-[12.5px] leading-snug text-muted">{hint}</span>}
    </span>
  );
}

/** Matn: `{lang}` bo'lsa — EN va AR yonma-yon */
function TextField({ field, base, draft, update }) {
  const Input = field.type === 'textarea' ? 'textarea' : 'input';
  const one = (path, tag) => (
    <label key={path} className="block">
      {tag && <span className="mb-1 inline-block rounded bg-pearl px-1.5 text-[11px] font-bold text-muted">{tag}</span>}
      <Input dir="auto" className={`${inputClass} ${field.type === 'textarea' ? 'min-h-24 resize-y' : ''}`} value={getAt(draft, path) ?? ''} onChange={(event) => update(path, event.target.value)} rows={field.type === 'textarea' ? 4 : undefined} />
    </label>
  );
  const path = join(base, field.path);

  return (
    <div>
      <Label hint={field.hint}>{field.label}</Label>
      {path.includes('{lang}') ? <div className="grid gap-2.5 sm:grid-cols-2">{LANGS.map((lang) => one(path.replace('{lang}', lang), lang.toUpperCase()))}</div> : one(path)}
    </div>
  );
}

function NumberField({ field, base, draft, update }) {
  const path = join(base, field.path);
  const value = getAt(draft, path);
  return (
    <label className="block">
      <Label hint={field.hint}>{field.label}</Label>
      <input
        type="number"
        min={field.min}
        max={field.max}
        className={`${inputClass} max-w-40`}
        value={Number.isFinite(value) ? value : ''}
        onChange={(event) => {
          const raw = event.target.value;
          update(path, raw === '' ? (field.optional ? null : 0) : Number(raw));
        }}
      />
    </label>
  );
}

function CheckField({ field, base, draft, update }) {
  const path = join(base, field.path);
  return (
    <label className="flex items-center gap-3 text-[14.5px] font-semibold">
      <input type="checkbox" className="h-5 w-5 accent-[#b4474a]" checked={Boolean(getAt(draft, path))} onChange={(event) => update(path, event.target.checked)} />
      {field.label}
    </label>
  );
}

function SelectField({ field, base, draft, update }) {
  const path = join(base, field.path);
  return (
    <label className="block">
      <Label hint={field.hint}>{field.label}</Label>
      <select className={inputClass} value={getAt(draft, path) ?? ''} onChange={(event) => update(path, event.target.value)}>
        {field.options.map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Rasm: ko'rinishi, yangi yuklash (brauzerda kichraytiriladi), olib tashlash */
function ImageField({ field, base, draft, update }) {
  const path = join(base, field.path);
  const src = getAt(draft, path);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const onFile = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      update(path, await uploadImage(file, field.max));
    } catch (problem) {
      setError(problem.status === 401 ? 'Kirish muddati tugagan — qaytadan kiring.' : `Yuklab bo‘lmadi: ${problem.message}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <Label hint={field.hint}>{field.label}</Label>
      <div className="flex items-center gap-3">
        <div className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-xl bg-pearl ring-1 ring-line">
          {src ? <img src={src} alt="" className="h-full w-full object-cover" /> : <ImagePlus size={22} className="text-muted" aria-hidden="true" />}
        </div>
        <div className="flex flex-wrap gap-2">
          <label className={`btn btn-soot !min-h-10 cursor-pointer !px-4 !text-[13.5px] ${busy ? 'pointer-events-none opacity-60' : ''}`}>
            {busy ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <ImagePlus size={16} aria-hidden="true" />}
            {busy ? 'Yuklanmoqda…' : src ? 'Almashtirish' : 'Rasm yuklash'}
            <input type="file" accept="image/*" className="sr-only" onChange={onFile} />
          </label>
          {src && (
            <button type="button" onClick={() => update(path, '')} className="btn btn-line !min-h-10 !px-4 !text-[13.5px]">
              <Trash2 size={15} aria-hidden="true" />
              Olib tashlash
            </button>
          )}
        </div>
      </div>
      {error && <p className="mt-2 text-[13px] font-semibold text-red-700">{error}</p>}
    </div>
  );
}

/** Ro'yxat: har bir element — yig'iladigan karta; yuqoriga / pastga / o'chirish; oxirida «Qo'shish» */
function ListField({ field, base, draft, update }) {
  const path = join(base, field.path);
  const items = getAt(draft, path) ?? [];
  const [open, setOpen] = useState(null);

  const move = (index, step) => {
    const next = [...items];
    const [item] = next.splice(index, 1);
    next.splice(index + step, 0, item);
    update(path, next);
    setOpen(null);
  };
  const remove = (index) => {
    if (!window.confirm('Shu elementni o‘chirasizmi?')) return;
    update(path, items.filter((_, position) => position !== index));
    setOpen(null);
  };
  const add = () => {
    update(path, [...items, field.make()]);
    setOpen(items.length);
  };

  return (
    <div>
      <Label>{field.label}</Label>
      <ol className="space-y-2">
        {items.map((item, index) => {
          const isOpen = open === index;
          const iconButton = 'grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-pearl hover:text-ink disabled:opacity-30';
          return (
            <li key={item.id ?? index} className="rounded-2xl bg-white ring-1 ring-line">
              <div className="flex items-center gap-1 pr-1.5">
                <button type="button" onClick={() => setOpen(isOpen ? null : index)} aria-expanded={isOpen} className="flex min-w-0 flex-1 items-center gap-2 py-3 pl-4 text-left">
                  <ChevronDown size={16} className={`shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                  <span className="truncate text-[14.5px] font-semibold">{field.title(item) || `${index + 1}-element`}</span>
                </button>
                <button type="button" className={iconButton} disabled={index === 0} onClick={() => move(index, -1)} aria-label="Yuqoriga">
                  <ArrowUp size={16} />
                </button>
                <button type="button" className={iconButton} disabled={index === items.length - 1} onClick={() => move(index, 1)} aria-label="Pastga">
                  <ArrowDown size={16} />
                </button>
                <button type="button" className={`${iconButton} hover:!text-red-700`} onClick={() => remove(index)} aria-label="O‘chirish">
                  <Trash2 size={16} />
                </button>
              </div>
              {isOpen && (
                <div className="space-y-4 border-t border-line p-4">
                  <Fields fields={field.fields} base={`${path}.${index}`} draft={draft} update={update} />
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <button type="button" onClick={add} className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line py-3 text-[14px] font-bold text-amethyst hover:border-amethyst">
        <Plus size={16} aria-hidden="true" />
        Qo‘shish
      </button>
    </div>
  );
}

function MapField({ field, draft, update }) {
  return (
    <div>
      <Label hint="Xaritada bosing yoki pinni suring. Google Maps havolasini ham qo‘yish mumkin.">{field.label}</Label>
      <Suspense fallback={<div className="aspect-[4/3] animate-pulse rounded-2xl bg-pearl" />}>
        <MapPicker lat={getAt(draft, field.lat)} lon={getAt(draft, field.lon)} onChange={(lat, lon) => update(field.lat, lat, field.lon, lon)} />
      </Suspense>
    </div>
  );
}

const KINDS = { text: TextField, textarea: TextField, number: NumberField, check: CheckField, select: SelectField, image: ImageField, list: ListField, map: MapField };

export default function Fields({ fields, base = '', draft, update }) {
  return fields.map((field, index) => {
    if (field.type === 'group') {
      return (
        <fieldset key={index} className="space-y-4 rounded-2xl bg-white/60 p-4 ring-1 ring-line">
          <legend className="font-display px-1 text-[17px] font-semibold tracking-wide uppercase">{field.label}</legend>
          <Fields fields={field.fields} base={base} draft={draft} update={update} />
        </fieldset>
      );
    }
    const Kind = KINDS[field.type];
    return <Kind key={index} field={field} base={base} draft={draft} update={update} />;
  });
}
