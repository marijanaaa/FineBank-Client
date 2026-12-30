import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatAxisAmount, getAxisTicks } from '@/utils/chartAxis';
import { formatMoney } from '@/utils/format';
import type { SavingsChartProps } from '.';
import styles from './index.module.scss';

const chartHeight = 240;
const primaryColor = '#299d91';
const previousColor = '#d1d1d1';

const Chart = ({ label, points, currentLabel, previousLabel }: SavingsChartProps) => {
  const ticks = getAxisTicks(points.flatMap(({ current, previous }) => [current, previous]));

  return (
    <ResponsiveContainer width="100%" height={chartHeight}>
      <ComposedChart data={points} margin={{ top: 16, right: 8, bottom: 0, left: 0 }} aria-label={label}>
        <defs>
          <linearGradient id="savingsChartFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={primaryColor} stopOpacity={0.35} />
            <stop offset="100%" stopColor={primaryColor} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="label"
          axisLine={false}
          tickLine={false}
          tickMargin={9}
          interval="preserveStartEnd"
          minTickGap={24}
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
                {[...payload].reverse().map(({ name, value, dataKey }) =>
                  value === null ? null : (
                    <p key={String(dataKey)} className={styles.value}>
                      <strong>{formatMoney(Number(value))}</strong> {name}
                    </p>
                  ),
                )}
              </div>
            ) : null
          }
        />
        <Area
          type="monotone"
          dataKey="current"
          name={currentLabel}
          stroke={primaryColor}
          strokeWidth={2}
          fill="url(#savingsChartFill)"
          isAnimationActive={false}
          connectNulls={false}
          activeDot={{ r: 4 }}
        />
        <Line
          type="monotone"
          dataKey="previous"
          name={previousLabel}
          stroke={previousColor}
          strokeWidth={2}
          strokeDasharray="6 5"
          dot={false}
          isAnimationActive={false}
          connectNulls={false}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
};

export default Chart;
