import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useSetGoal } from '@/api/hooks/goals/useGoalsService';
import type { Goal } from '@/api/types';
import { Button } from '@/components/atoms';
import { Dialog, DialogActions, FormField } from '@/components/molecules';

const schema = z.object({
  targetAmount: z
    .number({ error: 'Enter a valid amount.' })
    .positive('Target amount must be greater than 0.'),
  presentAmount: z
    .number({ error: 'Enter a valid amount.' })
    .min(0, 'Present amount cannot be negative.'),
});

interface EditGoalDialogProps {
  goal: Goal;
  onClose: () => void;
}

export const EditGoalDialog = ({ goal, onClose }: EditGoalDialogProps) => {
  const { mutate: setGoal, isPending } = useSetGoal();
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { targetAmount: goal.targetAmount, presentAmount: goal.presentAmount },
  });

  return (
    <Dialog title="Edit goal" onClose={onClose}>
      <form
        noValidate
        onSubmit={handleSubmit((values) => setGoal(values, { onSuccess: onClose }))}
      >
        <FormField
          label="Target Amount"
          type="number"
          step="0.01"
          isInDialog
          error={formState.errors.targetAmount?.message}
          {...register('targetAmount', { valueAsNumber: true })}
        />
        <FormField
          label="Present Amount"
          type="number"
          step="0.01"
          isInDialog
          error={formState.errors.presentAmount?.message}
          {...register('presentAmount', { valueAsNumber: true })}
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
