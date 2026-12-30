import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { useForgotPassword } from '@/api/hooks/auth/useAuthService';
import { Button } from '@/components/atoms';
import { FormField } from '@/components/molecules';
import { AuthLayout } from '@/components/templates';
import styles from '@/components/templates/AuthLayout/form.module.scss';
import { routes } from '@/router/routes';
import { emailSchema, showApiError } from '@/utils/validation';

const schema = z.object({ email: emailSchema });

export const ForgotPasswordPage = () => {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const { mutate: requestLink, isPending } = useForgotPassword();
  const { register, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
  });
  const { errors } = formState;

  const backLink = (
    <p className={styles.back}>
      <Link to={routes.login}>Back to login</Link>
    </p>
  );

  if (sentTo) {
    return (
      <AuthLayout
        title="Email sent"
        text={`If ${sentTo} has a FineBank account, a password reset link is on its way. The link works for 1 hour.`}
      >
        <title>Email sent | FineBank</title>
        {backLink}
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Forgot Password?"
      text="Enter your email address to get the password reset link."
    >
      <title>Forgot Password | FineBank</title>
      <form
        className={`${styles.form} ${styles.lowForm}`}
        aria-label="Forgot Password"
        noValidate
        onSubmit={handleSubmit(({ email }) =>
          requestLink(email, {
            onSuccess: () => setSentTo(email),
            onError: (error) => showApiError(error, ['email'], setError),
          }),
        )}
      >
        <FormField
          label="Email Address"
          type="email"
          autoComplete="username"
          placeholder="hello@example.com"
          error={errors.email?.message}
          {...register('email')}
        />
        <div className={styles.actions}>
          {errors.root && (
            <p className={styles.error} role="alert">
              {errors.root.message}
            </p>
          )}
          <Button type="submit" isLoading={isPending}>
            Password Reset
          </Button>
        </div>
      </form>
      {backLink}
    </AuthLayout>
  );
};
