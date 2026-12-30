import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useChangePassword } from '@/api/hooks/users/useSettingsService';
import { Button } from '@/components/atoms';
import { FormField } from '@/components/molecules';
import { newPasswordSchema, showApiError } from '@/utils/validation';
import styles from './index.module.scss';

const schema = z
  .object({
    oldPassword: z.string().min(1, 'Current password is required.'),
    newPassword: newPasswordSchema,
    retypePassword: z.string().min(1, 'Please retype the new password.'),
  })
  .refine((values) => values.newPassword === values.retypePassword, {
    message: 'Passwords do not match.',
    path: ['retypePassword'],
  });

export const SecuritySettingsForm = () => {
  const { mutate: changePassword, isPending } = useChangePassword();
  const { register, handleSubmit, reset, setError, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { oldPassword: '', newPassword: '', retypePassword: '' },
  });
  const { errors } = formState;

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={handleSubmit(({ oldPassword, newPassword }) =>
        changePassword(
          { oldPassword, newPassword },
          {
            onSuccess: () => reset(),
            onError: (error) => showApiError(error, ['oldPassword', 'newPassword'], setError),
          },
        ),
      )}
    >
      <FormField
        label="Old Password"
        type="password"
        autoComplete="current-password"
        error={errors.oldPassword?.message}
        {...register('oldPassword')}
      />
      <FormField
        label="New Password"
        type="password"
        autoComplete="new-password"
        error={errors.newPassword?.message}
        {...register('newPassword')}
      />
      <FormField
        label="Retype Password"
        type="password"
        autoComplete="new-password"
        error={errors.retypePassword?.message}
        {...register('retypePassword')}
      />
      {errors.root && (
        <p className={styles.error} role="alert">
          {errors.root.message}
        </p>
      )}
      <Button type="submit" isLoading={isPending} className={styles.submit}>
        Update Password
      </Button>
    </form>
  );
};
