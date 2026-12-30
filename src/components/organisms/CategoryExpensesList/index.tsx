import { useCategoryExpenses } from '@/api/hooks/expenses/useExpensesService';
import { Card, Spinner } from '@/components/atoms';
import { ErrorState } from '@/components/molecules';
import { CategoryExpensesCard } from '../CategoryExpensesCard';
import styles from './index.module.scss';

export const CategoryExpensesList = () => {
  const { data: categories, error, refetch } = useCategoryExpenses();

  if (!categories) {
    return (
      <Card>{error ? <ErrorState error={error} onRetry={refetch} /> : <Spinner />}</Card>
    );
  }

  return (
    <div className={styles.grid} role="list">
      {categories.map((expenses) => (
        <CategoryExpensesCard key={expenses.category} expenses={expenses} />
      ))}
    </div>
  );
};
