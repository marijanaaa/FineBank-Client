import { Navigate } from 'react-router-dom';
import { useCurrentUser } from '@/api/hooks/auth/useCurrentUser';
import { Spinner } from '@/components/atoms';
import { ErrorState } from '@/components/molecules';
import { AppLayout } from '@/components/templates';
import { routes } from './routes';

export const RequireAuth = () => {
  const { data: user, error, refetch } = useCurrentUser();

  if (user) {
    return <AppLayout user={user} />;
  }
  if (user === null) {
    return <Navigate to={routes.login} replace />;
  }
  return error ? <ErrorState error={error} onRetry={refetch} /> : <Spinner />;
};
