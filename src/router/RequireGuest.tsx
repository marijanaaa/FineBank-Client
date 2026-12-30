import { Navigate, Outlet } from 'react-router-dom';
import { useCurrentUser } from '@/api/hooks/auth/useCurrentUser';
import { Spinner } from '@/components/atoms';
import { routes } from './routes';

export const RequireGuest = () => {
  const { data: user, isPending } = useCurrentUser();

  if (user) {
    return <Navigate to={routes.overview} replace />;
  }
  return isPending ? <Spinner /> : <Outlet />;
};
