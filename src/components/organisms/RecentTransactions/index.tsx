import { useState } from 'react';
import { useRecentTransactions } from '@/api/hooks/transactions/useTransactionsService';
import type { TransactionFilter } from '@/api/types';
import { Card, CategoryIcon, Spinner } from '@/components/atoms';
import { ErrorState, StateMessage, Tabs } from '@/components/molecules';
import { formatMoney, formatShortDate } from '@/utils/format';
import { transactionFilters } from '@/utils/transactionFilters';
import styles from './index.module.scss';

export const RecentTransactions = () => {
  const [filter, setFilter] = useState<TransactionFilter>('All');
  const { data: transactions, error, refetch } = useRecentTransactions(filter);

  const renderContent = () => {
    if (transactions?.length === 0) {
      return <StateMessage title="No transactions yet." />;
    }
    if (transactions) {
      return (
        <ul>
          {transactions.map((transaction) => (
            <li key={transaction.id} className={styles.item}>
              <span className={styles.icon}>
                <CategoryIcon category={transaction.category} />
              </span>
              <div className={styles.text}>
                <p className={styles.name} title={transaction.description}>
                  {transaction.description}
                </p>
                <p className={styles.small}>{transaction.merchantName ?? '-'}</p>
              </div>
              <div className={styles.price}>
                <p className={styles.amount}>
                  {formatMoney(transaction.amount, transaction.currency)}
                </p>
                <p className={styles.small}>{formatShortDate(transaction.date)}</p>
              </div>
            </li>
          ))}
        </ul>
      );
    }
    return error ? <ErrorState error={error} onRetry={refetch} /> : <Spinner />;
  };

  return (
    <Card className={styles.card}>
      <Tabs
        label="Filter transactions"
        values={transactionFilters}
        selected={filter}
        onSelect={setFilter}
      />
      {renderContent()}
    </Card>
  );
};
