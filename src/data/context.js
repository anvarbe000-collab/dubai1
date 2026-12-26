import { createContext, useContext } from 'react';

export const ContentContext = createContext(null);

/** { content — saytda ishlatiladigan (havolalar hisoblangan), raw — saqlanadigan, setRaw } */
export function useContent() {
  return useContext(ContentContext);
}
