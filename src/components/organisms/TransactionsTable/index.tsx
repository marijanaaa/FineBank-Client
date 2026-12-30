import type { Transaction } from '@/api/types';
import { CategoryIcon } from '@/components/atoms';
import { formatAccountType, formatDate, formatMoney } from '@/utils/format';
import styles from './index.module.scss';

interface TransactionsTableProps {
  transactions: Transaction[];
}

export const TransactionsTable = ({ transactions }: TransactionsTableProps) => (
  <table className={styles.table}>
    <thead>
      <tr>
        <th scope="col">Items</th>
        <th scope="col">Shop Name</th>
        <th scope="col">Date</th>
        <th scope="col">Payment Method</th>
        <th scope="col">Amount</th>
      </tr>
    </thead>
    <tbody>
      {transactions.map((transaction) => (
        <tr key={transaction.id}>
          <td>
            <div className={styles.item}>
              <CategoryIcon category={transaction.category} />
              <span title={transaction.description}>{transaction.description}</span>
            </div>
          </td>
          <td>{transaction.merchantName ?? '-'}</td>
          <td>{formatDate(transaction.date)}</td>
          <td>{formatAccountType(transaction.paymentMethod)}</td>
          <td>{formatMoney(transaction.amount, transaction.currency)}</td>
        </tr>
      ))}
    </tbody>
  </table>
);
