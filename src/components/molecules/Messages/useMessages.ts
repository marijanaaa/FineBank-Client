import { createContext, useContext } from 'react';

export type MessageKind = 'success' | 'error';

interface MessagesContextValue {
  showMessage: (text: string, kind?: MessageKind) => void;
}

export const MessagesContext = createContext<MessagesContextValue | null>(null);

export const useMessages = () => {
  const context = useContext(MessagesContext);
  if (!context) {
    throw new Error('useMessages must be used inside MessagesProvider.');
  }
  return context;
};
