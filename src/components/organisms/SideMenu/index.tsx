import clsx from 'clsx';
import { Link, NavLink } from 'react-router-dom';
import { useLogOut } from '@/api/hooks/auth/useAuthService';
import type { User } from '@/api/types';
import LogoutIcon from '@/assets/icons/logout.svg?react';
import BalancesIcon from '@/assets/icons/menu-balances.svg?react';
import BillsIcon from '@/assets/icons/menu-bills.svg?react';
import ExpensesIcon from '@/assets/icons/menu-expenses.svg?react';
import GoalsIcon from '@/assets/icons/menu-goals.svg?react';
import OverviewIcon from '@/assets/icons/menu-overview.svg?react';
import SettingsIcon from '@/assets/icons/menu-settings.svg?react';
import TransactionsIcon from '@/assets/icons/menu-transactions.svg?react';
import MoreIcon from '@/assets/icons/more.svg?react';
import { Logo } from '@/components/atoms';
import { routes } from '@/router/routes';
import { getInitials } from '@/utils/format';
import styles from './index.module.scss';

const menuItems = [
  { name: 'Overview', path: routes.overview, Icon: OverviewIcon },
  { name: 'Balances', path: routes.balances, Icon: BalancesIcon },
  { name: 'Transactions', path: routes.transactions, Icon: TransactionsIcon },
  { name: 'Bills', path: routes.bills, Icon: BillsIcon },
  { name: 'Expenses', path: routes.expenses, Icon: ExpensesIcon },
  { name: 'Goals', path: routes.goals, Icon: GoalsIcon },
  { name: 'Settings', path: routes.settings, Icon: SettingsIcon },
];

interface SideMenuProps {
  user: User;
}

export const SideMenu = ({ user }: SideMenuProps) => {
  const { mutate: logOut, isPending } = useLogOut();

  return (
    <aside className={styles.menu}>
      <Link to={routes.overview} aria-label="FINEbank.IO, open Overview">
        <Logo />
      </Link>
      <nav className={styles.items} aria-label="Main">
        {menuItems.map(({ name, path, Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === routes.overview}
            className={({ isActive }) => clsx(styles.item, isActive && styles.active)}
          >
            <Icon aria-hidden="true" />
            {name}
          </NavLink>
        ))}
      </nav>
      <div className={styles.footer}>
        <button
          type="button"
          className={styles.logout}
          disabled={isPending}
          onClick={() => logOut()}
        >
          <span className={styles.logoutIcon}>
            <LogoutIcon aria-hidden="true" />
          </span>
          Logout
        </button>
        <div className={styles.profile}>
          {user.profilePictureUrl ? (
            <img src={user.profilePictureUrl} alt="" className={styles.picture} />
          ) : (
            <span className={styles.picture} aria-hidden="true">
              {getInitials(user.fullName)}
            </span>
          )}
          <div className={styles.user}>
            <p className={styles.name} title={user.fullName}>
              {user.fullName}
            </p>
            <Link to={routes.settings} className={styles.profileLink}>
              View profile
            </Link>
          </div>
          <Link to={routes.settings} className={styles.more} aria-label="Open Settings">
            <MoreIcon />
          </Link>
        </div>
      </div>
    </aside>
  );
};
