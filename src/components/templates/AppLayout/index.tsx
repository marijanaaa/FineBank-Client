import { Outlet, useMatch } from 'react-router-dom';
import { useSessionCheck } from '@/api/hooks/auth/useSessionCheck';
import { useBankUpdates } from '@/api/hooks/bankConnections/useBankUpdates';
import type { User } from '@/api/types';
import { BankLinkProvider, SideMenu, TopBar } from '@/components/organisms';
import { routes } from '@/router/routes';
import { getFirstName } from '@/utils/format';
import styles from './index.module.scss';

interface AppLayoutProps {
  user: User;
}

export const AppLayout = ({ user }: AppLayoutProps) => {
  const isOverview = useMatch(routes.overview) !== null;
  useSessionCheck();
  useBankUpdates();

  return (
    <BankLinkProvider>
      <div className={styles.layout}>
        <SideMenu user={user} />
        <div className={styles.page}>
          <TopBar greetingName={isOverview ? getFirstName(user.fullName) : undefined} />
          <main className={styles.content}>
            <Outlet />
          </main>
        </div>
      </div>
    </BankLinkProvider>
  );
};
