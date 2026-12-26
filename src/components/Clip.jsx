import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';

/** Ovozsiz aylanma video: faqat ekranda ko'ringanda yuklanadi va o'ynaydi; to'xtatish tugmasi bor.
 *  iPhone quvvat tejash rejimida o'zi boshlanmaydi — poster va «ijro» tugmasi qoladi */
export default function Clip({ src, poster, className = '', width, height }) {
  const { t } = useLanguage();
  const ref = useRef(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    stopped.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { if (!stopped.current) video.play().catch(() => {}); } else video.pause();
    }, { threshold: 0.2 });
    watch.observe(video);
    return () => watch.disconnect();
  }, [src]);

  const toggle = () => {
    const video = ref.current;
    stopped.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };
  return (
    <div className={`relative ${className}`}>
      <video ref={ref} src={src} poster={poster} width={width} height={height} muted loop playsInline preload="none" aria-label={t.faces.alt} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} className="block h-auto w-full" />
      <button type="button" onClick={toggle} aria-label={playing ? t.faces.pause : t.faces.play} className="absolute end-3 bottom-3 grid h-11 w-11 place-items-center rounded-full bg-white/85 text-ink">
        {playing ? <Pause size={18} strokeWidth={1.6} /> : <Play size={18} strokeWidth={1.6} />}
      </button>
    </div>
  );
}
