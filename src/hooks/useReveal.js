import { useEffect, useRef, useState } from 'react';

/**
 * Scroll-reveal на Intersection Observer (без библиотек).
 *
 * Элементу нужно поставить класс `reveal` (стили — в src/index.css).
 * Когда элемент появляется на экране, хук добавляет ему класс `is-visible`.
 *
 * Использование:
 *   const [ref, visible] = useReveal();
 *   <div ref={ref} className="reveal">…</div>
 *
 * @param {Object}  options
 * @param {number}  options.threshold  какая доля элемента должна быть видна (0–1)
 * @param {string}  options.rootMargin запас срабатывания, напр. '0px 0px -10% 0px'
 * @param {boolean} options.once       сработать один раз и отключиться
 * @param {number}  options.delay      задержка появления в мс (для «лесенки»)
 * @returns {[React.RefObject, boolean]} [ref для элемента, видим ли он сейчас]
 */
export function useReveal({
  threshold = 0.15,
  rootMargin = '0px 0px -8% 0px',
  once = true,
  delay = 0,
} = {}) {
  const ref = useRef(null);
  // Если IntersectionObserver недоступен (очень старый браузер) —
  // считаем элемент видимым сразу, чтобы контент не пропал.
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (delay) el.style.transitionDelay = `${delay}ms`;

    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            entry.target.classList.remove('is-visible');
            setVisible(false);
          }
        });
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once, delay]);

  return [ref, visible];
}

export default useReveal;
