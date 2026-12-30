import { zodResolver } from '@hookform/resolvers/zod';
import { useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useChangeBranchName } from '@/api/hooks/accounts/useAccountsService';
import type { Account } from '@/api/types';
import { Button } from '@/components/atoms';
import { Dialog, DialogActions, FormField } from '@/components/molecules';
import { formatAccountNumber, formatAccountType } from '@/utils/format';
import styles from './index.module.scss';

const schema = z.object({
  branchName: z
    .string()
    .trim()
    .max(100, 'Branch name must be at most 100 characters long.'),
});

interface EditAccountDialogProps {
  accounts: Account[];
  onClose: () => void;
}

interface BranchNameFormProps {
  account: Account;
  onSaved: () => void;
}

const BranchNameForm = ({ account, onSaved }: BranchNameFormProps) => {
  const { mutate: changeBranchName, isPending } = useChangeBranchName();
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { branchName: account.branchName ?? '' },
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(({ branchName }) =>
        changeBranchName({ id: account.id, branchName }, { onSuccess: onSaved }),
      )}
    >
      <FormField
        label="Branch Name"
        placeholder="Write the branch name here"
        isInDialog
        error={formState.errors.branchName?.message}
        {...register('branchName')}
      />
      <DialogActions>
        <Button type="submit" isLoading={isPending}>
          Save
        </Button>
      </DialogActions>
    </form>
  );
};

export const EditAccountDialog = ({ accounts, onClose }: EditAccountDialogProps) => {
  const selectId = useId();
  const [selectedId, setSelectedId] = useState(accounts[0]?.id);
  const account = accounts.find(({ id }) => id === selectedId) ?? accounts[0];

  return (
    <Dialog title="Edit account" onClose={onClose}>
      {accounts.length > 1 && (
        <div className={styles.field}>
          <label htmlFor={selectId}>Account</label>
          <select
            id={selectId}
            className={styles.select}
            value={account.id}
            onChange={(event) => setSelectedId(event.target.value)}
          >
            {accounts.map(({ id, type, bankName, lastDigits }) => (
              <option key={id} value={id}>
                {`${formatAccountType(type)} ${formatAccountNumber(lastDigits).slice(-4)}, ${bankName}`}
              </option>
            ))}
          </select>
        </div>
      )}
      <BranchNameForm key={account.id} account={account} onSaved={onClose} />
    </Dialog>
  );
};
