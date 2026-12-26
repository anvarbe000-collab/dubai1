import { useCallback, useEffect, useMemo, useState } from 'react';
import { LanguageContext } from './context';
import { defaultLanguage, languages } from '../data/content';
import { useContent } from '../data/context';

const STORAGE_KEY = 'aizaq:lang';
const DEFAULT_LANG = defaultLanguage; // задаётся в src/data/content.js

/** Til: tanlangani → aks holda inglizcha (mijozning o'zi inglizcha yozadi) */
function detectLanguage() {
  if (typeof window === 'undefined') return DEFAULT_LANG;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && languages.some((item) => item.id === saved)) return saved;
  } catch {
    // localStorage может быть недоступен (приватный режим) — не страшно.
  }

  return DEFAULT_LANG;
}

export function LanguageProvider({ children }) {
  const { content } = useContent();
  const { ui } = content;
  const [lang, setLangState] = useState(detectLanguage);

  const setLang = useCallback((next) => {
    if (!languages.some((item) => item.id === next)) return;
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Не смогли запомнить выбор — язык всё равно переключится.
    }
  }, []);

  // Держим <html lang>, заголовок вкладки и description в актуальном языке —
  // это важно и для доступности, и для превью ссылки.
  useEffect(() => {
    const meta = ui[lang].meta;
    // til kodi content.js dagi `html` maydonidan
    const current = languages.find((item) => item.id === lang);
    document.documentElement.lang = current?.html ?? lang;
    document.documentElement.dir = current?.dir ?? 'ltr';
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [lang, ui]);

  const value = useMemo(
    () => ({ lang, setLang, t: ui[lang], languages }),
    [lang, setLang, ui],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
