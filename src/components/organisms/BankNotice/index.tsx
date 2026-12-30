import type { BankConnection } from '@/api/types';
import { formatDateTime } from '@/utils/format';
import { useBankLink } from '../BankLink/useBankLink';
import styles from './index.module.scss';

interface BankNoticeProps {
  connection: BankConnection;
}

const getText = ({
  bankName,
  status,
  hasLastUpdateFailed,
  lastUpdatedAt,
}: BankConnection) => {
  switch (status) {
    case 'Loading':
      return `Loading data from ${bankName}. This can take a minute.`;
    case 'ReconnectRequired':
      return `Reconnect ${bankName} to keep its data up to date.`;
    case 'ConnectAgainRequired':
      return `FineBank lost access to ${bankName}. Remove its accounts and connect the bank again.`;
    default:
      if (!hasLastUpdateFailed) {
        return null;
      }
      return lastUpdatedAt
        ? `The last update of ${bankName} failed. Data is from ${formatDateTime(lastUpdatedAt)}.`
        : `The last update of ${bankName} failed.`;
  }
};

export const BankNotice = ({ connection }: BankNoticeProps) => {
  const { reconnectBank, isBusy } = useBankLink();
  const text = getText(connection);

  if (!text) {
    return null;
  }

  return (
    <div className={styles.notice}>
      <p>{text}</p>
      {connection.status === 'ReconnectRequired' && (
        <button
          type="button"
          className={styles.action}
          disabled={isBusy}
          onClick={() => reconnectBank(connection.id)}
        >
          Reconnect
        </button>
      )}
    </div>
  );
};
