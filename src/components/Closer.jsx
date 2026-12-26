import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/useLanguage';
import { useContent } from '../data/context';

/** Bo'lim ekranda turadi, sahifa surilgan sari surat labgacha yaqinlashadi (--zoom), yozuv uch bosqichda almashadi */
export default function Closer() {
  const { t } = useLanguage();
  const { content } = useContent();
  const { images } = content;
  const track = useRef(null);
  const photo = useRef(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const box = track.current.getBoundingClientRect();
      const room = box.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -box.top / room));
      // boshida va oxirida bir oz to'xtab turadi
      const k = Math.min(1, Math.max(0, (p - 0.08) / 0.8));
      photo.current.style.transform = `scale(${(2.8 ** k).toFixed(4)})`;
      setStep(k < 0.3 ? 0 : k < 0.75 ? 1 : 2);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(draw); };
    draw();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const words = [t.closer.far, t.closer.mid, t.closer.near];
  return (
    <section ref={track} className="closer">
      <div className="closer-stage">
        <div className="closer-frame">
          <img ref={photo} src={images.closer} srcSet={images.closerSmall ? `${images.closerSmall} 1500w, ${images.closer} 3273w` : undefined} sizes="(min-width: 1024px) 150vw, 130vw" alt={t.closer.photoAlt} width="3273" height="4096" loading="lazy" className="closer-photo" />
        </div>
        <div className="closer-text">
          <h2 className="title grid">
            {words.map((word, index) => <span key={index} className={`closer-word ${index === step ? 'is-on' : ''}`}>{word}</span>)}
          </h2>
          <p className="mt-4 max-w-[30ch] text-[18px] lg:mt-6 lg:text-[21px]">{t.closer.text}</p>
        </div>
      </div>
    </section>
  );
}
