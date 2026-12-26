import { useLanguage } from '../i18n/useLanguage';
import { useContent } from '../data/context';

/** Suratning studiya devori sahifa foniga aylanadi: chegarasi niqob bilan erib ketadi */
export default function Hero() {
  const { t, lang } = useLanguage();
  const { content } = useContent();
  return (
    <section id="top" className="hero">
      <img src={content.images.hero} alt={t.hero.photoAlt} width="1300" height="1733" fetchPriority="high" className="hero-photo" />
      <div className="hero-text">
        <h1 className="hero-name">{content.brand.name[lang].split(' ').map((word) => <span key={word} className="block">{word} </span>)}</h1>
        <p className="mt-4 text-[18px] lg:mt-8 lg:text-[21px]">{t.hero.role}</p>
        <p className="mt-1 text-[16px] text-slate lg:mt-2 lg:text-[18px]">{t.hero.clients}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2 lg:mt-10">
          <a href="#book" className="btn btn-soot">{t.hero.book}</a>
          <a href="#work" className="link py-2.5">{t.hero.work}</a>
        </div>
      </div>
    </section>
  );
}
