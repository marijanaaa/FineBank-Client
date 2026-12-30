import type { InputHTMLAttributes, Ref } from 'react';
import TickIcon from '@/assets/icons/tick.svg?react';
import styles from './index.module.scss';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  ref?: Ref<HTMLInputElement>;
}

export const Checkbox = ({ label, ...props }: CheckboxProps) => (
  <label className={styles.checkbox}>
    <input {...props} type="checkbox" className={styles.input} />
    <span className={styles.box} aria-hidden="true">
      <TickIcon />
    </span>
    {label}
  </label>
);
