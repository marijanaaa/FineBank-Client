import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link, useLocation } from 'react-router-dom';
import { z } from 'zod';
import { useLogIn } from '@/api/hooks/auth/useAuthService';
import { Button, Checkbox } from '@/components/atoms';
import { FormField } from '@/components/molecules';
import { AuthLayout } from '@/components/templates';
import styles from '@/components/templates/AuthLayout/form.module.scss';
import { routes } from '@/router/routes';
import { showApiError } from '@/utils/validation';

const schema = z.object({
  email: z.string().trim().min(1, 'Email address is required.'),
  password: z.string().min(1, 'Password is required.'),
  keepSignedIn: z.boolean(),
});

export const LoginPage = () => {
  const location = useLocation();
  const registeredEmail = (location.state as { email?: string } | null)?.email ?? '';
  const { mutate: logIn, isPending } = useLogIn();
  const { register, handleSubmit, setError, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: registeredEmail, password: '', keepSignedIn: false },
  });
  const { errors } = formState;

  return (
    <AuthLayout position="middle">
      <title>Login | FineBank</title>
      <form
        className={`${styles.form} ${styles.middleForm}`}
        aria-label="Login"
        noValidate
        onSubmit={handleSubmit((values) =>
          logIn(values, {
            onError: (error) => showApiError(error, ['email', 'password'], setError),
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
        <FormField
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••••••••"
          error={errors.password?.message}
          labelAction={
            <Link to={routes.forgotPassword} className={styles.smallLink}>
              Forgot Password?
            </Link>
          }
          {...register('password')}
        />
        <div className={styles.actions}>
          <Checkbox label="Keep me signed in" {...register('keepSignedIn')} />
          {errors.root && (
            <p className={styles.error} role="alert">
              {errors.root.message}
            </p>
          )}
          <Button type="submit" isLoading={isPending}>
            Login
          </Button>
        </div>
      </form>
      <p className={styles.bottom}>
        <Link to={routes.signup} className={styles.link}>
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
};
