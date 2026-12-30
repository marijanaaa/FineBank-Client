import { Button, Card } from '@/components/atoms';
import { useBankLink } from '../BankLink/useBankLink';
import styles from './index.module.scss';

interface AddAccountCardProps {
  onEdit: () => void;
}

export const AddAccountCard = ({ onEdit }: AddAccountCardProps) => {
  const { connectBank, isBusy } = useBankLink();

  return (
    <Card role="listitem" className={styles.card}>
      <Button className={styles.button} isLoading={isBusy} onClick={connectBank}>
        Add Accounts
      </Button>
      <Button className={styles.button} variant="text" onClick={onEdit}>
        Edit Accounts
      </Button>
    </Card>
  );
};
