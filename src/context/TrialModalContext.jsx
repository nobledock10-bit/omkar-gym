import { createContext, useCallback, useContext, useState } from 'react';

const TrialModalContext = createContext(null);

export function TrialModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState({ goal: 'Strength', contextNote: '' });

  const openTrialModal = useCallback((options = {}) => {
    setPrefill({
      goal: options.goal || 'Strength',
      contextNote: options.contextNote || '',
    });
    setIsOpen(true);
  }, []);

  const closeTrialModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <TrialModalContext.Provider
      value={{ isOpen, prefill, openTrialModal, closeTrialModal }}
    >
      {children}
    </TrialModalContext.Provider>
  );
}

export function useTrialModal() {
  const ctx = useContext(TrialModalContext);
  if (!ctx) {
    throw new Error('useTrialModal must be used inside TrialModalProvider');
  }
  return ctx;
}
