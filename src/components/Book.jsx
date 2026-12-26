import { useState } from 'react';
import { Mail } from 'lucide-react';
import { InstagramIcon } from './BrandIcons';
import { useLanguage } from '../i18n/useLanguage';
import { useContent } from '../data/context';

const list = (text = '') => text.split('|').map((item) => item.trim()).filter(Boolean);
const pad = (number) => String(number).padStart(2, '0');
const today = () => { const now = new Date(); return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`; };

/** Bron: forma emas, bitta jumla. Tanlangan so'zlardan tayyor xat email yoki Instagram'ga ketadi */
export default function Book() {
  const { t, lang } = useLanguage();
  const { contacts } = useContent().content;
  const b = t.book;
  const occasions = list(b.occasions);
  const places = list(b.places);
  // indeks saqlanadi: til almashganda tanlov yo'qolmaydi
  const [occasion, setOccasion] = useState(0);
  const [place, setPlace] = useState(0);
  const [date, setDate] = useState('');
  const [copied, setCopied] = useState(false);

  const spoken = date ? new Intl.DateTimeFormat(lang === 'ar' ? 'ar-AE-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`)) : b.noDate;
  const message = `${b.hello} ${occasions[occasion] ?? ''} ${b.on} ${spoken} ${b.in} ${places[place] ?? ''}${b.end}`;
  const mail = `mailto:${contacts.email}?subject=${encodeURIComponent(date ? `${b.subject}, ${spoken}` : b.subject)}&body=${encodeURIComponent(message)}`;
  const copy = () => navigator.clipboard?.writeText(message).then(() => setCopied(true)).catch(() => {});

  const select = (label, value, set, options) => (
    <select aria-label={label} value={value} onChange={(event) => { set(Number(event.target.value)); setCopied(false); }} className="blank">
      {options.map((option, index) => <option key={option} value={index}>{option}</option>)}
    </select>
  );
  return (
    <section id="book" className="bg-peach py-20 lg:py-36">
      <div className="wrap">
        <h2 className="text-[20px] font-normal lg:text-[24px]">{b.title}</h2>
        <div className="letter">
          {b.hello} {select(b.occasion, occasion, setOccasion, occasions)} {b.on}{' '}
          <span className="blank blank-date">
            {/* ko'rinadigan sana — o'zimizniki; ustida shaffof haqiqiy maydon (telefon taqvimi ochiladi) */}
            <span aria-hidden="true">{date ? spoken : b.date}</span>
            <input type="date" aria-label={b.date} min={today()} value={date} onClick={(event) => { try { event.currentTarget.showPicker?.(); } catch { /* eski brauzer — o'zi ochadi */ } }} onChange={(event) => { setDate(event.target.value); setCopied(false); }} />
          </span>{' '}
          {b.in} {select(b.place, place, setPlace, places)}{b.end}
        </div>
        <div className="mt-10 flex flex-wrap gap-3 lg:mt-14">
          {contacts.email && <a href={mail} className="btn btn-soot max-sm:w-full"><Mail size={19} strokeWidth={1.6} aria-hidden="true" />{b.email}</a>}
          {contacts.dmUrl && <a href={contacts.dmUrl} onClick={copy} target="_blank" rel="noopener noreferrer" className="btn btn-line max-sm:w-full"><InstagramIcon size={19} />{b.dm}</a>}
        </div>
        <p role="status" className="mt-4 min-h-7 text-[16px]">{copied ? b.copied : ''}</p>
        {contacts.email && <a href={`mailto:${contacts.email}`} className="link mt-6 inline-block py-2 text-[18px] lg:text-[21px]">{contacts.email}</a>}
      </div>
    </section>
  );
}
