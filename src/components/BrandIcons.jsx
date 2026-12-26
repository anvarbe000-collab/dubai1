/**
 * Иконки соцсетей.
 * В lucide-react больше нет брендовых иконок, поэтому рисуем их сами —
 * это ещё и легче: никакого лишнего веса в бандле.
 */

const base = (size, className, strokeWidth = 2) => ({
  viewBox: '0 0 24 24',
  width: size,
  height: size,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  className,
});

export function InstagramIcon({ size = 24, className = '' }) {
  return (
    <svg {...base(size, className)}>
      <rect x="2" y="2" width="20" height="20" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TelegramIcon({ size = 24, className = '', strokeWidth = 1.9 }) {
  return (
    <svg {...base(size, className, strokeWidth)}>
      <path d="M21.4 3.6 2.9 10.7c-.9.35-.87 1.63.04 1.94l4.6 1.55 1.8 5.3c.28.83 1.36 1.02 1.9.34l2.4-3 4.5 3.3c.66.48 1.6.12 1.77-.68l3.1-14.6c.17-.8-.62-1.5-1.4-1.2z" />
      <path d="m7.55 14.2 10.6-7.6-6.9 8.5-.15 4" />
    </svg>
  );
}

export function YoutubeIcon({ size = 24, className = '', strokeWidth = 1.9 }) {
  return (
    <svg {...base(size, className, strokeWidth)}>
      <rect x="2" y="5" width="20" height="14" rx="4.5" />
      <path d="M10.4 9.3v5.4l4.6-2.7z" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Qosh — ikkita ingichka chiziq. Uning kasbini bitta belgi bilan aytadi.
 * `strokeWidth` kattaroq o'lchamlarda nozikroq qilib berilishi mumkin.
 */
export function BrowIcon({ size = 48, className = '', strokeWidth = 1.5 }) {
  return (
    <svg
      viewBox="0 0 64 26"
      width={size}
      height={(size * 26) / 64}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 17C11 6.5 26 2.5 43 6.5c7 1.6 13 4.4 18 8.5" />
      <path d="M6 21.5C14 13.5 27 10 41 12.6c7 1.3 13 3.5 20 2.4" />
    </svg>
  );
}

/** TikTok: нота из восьмёрки с «хвостом». */
export function TiktokIcon({ size = 24, className = '', strokeWidth = 1.9 }) {
  return (
    <svg {...base(size, className, strokeWidth)}>
      <path d="M14.2 3v9.9a3.6 3.6 0 1 1-3.1-3.57" />
      <path d="M14.2 4.3c.5 2.2 2 3.6 4.3 3.8" />
    </svg>
  );
}

export function FacebookIcon({ size = 24, className = '', strokeWidth = 1.9 }) {
  return (
    <svg {...base(size, className, strokeWidth)}>
      <path d="M14.8 21v-7.6h2.6l.5-3h-3.1V8.5c0-.9.3-1.5 1.6-1.5h1.6V4.3A21 21 0 0 0 15.6 4c-2.4 0-4 1.4-4 4.1v2.3H9v3h2.6V21" />
    </svg>
  );
}

/** Threads: «@»-образный знак одной линией. */
export function ThreadsIcon({ size = 24, className = '', strokeWidth = 1.9 }) {
  return (
    <svg {...base(size, className, strokeWidth)}>
      <path d="M17.6 8.3C16.7 5.6 14.6 4 11.9 4 8 4 5.5 6.9 5.5 12s2.5 8 6.4 8c3.1 0 5.6-1.8 5.6-4.6 0-2.3-1.7-3.9-4.6-3.9-2.3 0-3.6 1.1-3.6 2.6 0 1.4 1.1 2.4 2.7 2.4 2.4 0 3.4-2 3.4-4.8 0-.6 0-1.1-.1-1.6" />
    </svg>
  );
}

/** Lablar — kontur va o'rta chiziq (lucide'da yo'q) */
export function LipsIcon({ size = 24, className = '', strokeWidth = 1.5 }) {
  return (
    <svg {...base(size, className, strokeWidth)}>
      <path d="M2 12c2.2-2.6 4.6-5 7-5 1.3 0 2.2.7 3 1.4.8-.7 1.7-1.4 3-1.4 2.4 0 4.8 2.4 7 5-2.4 3.2-5.6 5.5-10 5.5S4.4 15.2 2 12z" />
      <path d="M2 12c3.3.6 6.7.9 10 .9s6.7-.3 10-.9" />
    </svg>
  );
}

/** WhatsApp: gapirish pufagi ichida trubka */
export function WhatsappIcon({ size = 24, className = '', strokeWidth = 1.9 }) {
  return (
    <svg {...base(size, className, strokeWidth)}>
      <path d="M3.5 20.5 4.8 16A8.6 8.6 0 1 1 8 19.3z" />
      <path d="M9.2 8.6c.2-.5.6-.6 1-.5l.6 1.4c.1.3 0 .6-.2.8l-.5.5c.6 1.2 1.6 2.2 2.8 2.8l.5-.5c.2-.2.5-.3.8-.2l1.4.6c.2.4 0 .9-.5 1.1-2.6 1-6.9-3.3-5.9-6z" />
    </svg>
  );
}
