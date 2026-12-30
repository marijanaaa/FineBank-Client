import type { Account, BankConnection } from '@/api/types';
import { Button, Card } from '@/components/atoms';
import { formatAccountNumber, formatAccountType, formatMoney } from '@/utils/format';
import { BankNotice } from '../BankNotice';
import styles from './index.module.scss';

interface AccountDetailsCardProps {
  account: Account;
  connection?: BankConnection;
  onEdit: () => void;
  onRemove: () => void;
}

export const AccountDetailsCard = ({
  account,
  connection,
  onEdit,
  onRemove,
}: AccountDetailsCardProps) => {
  const details = [
    { label: 'Bank Name', value: account.bankName },
    { label: 'Account Type', value: formatAccountType(account.type) },
    { label: 'Balance', value: formatMoney(account.balance, account.currency) },
    { label: 'Branch Name', value: account.branchName || '-' },
    { label: 'Account Number', value: formatAccountNumber(account.lastDigits) },
  ];

  return (
    <Card className={styles.card}>
      <dl className={styles.details}>
        {details.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {connection && <BankNotice connection={connection} />}
      <div className={styles.actions}>
        <Button className={styles.edit} onClick={onEdit}>
          Edit Details
        </Button>
        <button type="button" className={styles.remove} onClick={onRemove}>
          Remove
        </button>
      </div>
    </Card>
  );
};
