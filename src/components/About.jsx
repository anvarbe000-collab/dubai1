import Reveal from './Reveal';
import { useLanguage } from '../i18n/useLanguage';
import { useContent } from '../data/context';

export default function About() {
  const { t, lang } = useLanguage();
  const { content } = useContent();
  const { portrait } = content.images;
  return (
    <section id="about" className="bg-porcelain py-20 lg:py-36">
      <div className="wrap">
        <Reveal as="figure">
          <blockquote className="quote">{t.about.quote}</blockquote>
          <figcaption className="mt-6 text-[17px] text-muted">{t.about.source}</figcaption>
        </Reveal>
        <div className="mt-16 grid gap-12 lg:mt-28 lg:grid-cols-12 lg:gap-8">
          {portrait && <img src={portrait} alt={content.brand.name[lang]} loading="lazy" className="w-full lg:col-span-4" />}
          <p className={`max-w-[38ch] text-[20px] lg:text-[24px] lg:leading-normal ${portrait ? 'lg:col-span-4' : 'lg:col-span-6'}`}>{t.about.text}</p>
          <ul className={`grid content-start gap-7 ${portrait ? 'lg:col-span-4' : 'lg:col-span-5 lg:col-start-8'}`}>
            {content.press.map((item) => (
              <li key={item.id}>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="group block py-1">
                  <span className="link text-[20px]">{item[lang].name}</span>
                  <span className="mt-1.5 block text-muted">{item[lang].text}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
