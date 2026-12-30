import { useState } from 'react';
import { useGoal } from '@/api/hooks/goals/useGoalsService';
import FlagIcon from '@/assets/icons/flag.svg?react';
import PencilIcon from '@/assets/icons/pencil.svg?react';
import TargetIcon from '@/assets/icons/target.svg?react';
import { Card, Spinner } from '@/components/atoms';
import { ErrorState } from '@/components/molecules';
import { formatCompactMoney, formatMoney, formatShortDate, getLocalDate } from '@/utils/format';
import { EditGoalDialog } from '../EditGoalDialog';
import styles from './index.module.scss';

const monthsShown = 12;

const getMonthOptions = () => {
  const now = new Date();
  return Array.from({ length: monthsShown }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - index, 1);
    const firstDay = getLocalDate(date);
    const lastDay = getLocalDate(new Date(date.getFullYear(), date.getMonth() + 1, 0));
    return { value: firstDay, label: `${formatShortDate(firstDay)} ~ ${formatShortDate(lastDay)}` };
  });
};

export const SavingsGoalCard = () => {
  const [options] = useState(getMonthOptions);
  const [month, setMonth] = useState(options[0].value);
  const [isEditing, setIsEditing] = useState(false);
  const { data: goal, error, refetch } = useGoal(month);

  if (!goal) {
    return (
      <Card className={styles.card}>
        {error ? <ErrorState error={error} onRetry={refetch} /> : <Spinner />}
      </Card>
    );
  }

  const { targetAmount, presentAmount, isEditable } = goal;
  const progress = targetAmount > 0 ? Math.min(presentAmount / targetAmount, 1) : 0;
  const percentage = Math.round(progress * 100);

  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>Savings Goal</h3>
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
      </div>
      <div className={styles.body}>
        <dl className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.icon} aria-hidden="true">
              <FlagIcon />
            </span>
            <div>
              <dt>Target Achieved</dt>
              <dd>{formatMoney(presentAmount)}</dd>
            </div>
          </div>
          <div className={styles.stat}>
            <span className={styles.icon} aria-hidden="true">
              <TargetIcon />
            </span>
            <div>
              <dt>This month Target</dt>
              <dd>{formatMoney(targetAmount)}</dd>
            </div>
          </div>
        </dl>
        <div className={styles.gauge}>
          <div
            className={styles.dial}
            role="progressbar"
            aria-valuenow={percentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Savings goal progress"
          >
            <svg viewBox="0 0 160 90" className={styles.dialSvg} aria-hidden="true">
              <path d="M10 80 A70 70 0 1 1 150 80" className={styles.dialTrack} />
              <path
                d="M10 80 A70 70 0 1 1 150 80"
                className={styles.dialFill}
                pathLength={100}
                style={{ strokeDasharray: `${percentage} 100` }}
              />
            </svg>
            <p className={styles.dialValue}>{formatCompactMoney(presentAmount)}</p>
          </div>
          <div className={styles.dialLabels}>
            <span>$0</span>
            <span>{formatCompactMoney(targetAmount)}</span>
          </div>
          <p className={styles.caption}>Target vs Achievement</p>
        </div>
      </div>
      <button
        type="button"
        className={styles.adjust}
        disabled={!isEditable}
        onClick={() => setIsEditing(true)}
      >
        <PencilIcon aria-hidden="true" />
        Adjust Goal
      </button>
      {isEditing && <EditGoalDialog goal={goal} onClose={() => setIsEditing(false)} />}
    </Card>
  );
};
