import { useBills } from '@/api/hooks/bills/useBillsService';
import { Card, Spinner } from '@/components/atoms';
import { ErrorState } from '@/components/molecules';
import { BillCard } from '../BillCard';
import styles from './index.module.scss';

export const BillsList = () => {
  const { data: bills, error, refetch } = useBills();

  if (!bills) {
    return <Card>{error ? <ErrorState error={error} onRetry={refetch} /> : <Spinner />}</Card>;
  }

  if (bills.length === 0) {
    return <Card className={styles.empty}>No upcoming bills yet.</Card>;
  }

  return (
    <Card className={styles.card}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Due Date</th>
            <th scope="col">Logo</th>
            <th scope="col">Item Description</th>
            <th scope="col">Last Charge</th>
            <th scope="col">Amount</th>
          </tr>
        </thead>
        <tbody>
          {bills.map((bill) => (
            <BillCard key={bill.id} bill={bill} />
          ))}
        </tbody>
      </table>
    </Card>
  );
};
