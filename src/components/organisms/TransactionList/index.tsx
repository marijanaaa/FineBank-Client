import type { ReactNode } from 'react';
import type {
  useAccountTransactions,
  useTransactions,
} from '@/api/hooks/transactions/useTransactionsService';
import type { Transaction } from '@/api/types';
import { Button, Card, Spinner } from '@/components/atoms';
import { ErrorState, StateMessage } from '@/components/molecules';
import styles from './index.module.scss';

interface TransactionListProps {
  query: ReturnType<typeof useTransactions> | ReturnType<typeof useAccountTransactions>;
  emptyText: string;
  className?: string;
  renderTable: (transactions: Transaction[]) => ReactNode;
}

export const TransactionList = ({
  query,
  emptyText,
  className,
  renderTable,
}: TransactionListProps) => {
  const { data, error, refetch, hasNextPage, isFetchingNextPage, isFetchNextPageError } =
    query;

  if (!data) {
    return (
      <Card>{error ? <ErrorState error={error} onRetry={refetch} /> : <Spinner />}</Card>
    );
  }

  const transactions = data.pages.flatMap((page) => page.transactions);
  if (transactions.length === 0) {
    return (
      <Card>
        <StateMessage title={emptyText} />
      </Card>
    );
  }

  return (
    <Card className={className}>
      {renderTable(transactions)}
      {hasNextPage && (
        <div className={styles.more}>
          {isFetchNextPageError && (
            <p role="alert">Older transactions could not be loaded.</p>
          )}
          <Button isLoading={isFetchingNextPage} onClick={() => query.fetchNextPage()}>
            {isFetchNextPageError ? 'Try again' : 'Load More'}
          </Button>
        </div>
      )}
    </Card>
  );
};
