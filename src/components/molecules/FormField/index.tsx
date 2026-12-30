import clsx from 'clsx';
import {
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
} from 'react';
import EyeOffIcon from '@/assets/icons/eye-off.svg?react';
import EyeIcon from '@/assets/icons/eye.svg?react';
import styles from './index.module.scss';

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  labelAction?: ReactNode;
  size?: never;
  isInDialog?: boolean;
  ref?: Ref<HTMLInputElement>;
}

export const FormField = ({
  label,
  error,
  labelAction,
  isInDialog = false,
  type = 'text',
  ...props
}: FormFieldProps) => {
  const id = useId();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const isPassword = type === 'password';

  return (
    <div className={clsx(styles.field, isInDialog && styles.inDialog)}>
      <div className={styles.header}>
        <label htmlFor={id}>{label}</label>
        {labelAction}
      </div>
      <div className={styles.control}>
        <input
          {...props}
          id={id}
          type={isPassword && isPasswordVisible ? 'text' : type}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={clsx(styles.input, isPassword && styles.password)}
        />
        {isPassword && (
          <button
            type="button"
            className={styles.toggle}
            aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
            onClick={() => setIsPasswordVisible((isVisible) => !isVisible)}
          >
            {isPasswordVisible ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
