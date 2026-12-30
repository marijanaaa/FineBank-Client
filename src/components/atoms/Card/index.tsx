import clsx from 'clsx';
import type { HTMLAttributes } from 'react';
import styles from './index.module.scss';

export const Card = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div {...props} className={clsx(styles.card, className)} />
);
