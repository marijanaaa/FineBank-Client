import { useAccounts } from '@/api/hooks/accounts/useAccountsService';
import { Section } from '@/components/molecules';
import {
  CategoryExpensesList,
  ExpenseComparison,
  NoBankState,
} from '@/components/organisms';
import styles from './index.module.scss';

export const ExpensesPage = () => {
  const { data } = useAccounts();

  if (data?.accounts.length === 0) {
    return (
      <Section title="Expenses" isPageTitle>
        <title>Expenses | FineBank</title>
        <NoBankState />
      </Section>
    );
  }

  return (
    <div className={styles.page}>
      <title>Expenses | FineBank</title>
      <Section title="Expenses Comparison" isPageTitle>
        <ExpenseComparison defaultPeriod="Monthly" />
      </Section>
      <Section title="Expenses Breakdown">
        <CategoryExpensesList />
      </Section>
    </div>
  );
};
