import { useAccounts } from '@/api/hooks/accounts/useAccountsService';
import { useBankConnections } from '@/api/hooks/bankConnections/useBankConnectionsService';
import { Card, Spinner } from '@/components/atoms';
import { ErrorState, Section } from '@/components/molecules';
import {
  BankNotice,
  ExpenseComparison,
  ExpensesBreakdown,
  NoBankState,
  RecentTransactions,
  TotalBalance,
} from '@/components/organisms';
import { routes } from '@/router/routes';
import styles from './index.module.scss';

export const OverviewPage = () => {
  const { data, error, refetch } = useAccounts();
  const { data: connections } = useBankConnections();

  if (data?.accounts.length === 0) {
    return (
      <>
        <title>Overview | FineBank</title>
        <NoBankState />
      </>
    );
  }

  const renderBalance = () => {
    if (data) {
      return <TotalBalance data={data} connections={connections} />;
    }
    return (
      <Card>{error ? <ErrorState error={error} onRetry={refetch} /> : <Spinner />}</Card>
    );
  };

  return (
    <div className={styles.page}>
      <title>Overview | FineBank</title>
      <div className={styles.notices}>
        {connections?.map((connection) => (
          <BankNotice key={connection.id} connection={connection} />
        ))}
      </div>
      <div className={styles.grid}>
        <div className={styles.balance}>
          <Section title="Total Balance" isCompact>
            {renderBalance()}
          </Section>
        </div>
        <Section title="Recent Transaction" viewAllPath={routes.transactions} isCompact>
          <RecentTransactions />
        </Section>
        <div className={styles.spending}>
          <Section title="Statistics" isCompact>
            <ExpenseComparison defaultPeriod="Weekly" />
          </Section>
          <Section title="Expenses Breakdown" note="*Compare to last month" isCompact>
            <ExpensesBreakdown />
          </Section>
        </div>
      </div>
    </div>
  );
};
