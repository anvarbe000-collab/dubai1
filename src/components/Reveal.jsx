import { useReveal } from '../hooks/useReveal';

/**
 * Aylantirganda paydo bo'lish uchun o'ram.
 *
 * @param {string} anim  ko'rinish turi: 'up' | 'scale' | 'unfold' | 'swing-l' | 'swing-r' | 'none'
 *                       (uslublar — src/index.css, «Aylantirganda paydo bo'lish»)
 * @param {number} delay kechikish, ms — qo'shni elementlar «zinapoya» bo'lib chiqadi
 */
export default function Reveal({ children, anim = 'up', delay = 0, threshold, rootMargin, className = '', as: Tag = 'div', ...rest }) {
  const [ref, visible] = useReveal({ delay, ...(threshold !== undefined && { threshold }), ...(rootMargin && { rootMargin }) });

  // is-visible holat orqali ham qo'yiladi — React className'ni yangilaganda o'chib ketmasin
  return (
    <Tag ref={ref} data-anim={anim} className={`reveal ${className} ${visible ? 'is-visible' : ''}`} {...rest}>
      {children}
    </Tag>
  );
}
