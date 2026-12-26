/**
 * Aiza Qureshi (@aiza_q) — makiyaj ustasi, Dubay va London. Tillar: inglizcha (sukut) va arabcha (RTL).
 *
 * MANBALAR:
 *  - Instagram bio: Dubai | London | International, aizaqmakeup@gmail.com, «DM | Email for bookings».
 *  - Ishlar: uning va hamkorlarining ochiq postlari (har birida `url`).
 *  - SheerLuxe Middle East: 2024-10-22 maqola va SL Directory — tajriba, iqtibos.
 *  - ANT Management sahifasi — agentlik.
 */
export const languages = [
  { id: 'en', label: 'EN', html: 'en', dir: 'ltr' },
  { id: 'ar', label: 'ع', html: 'ar', dir: 'rtl' },
];
export const defaultLanguage = 'en';

export const brand = { name: { en: 'Aiza Qureshi', ar: 'آيزا قريشي' } };

export const contacts = { instagram: 'aiza_q', email: 'aizaqmakeup@gmail.com' };

/** Katta ishlar: suratli. `credits` — qatorlar | bilan */
export const features = [
  {
    id: 'refy', url: 'https://www.instagram.com/sheena____golani/p/Dg2EKUcoITH/', image: '/refy-c09af1e9.webp', image2: '/refy-lips-0cc7f6eb.webp',
    en: { title: 'REFY', text: 'Brushed brows, bare skin and one lip pencil.', credits: 'Photography and direction @sheena____golani|Model @chrismartinsworldd|Hair and makeup @aiza_q' },
    ar: { title: 'REFY', text: 'حواجب مرتّبة، بشرة طبيعية، وقلم شفاه واحد.', credits: 'التصوير والإخراج @sheena____golani|العارضة @chrismartinsworldd|الشعر والمكياج @aiza_q' },
  },
  {
    id: 'kayali', url: 'https://www.instagram.com/aiza_q/p/Dewr5EqjjeC/', image: '/kayali-6848a5f2.webp', image2: '',
    en: { title: 'KAYALI', text: 'Pistachio skin and juicy lips.', credits: 'On @ameniesseibi|Makeup @aiza_q' },
    ar: { title: 'KAYALI', text: 'إطلالة بنكهة الفستق وشفاه لامعة.', credits: 'الإطلالة على @ameniesseibi|المكياج @aiza_q' },
  },
];

export const credits = [
  { id: 'vogue', url: 'https://www.instagram.com/aiza_q/p/DVBzdHBEgk-/', year: '2026', en: { client: 'Vogue Arabia', who: 'Yasmina El-Abd' }, ar: { client: 'ڤوغ العربية', who: 'ياسمينا العبد' } },
  { id: 'hm', url: 'https://www.instagram.com/aamirnaveedhair/p/DhVqmnvAEpA/', year: '2026', en: { client: 'H&M × Elie Saab', who: 'Naïka' }, ar: { client: 'H&M × إيلي صعب', who: 'نايكا' } },
  { id: 'kayali2', url: 'https://www.instagram.com/aiza_q/p/DeJXE8Kjmom/', year: '2026', en: { client: 'KAYALI', who: '@loginasalah' }, ar: { client: 'KAYALI', who: '@loginasalah' } },
  { id: 'guepard', url: 'https://www.instagram.com/aiza_q/reel/DhIQ8RdMD_F/', year: '2026', en: { client: 'Le Guépard, Dubai', who: '@vmtedesco_' }, ar: { client: 'لو غيبار، دبي', who: '@vmtedesco_' } },
];

export const press = [
  { id: 'kit', url: 'https://sheerluxe.me/beauty/everything-this-cool-makeup-artist-has-in-her-kit', en: { name: 'SheerLuxe Middle East', text: 'Everything she keeps in her kit' }, ar: { name: 'شيرلوكس الشرق الأوسط', text: 'كل ما في حقيبة مكياجها' } },
  { id: 'ant', url: 'https://antmgmt.com/dubai/creatives/aiza-qureshi', en: { name: 'ANT Management', text: 'Agency for campaigns and shows' }, ar: { name: 'ANT Management', text: 'الوكالة للحملات والعروض' } },
];

