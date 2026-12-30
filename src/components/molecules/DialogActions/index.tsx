import type { ReactNode } from 'react';
import styles from './index.module.scss';

interface DialogActionsProps {
  children: ReactNode;
}

export const DialogActions = ({ children }: DialogActionsProps) => (
  <div className={styles.actions}>{children}</div>
);
