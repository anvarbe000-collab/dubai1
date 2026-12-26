import { createContext } from 'react';

/**
 * Контекст языка. Живёт в отдельном файле, чтобы Fast Refresh
 * не ломался: провайдер-компонент и хук лежат по своим файлам.
 */
export const LanguageContext = createContext(null);
