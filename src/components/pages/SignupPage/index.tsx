import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { useRegister } from '@/api/hooks/auth/useAuthService';
import { Button } from '@/components/atoms';
import { FormField, useMessages } from '@/components/molecules';
import { AuthLayout } from '@/components/templates';
import styles from '@/components/templates/AuthLayout/form.module.scss';
import { routes } from '@/router/routes';
import { emailSchema, newPasswordSchema, showApiError } from '@/utils/validation';

const schema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, 'Name is required.')
    .max(100, 'Name must be at most 100 characters long.'),
  email: emailSchema,
  password: newPasswordSchema,
});

export const SignupPage = () => {
  const navigate = useNavigate();
  const { showMessage } = useMessages();
  const { mutate: registerUser, isPending } = useRegister();
  const { register, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { fullName: '', email: '', password: '' },
  });
  const { errors } = formState;

  return (
    <AuthLayout position="high" title="Create an account">
      <title>Create an account | FineBank</title>
      <form
        className={`${styles.form} ${styles.highForm}`}
        aria-label="Create an account"
        noValidate
        onSubmit={handleSubmit((values) =>
          registerUser(values, {
            onSuccess: () => {
              showMessage('Your account is created. You can log in now.');
              void navigate(routes.login, { state: { email: values.email } });
            },
            onError: (error) =>
              showApiError(error, ['fullName', 'email', 'password'], setError),
          }),
        )}
      >
        <FormField
          label="Name"
          autoComplete="name"
          placeholder="Your full name"
          error={errors.fullName?.message}
          {...register('fullName')}
        />
        <FormField
          label="Email Address"
          type="email"
          autoComplete="username"
          placeholder="hello@example.com"
          error={errors.email?.message}
          {...register('email')}
        />
        <FormField
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 12 characters"
          error={errors.password?.message}
          {...register('password')}
        />
        <div className={styles.actions}>
          <p className={styles.terms}>
            By continuing, you agree to our{' '}
            <Link to={routes.terms} target="_blank">
              terms of service.
            </Link>
          </p>
          {errors.root && (
            <p className={styles.error} role="alert">
              {errors.root.message}
            </p>
          )}
          <Button type="submit" isLoading={isPending}>
            Sign up
          </Button>
        </div>
      </form>
      <p className={styles.bottom}>
        Already have an account?{' '}
        <Link to={routes.login} className={styles.link}>
          Sign in here
        </Link>
      </p>
    </AuthLayout>
  );
};
