import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useSetCategoryLimit } from '@/api/hooks/goals/useGoalsService';
import type { CategoryLimit } from '@/api/types';
import { Button } from '@/components/atoms';
import { Dialog, DialogActions, FormField } from '@/components/molecules';

const schema = z.object({
  amount: z
    .number({ error: 'Enter a valid amount.' })
    .positive('Limit must be greater than 0.'),
});

interface EditCategoryLimitDialogProps {
  limit: CategoryLimit;
  onClose: () => void;
}

export const EditCategoryLimitDialog = ({ limit, onClose }: EditCategoryLimitDialogProps) => {
  const { mutate: setLimit, isPending } = useSetCategoryLimit();
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { amount: limit.amount ?? 0 },
  });

  return (
    <Dialog title={`Edit ${limit.category} limit`} onClose={onClose}>
      <form
        noValidate
        onSubmit={handleSubmit(({ amount }) =>
          setLimit({ category: limit.category, amount }, { onSuccess: onClose }),
        )}
      >
        <FormField
          label="Limit"
          type="number"
          step="0.01"
          isInDialog
          error={formState.errors.amount?.message}
          {...register('amount', { valueAsNumber: true })}
        />
        <DialogActions>
          <Button type="submit" isLoading={isPending}>
            Save
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
