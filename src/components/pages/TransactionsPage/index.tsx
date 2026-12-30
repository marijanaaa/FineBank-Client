import { useState } from 'react';
import { useAccounts } from '@/api/hooks/accounts/useAccountsService';
import { useTransactions } from '@/api/hooks/transactions/useTransactionsService';
import type { TransactionFilter } from '@/api/types';
import { Section, Tabs } from '@/components/molecules';
import { NoBankState, TransactionList, TransactionsTable } from '@/components/organisms';
import { transactionFilters } from '@/utils/transactionFilters';
import styles from './index.module.scss';

const firstPageSize = 7;

export const TransactionsPage = () => {
  const [filter, setFilter] = useState<TransactionFilter>('All');
  const { data: accounts } = useAccounts();
  const transactions = useTransactions(filter, firstPageSize);
  const hasNoBank = accounts?.accounts.length === 0;

  return (
    <Section title="Recent Transaction" isPageTitle>
      <title>Transactions | FineBank</title>
      {hasNoBank ? (
        <NoBankState />
      ) : (
        <>
          <Tabs
            label="Filter transactions"
            values={transactionFilters}
            selected={filter}
            onSelect={setFilter}
          />
          <TransactionList
            query={transactions}
            emptyText="No transactions yet."
            className={styles.list}
            renderTable={(items) => <TransactionsTable transactions={items} />}
          />
        </>
      )}
    </Section>
  );
};
