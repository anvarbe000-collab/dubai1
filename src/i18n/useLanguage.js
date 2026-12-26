import { useContext } from 'react';
import { LanguageContext } from './context';

/**
 * Доступ к языку из любого компонента.
 *
 *   const { lang, setLang, t } = useLanguage();
 *
 *   t    — тексты текущего языка (см. ui в src/data/content.js)
 *   lang — 'uz' | 'ru'. Пригодится для списков вида item[lang]
 */
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage используется вне <LanguageProvider>');
  return ctx;
}

export default useLanguage;
