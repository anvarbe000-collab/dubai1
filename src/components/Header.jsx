import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/useLanguage';
import { useContent } from '../data/context';

/** Shapka: birinchi ekranda shaffof; pastda oq fon va ism chiqadi. Uchta havola — telefonda ham menyusiz sig'adi */
export default function Header() {
  const { t, lang, setLang, languages } = useLanguage();
  const { content } = useContent();
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const other = languages.find((item) => item.id !== lang);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top,0px)] transition-colors duration-300 ${solid ? 'bg-porcelain' : ''}`}>
      <div className="wrap flex h-16 items-center gap-1 sm:gap-3">
        <a href="#top" tabIndex={solid ? 0 : -1} aria-hidden={!solid} className={`me-auto text-[16px] font-medium whitespace-nowrap transition-opacity duration-300 ${solid ? '' : 'pointer-events-none opacity-0'}`}>
          {content.brand.name[lang]}
        </a>
        <nav className="flex items-center text-[16px]">
          <a href="#work" className="nav-link max-sm:hidden">{t.nav.work}</a>
          <a href="#about" className="nav-link max-sm:hidden">{t.nav.about}</a>
          <button type="button" onClick={() => setLang(other.id)} lang={other.id} aria-label={`${t.langLabel}: ${other.id === 'ar' ? 'العربية' : 'English'}`} className={`nav-link ${solid ? '' : 'max-lg:rounded-full max-lg:bg-white/80'}`}>
            {other.id === 'ar' ? 'عربي' : 'English'}
          </button>
          <a href="#book" className={`btn ms-2 !min-h-11 !px-5 ${solid ? 'btn-soot' : 'btn-white'}`}>{t.nav.book}</a>
        </nav>
      </div>
    </header>
  );
}
