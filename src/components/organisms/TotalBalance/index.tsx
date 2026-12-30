import clsx from 'clsx';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Accounts, BankConnection } from '@/api/types';
import ArrowUpRightIcon from '@/assets/icons/arrow-up-right.svg?react';
import ChevronRightIcon from '@/assets/icons/chevron-right.svg?react';
import { BankLogo, Card } from '@/components/atoms';
import { routes } from '@/router/routes';
import {
  formatAccountNumber,
  formatAccountType,
  formatMoney,
  formatShortAccountNumber,
} from '@/utils/format';
import styles from './index.module.scss';

const maximumDots = 7;
const longBalanceLength = 11;

interface TotalBalanceProps {
  data: Accounts;
  connections?: BankConnection[];
}

const getVisibleDots = (count: number, selected: number) => {
  const visibleCount = Math.min(count, maximumDots);
  const first = Math.min(
    Math.max(selected - Math.floor(maximumDots / 2), 0),
    count - visibleCount,
  );
  return Array.from({ length: visibleCount }, (_, index) => first + index);
};

export const TotalBalance = ({ data, connections }: TotalBalanceProps) => {
  const { accounts, totalBalance } = data;
  const [position, setPosition] = useState(0);
  const index = Math.min(position, accounts.length - 1);
  const account = accounts[index];
  const connection = connections?.find(({ id }) => id === account.bankConnectionId);
  const balance = formatMoney(account.balance, account.currency);
  const formatNumber =
    balance.length >= longBalanceLength ? formatShortAccountNumber : formatAccountNumber;

  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <p className={styles.total}>{formatMoney(totalBalance)}</p>
        <p className={styles.scope}>All Accounts</p>
      </div>
      <div className={styles.account} aria-live="polite">
        <div>
          <p className={styles.soft}>Account Type</p>
          <p className={styles.strong}>{formatAccountType(account.type)}</p>
          <p className={styles.soft}>{formatNumber(account.lastDigits)}</p>
        </div>
        <div className={styles.side}>
          <div className={styles.logo}>
            <BankLogo bankName={account.bankName} logo={connection?.bankLogo} isOnColor />
          </div>
          <div className={styles.amount}>
            <p className={styles.strong}>{balance}</p>
            <Link
              to={routes.balances}
              className={styles.arrow}
              aria-label="Open Balances"
            >
              <ArrowUpRightIcon />
            </Link>
          </div>
        </div>
      </div>
      <div className={styles.slider}>
        <button
          type="button"
          className={styles.previous}
          disabled={index === 0}
          onClick={() => setPosition(index - 1)}
        >
          <ChevronRightIcon />
          Previous
        </button>
        <div
          className={styles.dots}
          role="img"
          aria-label={`Account ${index + 1} of ${accounts.length}`}
        >
          {getVisibleDots(accounts.length, index).map((dot) => (
            <span
              key={dot}
              className={clsx(styles.dot, dot === index && styles.current)}
            />
          ))}
        </div>
        <button
          type="button"
          className={styles.next}
          disabled={index === accounts.length - 1}
          onClick={() => setPosition(index + 1)}
        >
          Next
          <ChevronRightIcon />
        </button>
      </div>
    </Card>
  );
};
