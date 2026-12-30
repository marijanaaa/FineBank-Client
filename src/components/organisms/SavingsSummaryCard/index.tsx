import clsx from 'clsx';
import { useState } from 'react';
import { useSavingsChart } from '@/api/hooks/goals/useGoalsService';
import ChevronRightIcon from '@/assets/icons/chevron-right.svg?react';
import { Card, Spinner } from '@/components/atoms';
import { ErrorState, SavingsChart } from '@/components/molecules';
import { formatDayMonth, formatMonthYear, getLocalDate } from '@/utils/format';
import styles from './index.module.scss';

const monthsShown = 12;
const currentLabel = 'This month';
const previousLabel = 'Same period last month';

const getMonthOptions = () => {
  const now = new Date();
  return Array.from({ length: monthsShown }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - index, 1);
    const value = getLocalDate(date);
    return { value, label: formatMonthYear(value) };
  });
};

export const SavingsSummaryCard = () => {
  const [options] = useState(getMonthOptions);
  const [month, setMonth] = useState(options[0].value);
  const { data, error, refetch, isPlaceholderData } = useSavingsChart(month);

  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <div className={styles.menu}>
          <h3 className={styles.title}>Saving Summary</h3>
          <select
            aria-label="Month"
            className={styles.monthSelect}
            value={month}
            onChange={(event) => setMonth(event.target.value)}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronRightIcon width={20} height={20} aria-hidden="true" />
        </div>
        <ul className={styles.legend}>
          <li className={styles.current}>{currentLabel}</li>
          <li className={styles.previous}>{previousLabel}</li>
        </ul>
      </div>
      {data ? (
        <div className={clsx(isPlaceholderData && styles.loading)}>
          <SavingsChart
            label="Saving Summary"
            currentLabel={currentLabel}
            previousLabel={previousLabel}
            points={data.points.map((point) => ({
              label: formatDayMonth(point.date),
              current: point.currentAmount,
              previous: point.previousAmount,
            }))}
          />
        </div>
      ) : error ? (
        <ErrorState error={error} onRetry={refetch} />
      ) : (
        <Spinner />
      )}
    </Card>
  );
};
