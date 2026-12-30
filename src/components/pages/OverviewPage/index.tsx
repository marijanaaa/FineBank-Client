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
  SavingsGoalCard,
  TotalBalance,
  UpcomingBills,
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
        <div className={styles.goals}>
          <Section title="Goals" isCompact>
            <SavingsGoalCard />
          </Section>
        </div>
        <div className={styles.bills}>
          <Section title="Upcoming Bill" viewAllPath={routes.bills} isCompact>
            <UpcomingBills />
          </Section>
        </div>
        <div className={styles.recent}>
          <Section title="Recent Transaction" viewAllPath={routes.transactions} isCompact>
            <RecentTransactions />
          </Section>
        </div>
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
