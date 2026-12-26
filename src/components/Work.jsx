import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { useLanguage } from '../i18n/useLanguage';
import { useContent } from '../data/context';

/** @nikneymlar arabcha matnda ham chapdan o'ngga turadi */
const handles = (line) => line.split(/(@[\w.]+)/).map((part, index) => (index % 2 ? <bdi key={index} dir="ltr">{part}</bdi> : part));
const lines = (text = '') => text.split('|').map((line) => line.trim()).filter(Boolean);

export default function Work() {
  const { t, lang } = useLanguage();
  const { content } = useContent();
  return (
    <section id="work" className="bg-porcelain py-20 lg:py-36">
      <div className="wrap">
        <h2 className="title">{t.work.title}</h2>
        {content.features.map((item, index) => {
          const text = item[lang];
          return (
            <article key={item.id} className={`feature ${item.image2 ? 'has-two' : ''} ${index % 2 ? 'is-flipped' : ''}`}>
              {item.image && <Reveal className="feature-main"><img src={item.image} alt={`${text.title}. ${text.text}`} loading="lazy" className="w-full" /></Reveal>}
              <div className="feature-side">
                {item.image2 && <Reveal delay={120} className="feature-second"><img src={item.image2} alt="" loading="lazy" className="w-full" /></Reveal>}
                <div>
                  <h3 className="text-[32px] leading-tight font-normal lg:text-[44px]">{text.title}</h3>
                  <p className="mt-3 max-w-[30ch] text-[18px] lg:text-[20px]">{text.text}</p>
                  <ul className="mt-5 text-[16px] text-muted">{lines(text.credits).map((line) => <li key={line}>{handles(line)}</li>)}</ul>
                  {item.url && <a href={item.url} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-block py-2.5">{t.work.open}</a>}
                </div>
              </div>
            </article>
          );
        })}
        {content.credits.length > 0 && (
          <div className="mt-24 lg:mt-40">
            <h3 className="mb-6 text-[26px] font-normal lg:text-[32px]">{t.work.also}</h3>
            <ul className="border-t border-line">
              {content.credits.map((item) => {
                const Row = item.url ? 'a' : 'div';
                return (
                  <li key={item.id} className="border-b border-line">
                    <Row {...(item.url && { href: item.url, target: '_blank', rel: 'noopener noreferrer' })} className="credit">
                      <span className="credit-client">{item[lang].client}</span>
                      <span className="credit-who">{handles(item[lang].who)}</span>
                      <span className="credit-year">{item.year}</span>
                      {item.url && <ArrowUpRight size={22} strokeWidth={1.4} aria-hidden="true" className="credit-arrow rtl:-scale-x-100" />}
                    </Row>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
