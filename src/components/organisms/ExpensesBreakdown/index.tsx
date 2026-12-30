import { Link } from 'react-router-dom';
import { useCategoryExpenses } from '@/api/hooks/expenses/useExpensesService';
import ArrowRightIcon from '@/assets/icons/arrow-right.svg?react';
import { Card, CategoryIcon, Spinner } from '@/components/atoms';
import { ErrorState, SpendingChange } from '@/components/molecules';
import { routes } from '@/router/routes';
import { formatMoney } from '@/utils/format';
import styles from './index.module.scss';

export const ExpensesBreakdown = () => {
  const { data: categories, error, refetch } = useCategoryExpenses();

  if (!categories) {
    return (
      <Card>{error ? <ErrorState error={error} onRetry={refetch} /> : <Spinner />}</Card>
    );
  }

  return (
    <Card className={styles.card}>
      <ul className={styles.grid}>
        {categories.map(({ category, amount, changePercentage }) => (
          <li key={category} className={styles.item}>
            <span className={styles.icon} aria-hidden="true">
              <CategoryIcon category={category} />
            </span>
            <div className={styles.text}>
              <p className={styles.name}>{category}</p>
              <p className={styles.amount} title={formatMoney(amount)}>
                {formatMoney(amount)}
              </p>
              <p className={styles.change}>
                {changePercentage !== null && (
                  <SpendingChange percentage={changePercentage} hasNoteMark />
                )}
              </p>
            </div>
            <Link
              to={routes.expenses}
              className={styles.arrow}
              aria-label={`Open Expenses: ${category}`}
            >
              <ArrowRightIcon />
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  );
};
