import BellIcon from '@/assets/icons/bell.svg?react';
import ChevronsRightIcon from '@/assets/icons/chevrons-right.svg?react';
import { formatToday } from '@/utils/format';
import { SearchBox } from '../SearchBox';
import styles from './index.module.scss';

interface TopBarProps {
  greetingName?: string;
}

export const TopBar = ({ greetingName }: TopBarProps) => (
  <header className={styles.bar}>
    {greetingName && <h1 className={styles.greeting}>Hello {greetingName}</h1>}
    <p className={styles.date}>
      <ChevronsRightIcon aria-hidden="true" />
      {formatToday(new Date())}
    </p>
    <div className={styles.spacer} />
    <span className={styles.bell} role="img" aria-label="Notifications">
      <BellIcon aria-hidden="true" />
    </span>
    <SearchBox />
  </header>
);
