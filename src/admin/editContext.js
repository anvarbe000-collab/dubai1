import { createContext, useContext } from 'react';

/** Admin rejimida: { open(sectionId) }; oddiy saytda — null */
export const EditContext = createContext(null);

export function useEdit() {
  return useContext(EditContext);
}
