import clsx from 'clsx';
import styles from './index.module.scss';

interface LogoProps {
  size?: 'small' | 'large';
}

export const Logo = ({ size = 'small' }: LogoProps) => (
  <span className={clsx(styles.logo, styles[size])} role="img" aria-label="FINEbank.IO">
    <strong>FINE</strong>bank.<strong>IO</strong>
  </span>
);
