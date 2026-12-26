import { newId } from './path';

/**
 * Har bir bo'lim tahrirlash panelida nimalar bor. Yo'llar content.js dagi defaultContent bo'yicha;
 * `{lang}` bo'lgan yo'l — ikki maydon (EN va AR). Admin yozuvlari — o'zbekcha.
 *   text | textarea | number | check | select | image | map — maydonlar
 *   group — sarlavha ostidagi maydonlar; list — qo'shish / o'chirish / joyini almashtirish
 */
const ui = (key, label, type = 'text') => ({ type, path: `ui.{lang}.${key}`, label });
const group = (label, ...fields) => ({ type: 'group', label, fields });
const both = (value) => ({ en: { ...value }, ar: { ...value } });

export const sections = {
  hero: {
    title: 'Birinchi ekran',
    fields: [
      group('Surat va ism',
        { type: 'image', path: 'images.hero', label: 'Katta surat (o‘ng tomoni och lavanda rang bo‘lsa, fonga qo‘shilib ketadi)', max: 1600 },
        { type: 'text', path: 'brand.name.{lang}', label: 'Ism' }, ui('hero.role', 'Kim', 'textarea'), ui('hero.clients', 'Brendlar qatori'), ui('hero.book', 'Bron tugmasi'), ui('hero.work', '«Ishlarini ko‘rish»')),
      group('Aloqa',
        { type: 'text', path: 'contacts.email', label: 'Email (bron xati shu yerga boradi)' },
        { type: 'text', path: 'contacts.instagram', label: 'Instagram nikneym', hint: '@ siz' }),
      group('Menyu', ui('nav.work', 'Ishlar'), ui('nav.about', 'U haqida'), ui('nav.book', 'Bron')),
      group('Google va link ko‘rinishi', ui('meta.title', 'Sahifa nomi'), ui('meta.description', 'Tavsif', 'textarea')),
      group('Kichik yozuvlar', ui('hero.photoAlt', 'Surat tavsifi'), ui('langLabel', 'Til tanlash yozuvi'), ui('footer.rights', '«Barcha huquqlar himoyalangan»')),
    ],
  },
  closer: {
    title: 'Yaqinlashadigan surat',
    fields: [
      { type: 'image', path: 'images.closer', label: 'Surat (iloji boricha katta: yaqinlashganda ham tiniq tursin)', max: 2600 },
      { type: 'image', path: 'images.closerSmall', label: 'Shu suratning telefon uchun nusxasi', max: 1500 },
      ui('closer.far', '1-yozuv (uzoqdan)'), ui('closer.mid', '2-yozuv (o‘rtadan)'), ui('closer.near', '3-yozuv (yaqindan)'), ui('closer.text', 'Doimiy matn', 'textarea'), ui('closer.photoAlt', 'Surat tavsifi'),
    ],
  },
  work: {
    title: 'Ishlar',
    fields: [
      ui('work.title', 'Sarlavha'),
      { type: 'list', path: 'features', label: 'Suratli ishlar', title: (item) => item.en?.title, make: () => ({ id: newId(), url: '', image: '', image2: '', ...both({ title: '', text: '', credits: '' }) }), fields: [{ type: 'image', path: 'image', label: 'Surat', max: 1600 }, { type: 'image', path: 'image2', label: 'Ikkinchi surat (bo‘sh bo‘lishi mumkin)', max: 1400 }, { type: 'text', path: '{lang}.title', label: 'Brend' }, { type: 'textarea', path: '{lang}.text', label: 'Matn' }, { type: 'textarea', path: '{lang}.credits', label: 'Jamoa (qatorlar | bilan)' }, { type: 'text', path: 'url', label: 'Post havolasi' }] },
      ui('work.also', '«Shuningdek»'),
      { type: 'list', path: 'credits', label: 'Boshqa ishlar ro‘yxati', title: (item) => item.en?.client, make: () => ({ id: newId(), url: '', year: '', ...both({ client: '', who: '' }) }), fields: [{ type: 'text', path: '{lang}.client', label: 'Brend yoki jurnal' }, { type: 'text', path: '{lang}.who', label: 'Kim bilan' }, { type: 'text', path: 'year', label: 'Yil' }, { type: 'text', path: 'url', label: 'Post havolasi' }] },
      ui('work.open', '«Instagram’da ko‘rish»'),
    ],
  },
  faces: {
    title: 'Videolar',
    fields: [
      ui('faces.title', 'Sarlavha', 'textarea'), ui('faces.text', 'Matn', 'textarea'),
      { type: 'text', path: 'videos.faces', label: 'Katta video manzili (.mp4)', hint: 'Yangi videoni kod orqali qo‘yish kerak; bo‘sh bo‘lsa ko‘rinmaydi' },
      { type: 'text', path: 'videos.look', label: 'Kichik video manzili (.mp4)' },
      group('Kichik yozuvlar', ui('faces.pause', '«To‘xtatish»'), ui('faces.play', '«Ijro etish»'), ui('faces.alt', 'Video tavsifi')),
    ],
  },
  about: {
    title: 'U haqida',
    fields: [
      { type: 'image', path: 'images.portrait', label: 'Aizaning o‘z surati (bo‘sh bo‘lsa ko‘rinmaydi)', max: 1400 },
      ui('about.quote', 'Iqtibos', 'textarea'), ui('about.source', 'Kimdan'), ui('about.text', 'Matn', 'textarea'),
      { type: 'list', path: 'press', label: 'Matbuot va agentlik', title: (item) => item.en?.name, make: () => ({ id: newId(), url: '', ...both({ name: '', text: '' }) }), fields: [{ type: 'text', path: '{lang}.name', label: 'Nomi' }, { type: 'text', path: '{lang}.text', label: 'Matn' }, { type: 'text', path: 'url', label: 'Havola' }] },
    ],
  },
  book: {
    title: 'Bron',
    fields: [
      ui('book.title', 'Sarlavha'),
      group('Xat jumlasi', ui('book.hello', 'Boshi'), ui('book.occasions', 'Tadbirlar (| bilan)', 'textarea'), ui('book.on', 'Sanadan oldingi so‘z'), ui('book.in', 'Shahardan oldingi so‘z'), ui('book.places', 'Shaharlar (| bilan)'), ui('book.end', 'Oxiri'), ui('book.noDate', 'Sana tanlanmasa')),
      group('Tugmalar', ui('book.email', 'Email tugmasi'), ui('book.dm', 'Instagram tugmasi'), ui('book.copied', 'Nusxa olindi yozuvi'), ui('book.subject', 'Email mavzusi')),
      group('Kichik yozuvlar', ui('book.occasion', 'Tadbir maydoni nomi'), ui('book.date', 'Sana maydoni nomi'), ui('book.place', 'Shahar maydoni nomi')),
    ],
  },
};
