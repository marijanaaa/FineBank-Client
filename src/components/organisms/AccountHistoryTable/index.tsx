import type { Transaction } from '@/api/types';
import { formatDate, formatMoney } from '@/utils/format';
import styles from './index.module.scss';

interface AccountHistoryTableProps {
  transactions: Transaction[];
}

export const AccountHistoryTable = ({ transactions }: AccountHistoryTableProps) => (
  <table className={styles.table}>
    <thead>
      <tr>
        <th scope="col">Date</th>
        <th scope="col">Status</th>
        <th scope="col">Transaction Type</th>
        <th scope="col">Receipt</th>
        <th scope="col">Amount</th>
      </tr>
    </thead>
    <tbody>
      {transactions.map((transaction) => (
        <tr key={transaction.id}>
          <td>{formatDate(transaction.date)}</td>
          <td>{transaction.status}</td>
          <td>{transaction.type}</td>
          <td>{transaction.receipt}</td>
          <td>{formatMoney(transaction.amount, transaction.currency)}</td>
        </tr>
      ))}
    </tbody>
  </table>
);
