import clsx from 'clsx';
import { useState } from 'react';
import { useExpenseComparison } from '@/api/hooks/expenses/useExpensesService';
import type { ComparisonPeriod } from '@/api/types';
import ChevronRightIcon from '@/assets/icons/chevron-right.svg?react';
import { Card, Spinner } from '@/components/atoms';
import { ComparisonChart, ErrorState, StateMessage } from '@/components/molecules';
import { formatMonth, formatWeekday } from '@/utils/format';
import styles from './index.module.scss';

const periods = {
  Weekly: {
    title: 'Weekly Comparison',
    currentLabel: 'This Week',
    previousLabel: 'Last Week',
    formatLabel: formatWeekday,
  },
  Monthly: {
    title: 'Monthly Comparison',
    currentLabel: 'This Year',
    previousLabel: 'Last Year',
    formatLabel: formatMonth,
  },
};

interface ExpenseComparisonProps {
  defaultPeriod: ComparisonPeriod;
}

export const ExpenseComparison = ({ defaultPeriod }: ExpenseComparisonProps) => {
  const [period, setPeriod] = useState(defaultPeriod);
  const { data, error, refetch, isPlaceholderData } = useExpenseComparison(period);
  const { title, currentLabel, previousLabel, formatLabel } =
    periods[data?.period ?? period];

  const renderChart = () => {
    const hasExpenses = data?.points.some(
      ({ currentAmount, previousAmount }) => currentAmount || previousAmount,
    );
    if (data && !hasExpenses) {
      return <StateMessage title="No expenses in this period." />;
    }
    if (data) {
      return (
        <div className={clsx(isPlaceholderData && styles.loading)}>
          <ComparisonChart
            label={`${title} of expenses`}
            currentLabel={currentLabel}
            previousLabel={previousLabel}
            points={data.points.map((point) => ({
              label: formatLabel(point.startDate),
              current: point.currentAmount,
              previous: point.previousAmount,
            }))}
          />
        </div>
      );
    }
    return error ? <ErrorState error={error} onRetry={refetch} /> : <Spinner />;
  };

  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <div className={styles.menu}>
          <select
            aria-label="Comparison"
            value={period}
            onChange={(event) => setPeriod(event.target.value as ComparisonPeriod)}
          >
            {Object.entries(periods).map(([value, { title: optionTitle }]) => (
              <option key={value} value={value}>
                {optionTitle}
              </option>
            ))}
          </select>
          <ChevronRightIcon width={24} height={24} aria-hidden="true" />
        </div>
        <ul className={styles.legend}>
          <li className={styles.current}>{currentLabel}</li>
          <li className={styles.previous}>{previousLabel}</li>
        </ul>
      </div>
      {renderChart()}
    </Card>
  );
};
