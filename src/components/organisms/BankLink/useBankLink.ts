import { createContext, useContext } from 'react';

interface BankLinkContextValue {
  connectBank: () => void;
  reconnectBank: (connectionId: string) => void;
  isBusy: boolean;
}

export const BankLinkContext = createContext<BankLinkContextValue | null>(null);

export const useBankLink = () => {
  const context = useContext(BankLinkContext);
  if (!context) {
    throw new Error('useBankLink must be used inside BankLinkProvider.');
  }
  return context;
};