export const ui = {
  en: {
    meta: { title: 'Aiza Qureshi, makeup artist in Dubai and London', description: 'Makeup for weddings, campaigns and red carpets. Vogue Arabia, KAYALI, REFY, H&M × Elie Saab. Book by email or Instagram.' },
    langLabel: 'Language',
    nav: { work: 'Work', about: 'About', book: 'Book' },
    hero: { role: 'Makeup artist. Dubai, London, anywhere.', clients: 'Vogue Arabia, KAYALI, REFY, H&M × Elie Saab', book: 'Book a date', work: 'See the work', photoAlt: 'Close profile of a model with luminous skin, rosy cheeks and glossy lips' },
    closer: { far: 'Across the room', mid: 'At arm’s length', near: 'As close as a kiss', text: 'Good makeup holds at every distance.', photoAlt: 'Model in white with natural makeup, hand at her chin' },
    work: { title: 'Work', also: 'Also', open: 'View on Instagram' },
    faces: { title: 'Different faces. Their own skin.', text: 'Straight from the makeup chair.', pause: 'Pause video', play: 'Play video', alt: 'Video: portraits of models in finished makeup' },
    about: { quote: 'Luminous bases, clean contours and just the right amount of drama.', source: 'SheerLuxe Middle East', text: 'Aiza has been a makeup artist for over 20 years. She works on brides, beauty campaigns and red carpets, from Dubai to London.' },
    book: {
      title: 'Tell me the date',
      hello: 'Hello Aiza, I need makeup for', on: 'on', in: 'in', end: '.',
      occasions: 'a wedding|an event|a campaign|an editorial|a red carpet', places: 'Dubai|London|another city', date: 'Date', occasion: 'Occasion', place: 'City', noDate: 'a date to be agreed',
      email: 'Send by email', dm: 'Send on Instagram', copied: 'Message copied. Paste it into the chat.', subject: 'Makeup booking',
    },
    footer: { rights: 'All rights reserved' },
  },
  ar: {
    meta: { title: 'آيزا قريشي، خبيرة مكياج في دبي ولندن', description: 'مكياج للأعراس والحملات والسجادة الحمراء. ڤوغ العربية، KAYALI، REFY، H&M × إيلي صعب. الحجز عبر البريد أو إنستغرام.' },
    langLabel: 'اللغة',
    nav: { work: 'الأعمال', about: 'عنها', book: 'الحجز' },
    hero: { role: 'خبيرة مكياج. دبي، لندن، وأي مكان.', clients: 'ڤوغ العربية، KAYALI، REFY، إيلي صعب × H&M', book: 'احجزي موعداً', work: 'شاهدي الأعمال', photoAlt: 'صورة جانبية قريبة لعارضة ببشرة مضيئة وخدود وردية وشفاه لامعة' },
    closer: { far: 'من آخر الغرفة', mid: 'على مسافة ذراع', near: 'عن قرب شديد', text: 'المكياج الجيد يبقى جميلاً من كل مسافة.', photoAlt: 'عارضة بملابس بيضاء ومكياج طبيعي ويدها عند ذقنها' },
    work: { title: 'الأعمال', also: 'أيضاً', open: 'على إنستغرام' },
    faces: { title: 'وجوه مختلفة، ولكل وجه بشرته.', text: 'مباشرة من كرسي المكياج.', pause: 'إيقاف الفيديو', play: 'تشغيل الفيديو', alt: 'فيديو: صور عارضات بعد اكتمال المكياج' },
    about: { quote: 'بشرة مضيئة، ملامح محددة بنعومة، وقدر مناسب تماماً من الجرأة.', source: 'شيرلوكس الشرق الأوسط', text: 'تعمل آيزا في المكياج منذ أكثر من 20 عاماً، مع العرائس وحملات الجمال والسجادة الحمراء، من دبي إلى لندن.' },
    book: {
      title: 'أخبريني بالموعد',
      hello: 'مرحباً آيزا، أحتاج إلى مكياج من أجل', on: 'بتاريخ', in: 'في', end: '.',
      occasions: 'حفل زفاف|مناسبة|حملة إعلانية|جلسة تصوير|سجادة حمراء', places: 'دبي|لندن|مدينة أخرى', date: 'التاريخ', occasion: 'المناسبة', place: 'المدينة', noDate: 'موعد نتفق عليه',
      email: 'إرسال بالبريد', dm: 'إرسال عبر إنستغرام', copied: 'تم نسخ الرسالة. الصقيها في المحادثة.', subject: 'حجز مكياج',
    },
    footer: { rights: 'جميع الحقوق محفوظة' },
  },
};

/** Nomlarni `npm run images` yozadi. `portrait` bo'sh — Aizaning o'z surati kelganda /admin'dan qo'yiladi */
export const images = { hero: '/hero-a7b7e2ba.webp', closer: '/closer-41754340.webp', closerSmall: '/closer-s-4d8133ae.webp', portrait: '' };
export const videos = { faces: '/faces-487100ba.mp4', facesPoster: '/faces-poster-3ce7bbc3.webp', look: '/look-9d345bb3.mp4', lookPoster: '/look-poster-d2c2ab9f.webp' };

/** Tuzilma versiyasi: boshqa versiyada saqlangan admin ma'lumoti e'tiborsiz qoldiriladi */
export const PRICES_VERSION = 6;

export const defaultContent = { pricesVersion: PRICES_VERSION, brand, contacts, features, credits, press, ui, images, videos };
