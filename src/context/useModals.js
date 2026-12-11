import { createContext, useContext } from 'react';

export const ModalContext = createContext(null);

export function useModals() {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error('useModals must be used inside a ModalProvider');
  }
  return ctx;
}
