/** 800000 → «800 000» */
export const sum = (value) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/**
 * Narx matni: { amount, to?, cur: 'kgs' | 'usd', from?, note? }; amount 0 — «bepul» →
 *   uz: «800 000 – 1 000 000 so'm», «150 $ dan»; ru: «от 150 $».
 *   Bo'shliqlar uzilmaydigan — narx qator oxirida bo'linmasin.
 */
export function formatPrice(item, lang, text) {
  if (!Number.isFinite(item?.amount)) return '';
  if (item.amount === 0) return text.free || '0';
  const unit = item.cur === 'usd' ? '$' : text.sum;
  const value = item.to ? `${sum(item.amount)} – ${sum(item.to)}` : sum(item.amount);
  let out = `${value} ${unit}`;
  if (item.from) out = lang === 'ru' ? `${text.fromRu} ${out}` : `${out} ${text.from}`;
  return out.replace(/ /g, ' ');
}

/**
 * Medal uchun ixcham narx: katta raqam + kichik birlik.
 *   800 $ → { big: '800', unit: '$' }; 600 000 so'm → { big: '600', unit: 'ming so'm' }
 */
export function medalPrice(item, lang, text) {
  if (!Number.isFinite(item?.amount)) return null;
  if (item.cur === 'usd') return { big: sum(item.amount), unit: '$' };
  if (item.amount >= 1000 && item.amount % 1000 === 0) {
    return { big: sum(item.amount / 1000), unit: lang === 'ru' ? `тыс. ${text.sum}` : `ming ${text.sum}` };
  }
  return { big: sum(item.amount), unit: text.sum };
}

/** Podium/lavha matni: { num: 10000, plus: true, uz: { value: '' } } → «10 000+» */
export function statText(stat, lang) {
  const value = stat[lang]?.value || '';
  if (!Number.isFinite(stat.num)) return value;
  return `${sum(stat.num)}${stat.plus ? '+' : ''}${value ? ` ${value}` : ''}`;
}
