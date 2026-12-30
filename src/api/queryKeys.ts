import type { TransactionFilter } from './types';

export const queryKeys = {
  currentUser: ['current-user'] as const,
  accounts: ['accounts'] as const,
  account: (id: string) => ['accounts', id] as const,
  bankConnections: ['bank-connections'] as const,
  transactions: ['transactions'] as const,
  transactionList: (source: string, filter: TransactionFilter) =>
    ['transactions', source, filter] as const,
};
