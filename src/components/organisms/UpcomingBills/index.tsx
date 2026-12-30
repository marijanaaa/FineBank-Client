import { useBills } from '@/api/hooks/bills/useBillsService';
import { Card, Spinner } from '@/components/atoms';
import { ErrorState } from '@/components/molecules';
import { formatDate, formatMoney, getDateParts } from '@/utils/format';
import styles from './index.module.scss';

const upcomingBillsCount = 2;

export const UpcomingBills = () => {
  const { data: bills, error, refetch } = useBills();

  if (!bills) {
    return (
      <Card className={styles.card}>
        {error ? <ErrorState error={error} onRetry={refetch} /> : <Spinner />}
      </Card>
    );
  }

  const upcoming = bills.slice(0, upcomingBillsCount);

  if (upcoming.length === 0) {
    return (
      <Card className={styles.card}>
        <p className={styles.empty}>No upcoming bills.</p>
      </Card>
    );
  }

  return (
    <Card className={styles.card}>
      <ul className={styles.list}>
        {upcoming.map((bill) => {
          const { monthName, day } = getDateParts(bill.nextDueDate);
          return (
            <li key={bill.id} className={styles.row}>
              <div className={styles.dateBadge}>
                <span className={styles.month}>{monthName}</span>
                <span className={styles.day}>{day}</span>
              </div>
              {bill.logoUrl ? (
                <img className={styles.logo} src={bill.logoUrl} alt="" />
              ) : (
                <span className={styles.logoFallback} aria-hidden="true">
                  {bill.name.charAt(0).toUpperCase()}
                </span>
              )}
              <div className={styles.text}>
                <p className={styles.name}>{bill.name}</p>
                <p className={styles.lastCharge}>Last Charge - {formatDate(bill.lastChargeDate)}</p>
              </div>
              <span className={styles.amount}>{formatMoney(bill.amount)}</span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
};
