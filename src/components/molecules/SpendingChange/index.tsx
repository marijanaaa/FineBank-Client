import clsx from 'clsx';
import ArrowUpIcon from '@/assets/icons/arrow-up.svg?react';
import styles from './index.module.scss';

interface SpendingChangeProps {
  percentage: number;
  hasNoteMark?: boolean;
}

const getDescription = (percentage: number) => {
  if (percentage === 0) {
    return 'The same as last month';
  }
  return `${Math.abs(percentage)}% ${percentage > 0 ? 'more' : 'less'} than last month`;
};

export const SpendingChange = ({
  percentage,
  hasNoteMark = false,
}: SpendingChangeProps) => (
  <span className={styles.change} role="img" aria-label={getDescription(percentage)}>
    {Math.abs(percentage)}%{hasNoteMark && '*'}
    {percentage !== 0 && (
      <ArrowUpIcon
        className={clsx(styles.arrow, percentage > 0 ? styles.increase : styles.decrease)}
      />
    )}
  </span>
);
