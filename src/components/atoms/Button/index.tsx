import clsx from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import styles from './index.module.scss';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'filled' | 'text';
  isLoading?: boolean;
}

export const Button = ({
  variant = 'filled',
  type = 'button',
  isLoading = false,
  disabled,
  className,
  ...props
}: ButtonProps) => (
  <button
    {...props}
    type={type}
    disabled={disabled || isLoading}
    aria-busy={isLoading || undefined}
    className={clsx(styles.button, styles[variant], className)}
  />
);
