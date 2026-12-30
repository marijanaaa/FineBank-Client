import { lazy, Suspense } from 'react';
import { formatMoney } from '@/utils/format';
import styles from './index.module.scss';

const Chart = lazy(() => import('./Chart'));

export interface SavingsChartPoint {
  label: string;
  current: number | null;
  previous: number | null;
}

export interface SavingsChartProps {
  label: string;
  points: SavingsChartPoint[];
  currentLabel: string;
  previousLabel: string;
}

const formatAmount = (amount: number | null) =>
  amount === null ? 'No data' : formatMoney(amount);

export const SavingsChart = (props: SavingsChartProps) => {
  const { label, points, currentLabel, previousLabel } = props;

  return (
    <>
      <div className={styles.chart}>
        <Suspense fallback={null}>
          <Chart {...props} />
        </Suspense>
      </div>
      <table className={styles.table}>
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">{currentLabel}</th>
            <th scope="col">{previousLabel}</th>
          </tr>
        </thead>
        <tbody>
          {points.map((point) => (
            <tr key={point.label}>
              <th scope="row">{point.label}</th>
              <td>{formatAmount(point.current)}</td>
              <td>{formatAmount(point.previous)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};
