import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatAxisAmount, getAxisTicks } from '@/utils/chartAxis';
import { formatMoney } from '@/utils/format';
import type { ComparisonChartProps } from '.';
import styles from './index.module.scss';

const chartHeight = 202;
const barRadius: [number, number, number, number] = [4, 4, 0, 0];

const Chart = ({ label, points, currentLabel, previousLabel }: ComparisonChartProps) => {
  const ticks = getAxisTicks(
    points.flatMap(({ current, previous }) => [current, previous]),
  );

  return (
    <ResponsiveContainer width="100%" height={chartHeight}>
      <BarChart
        data={points}
        margin={{ top: 16, right: 0, bottom: 0, left: 0 }}
        barGap={8}
        aria-label={label}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="label"
          axisLine={false}
          tickLine={false}
          interval={0}
          height={42}
          tickMargin={9}
          padding={{ left: 0, right: 28 }}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          width={64}
          tickMargin={14}
          ticks={ticks}
          domain={[0, ticks[ticks.length - 1]]}
          interval={0}
          tickFormatter={formatAxisAmount}
        />
        <Tooltip
          cursor={{ className: styles.cursor, stroke: 'none' }}
          isAnimationActive={false}
          content={({ active, payload, label: pointLabel }) =>
            active && payload.length > 0 ? (
              <div className={styles.tooltip}>
                <p>{pointLabel}</p>
                {[...payload].reverse().map(({ name, value, dataKey }) => (
                  <p key={String(dataKey)} className={styles.value}>
                    <strong>{formatMoney(Number(value))}</strong> {name}
                  </p>
                ))}
              </div>
            ) : null
          }
        />
        <Bar
          dataKey="previous"
          name={previousLabel}
          className={styles.previous}
          barSize={16}
          radius={barRadius}
          isAnimationActive={false}
        />
        <Bar
          dataKey="current"
          name={currentLabel}
          className={styles.current}
          barSize={16}
          radius={barRadius}
          isAnimationActive={false}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default Chart;
