import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { useResetPassword } from '@/api/hooks/auth/useAuthService';
import { Button } from '@/components/atoms';
import { FormField, useMessages } from '@/components/molecules';
import { AuthLayout } from '@/components/templates';
import styles from '@/components/templates/AuthLayout/form.module.scss';
import { routes } from '@/router/routes';
import { newPasswordSchema, showApiError } from '@/utils/validation';

const schema = z
  .object({ newPassword: newPasswordSchema, repeatedPassword: z.string() })
  .refine((values) => values.newPassword === values.repeatedPassword, {
    path: ['repeatedPassword'],
    message: 'The passwords are not the same.',
  });

const readLink = () => {
  const parameters = new URLSearchParams(window.location.hash.slice(1));
  return { email: parameters.get('email'), token: parameters.get('token') };
};

export const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const { showMessage } = useMessages();
  const [{ email, token }] = useState(readLink);
  const { mutate: resetPassword, isPending } = useResetPassword();
  const { register, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { newPassword: '', repeatedPassword: '' },
  });
  const { errors } = formState;

  useEffect(() => {
    window.history.replaceState(window.history.state, '', window.location.pathname);
  }, []);

  const newLink = (
    <p className={styles.back}>
      <Link to={routes.forgotPassword}>Request a new link</Link>
    </p>
  );

  if (!email || !token) {
    return (
      <AuthLayout
        title="This link is not valid"
        text="Open the link from your email again, or request a new one."
      >
        <title>New password | FineBank</title>
        {newLink}
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="New password" text={`Choose a new password for ${email}.`}>
      <title>New password | FineBank</title>
      <form
        className={`${styles.form} ${styles.lowForm}`}
        aria-label="New password"
        noValidate
        onSubmit={handleSubmit(({ newPassword }) =>
          resetPassword(
            { email, token, newPassword },
            {
              onSuccess: () => {
                showMessage('Your password is changed. Log in with the new one.');
                void navigate(routes.login, { state: { email } });
              },
              onError: (error) => showApiError(error, ['newPassword'], setError),
            },
          ),
        )}
      >
        <FormField
          label="New Password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 12 characters"
          error={errors.newPassword?.message}
          {...register('newPassword')}
        />
        <FormField
          label="Repeat Password"
          type="password"
          autoComplete="new-password"
          error={errors.repeatedPassword?.message}
          {...register('repeatedPassword')}
        />
        <div className={styles.actions}>
          {errors.root && (
            <p className={styles.error} role="alert">
              {errors.root.message}
            </p>
          )}
          <Button type="submit" isLoading={isPending}>
            Save password
          </Button>
        </div>
      </form>
      {errors.root && newLink}
    </AuthLayout>
  );
};
