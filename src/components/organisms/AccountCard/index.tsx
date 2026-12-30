import { Link } from 'react-router-dom';
import type { Account, BankConnection } from '@/api/types';
import ChevronRightIcon from '@/assets/icons/chevron-right.svg?react';
import { BankLogo, Card } from '@/components/atoms';
import { getAccountDetailsPath } from '@/router/routes';
import { formatAccountNumber, formatAccountType, formatMoney } from '@/utils/format';
import { BankNotice } from '../BankNotice';
import styles from './index.module.scss';

interface AccountCardProps {
  account: Account;
  connection?: BankConnection;
  onRemove: () => void;
}

export const AccountCard = ({ account, connection, onRemove }: AccountCardProps) => {
  const type = formatAccountType(account.type);
  const number = formatAccountNumber(account.lastDigits);

  return (
    <Card role="listitem" className={styles.card} aria-label={`${type} ${number}`}>
      <div className={styles.header}>
        <h2 className={styles.type}>{type}</h2>
        <div className={styles.bank}>
          <span className={styles.bankName} title={account.bankName}>
            {account.bankName}
          </span>
          <BankLogo bankName={account.bankName} logo={connection?.bankLogo} />
        </div>
      </div>
      <dl className={styles.details}>
        <div>
          <dt>Account Number</dt>
          <dd>{number}</dd>
        </div>
        <div>
          <dt>Total amount</dt>
          <dd>{formatMoney(account.balance, account.currency)}</dd>
        </div>
      </dl>
      {connection && <BankNotice connection={connection} />}
      <div className={styles.footer}>
        <button
          type="button"
          className={styles.remove}
          aria-label={`Remove ${type} ${number}`}
          onClick={onRemove}
        >
          Remove
        </button>
        <Link
          to={getAccountDetailsPath(account.id)}
          className={styles.open}
          aria-label={`Details of ${type} ${number}`}
        >
          Details
          <ChevronRightIcon />
        </Link>
      </div>
    </Card>
  );
};
