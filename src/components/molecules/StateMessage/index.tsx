import type { ReactNode } from 'react';
import styles from './index.module.scss';

interface StateMessageProps {
  title: string;
  text?: string;
  children?: ReactNode;
}

export const StateMessage = ({ title, text, children }: StateMessageProps) => (
  <div className={styles.state}>
    <p className={styles.title}>{title}</p>
    {text && <p className={styles.text}>{text}</p>}
    {children}
  </div>
);
