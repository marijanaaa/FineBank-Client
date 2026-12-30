import clsx from 'clsx';
import type { ReactNode } from 'react';
import { Logo } from '@/components/atoms';
import styles from './index.module.scss';

interface AuthLayoutProps {
  title?: string;
  text?: string;
  position?: 'high' | 'middle' | 'low';
  children: ReactNode;
}

export const AuthLayout = ({
  title,
  text,
  position = 'low',
  children,
}: AuthLayoutProps) => (
  <main className={clsx(styles.layout, styles[position])}>
    <div className={styles.content}>
      <Logo size="large" />
      {title && <h1 className={styles.title}>{title}</h1>}
      {text && <p className={styles.text}>{text}</p>}
      {children}
    </div>
  </main>
);
