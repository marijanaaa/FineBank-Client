import type { Account } from '@/api/types';

export const hasOtherAccountsOfBank = (accounts: Account[], account: Account) =>
  accounts.some(
    ({ id, bankConnectionId }) =>
      id !== account.id && bankConnectionId === account.bankConnectionId,
  );
