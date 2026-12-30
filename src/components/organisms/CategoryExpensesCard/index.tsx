import { useId } from 'react';
import type { CategoryExpenses } from '@/api/types';
import { Card, CategoryIcon } from '@/components/atoms';
import { SpendingChange } from '@/components/molecules';
import { formatMoney, formatShortDate } from '@/utils/format';
import styles from './index.module.scss';

interface CategoryExpensesCardProps {
  expenses: CategoryExpenses;
}

export const CategoryExpensesCard = ({ expenses }: CategoryExpensesCardProps) => {
  const { category, amount, changePercentage, latestTransactions } = expenses;
  const nameId = useId();

  return (
    <Card className={styles.card} role="listitem" aria-labelledby={nameId}>
      <div className={styles.header}>
        <span className={styles.icon} aria-hidden="true">
          <CategoryIcon category={category} />
        </span>
        <div className={styles.text}>
          <h3 id={nameId} className={styles.name}>
            {category}
          </h3>
          <p className={styles.total}>{formatMoney(amount)}</p>
        </div>
        {changePercentage !== null && (
          <div className={styles.change}>
            <SpendingChange percentage={changePercentage} />
            <p className={styles.note}>Compare to last month</p>
          </div>
        )}
      </div>
      {latestTransactions.length === 0 ? (
        <p className={styles.empty}>No spending this month.</p>
      ) : (
        <ul className={styles.transactions}>
          {latestTransactions.map((transaction) => (
            <li key={transaction.id} className={styles.transaction}>
              <p className={styles.description} title={transaction.description}>
                {transaction.description}
              </p>
              <div className={styles.price}>
                <p className={styles.amount}>{formatMoney(transaction.amount)}</p>
                <p className={styles.date}>{formatShortDate(transaction.date)}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
};
