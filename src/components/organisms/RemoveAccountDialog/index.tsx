import { useRemoveAccount } from '@/api/hooks/accounts/useAccountsService';
import type { Account } from '@/api/types';
import { Button } from '@/components/atoms';
import { Dialog, DialogActions } from '@/components/molecules';
import { formatAccountNumber, formatAccountType } from '@/utils/format';
import styles from './index.module.scss';

interface RemoveAccountDialogProps {
  account: Account;
  hasOtherAccountsOfBank: boolean;
  onClose: () => void;
  onRemoved?: () => void;
}

export const RemoveAccountDialog = ({
  account,
  hasOtherAccountsOfBank,
  onClose,
  onRemoved,
}: RemoveAccountDialogProps) => {
  const { mutate: removeAccount, isPending } = useRemoveAccount();
  const name = `${formatAccountType(account.type)} ${formatAccountNumber(account.lastDigits)}`;

  const handleRemove = () =>
    removeAccount(account.id, {
      onSuccess: () => {
        onClose();
        onRemoved?.();
      },
    });

  return (
    <Dialog title="Remove account?" onClose={onClose}>
      <div className={styles.text}>
        <p>
          {name} and its transactions will be deleted from FineBank. Your bank account
          itself does not change.
        </p>
        <p>
          {hasOtherAccountsOfBank
            ? `Your other accounts of ${account.bankName} stay connected.`
            : `This is the last account of ${account.bankName}, so FineBank also ends its connection to the bank.`}
        </p>
      </div>
      <DialogActions>
        <Button variant="text" onClick={onClose}>
          Cancel
        </Button>
        <Button isLoading={isPending} onClick={handleRemove}>
          Remove
        </Button>
      </DialogActions>
    </Dialog>
  );
};
