import styles from './index.module.scss';

interface SpinnerProps {
  label?: string;
}

export const Spinner = ({ label = 'Loading' }: SpinnerProps) => (
  <div className={styles.wrapper} role="status">
    <span className={styles.spinner} aria-hidden="true" />
    <span>{label}</span>
  </div>
);
