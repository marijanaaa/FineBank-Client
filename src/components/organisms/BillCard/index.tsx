import type { Bill } from '@/api/types';
import {
  formatBillFrequency,
  formatDate,
  formatMoney,
  formatShortAccountNumber,
  getDateParts,
} from '@/utils/format';
import styles from './index.module.scss';

interface BillCardProps {
  bill: Bill;
}

export const BillCard = ({ bill }: BillCardProps) => {
  const { monthName, day } = getDateParts(bill.nextDueDate);

  return (
    <tr aria-label={bill.name}>
      <td>
        <div className={styles.dateBadge}>
          <span className={styles.month}>{monthName}</span>
          <span className={styles.day}>{day}</span>
        </div>
      </td>
      <td>
        {bill.logoUrl ? (
          <img className={styles.logo} src={bill.logoUrl} alt="" />
        ) : (
          <span className={styles.logoFallback} aria-hidden="true">
            {bill.name.charAt(0).toUpperCase()}
          </span>
        )}
      </td>
      <td>
        <p className={styles.name}>{bill.name}</p>
        <p className={styles.description}>
          {formatBillFrequency(bill.frequency)} · {bill.bankName} {bill.accountName}{' '}
          {formatShortAccountNumber(bill.accountLastDigits)}
        </p>
      </td>
      <td className={styles.lastCharge}>{formatDate(bill.lastChargeDate)}</td>
      <td>
        <span className={styles.amount}>{formatMoney(bill.amount)}</span>
      </td>
    </tr>
  );
};
