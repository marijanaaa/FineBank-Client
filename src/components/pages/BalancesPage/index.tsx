import { useState } from 'react';
import { useAccounts } from '@/api/hooks/accounts/useAccountsService';
import { useBankConnections } from '@/api/hooks/bankConnections/useBankConnectionsService';
import type { Account } from '@/api/types';
import { Card, Spinner } from '@/components/atoms';
import { ErrorState, Section } from '@/components/molecules';
import {
  AccountCard,
  AddAccountCard,
  EditAccountDialog,
  NoBankState,
  RemoveAccountDialog,
} from '@/components/organisms';
import { hasOtherAccountsOfBank } from '@/utils/accounts';
import styles from './index.module.scss';

export const BalancesPage = () => {
  const { data, error, refetch } = useAccounts();
  const { data: connections } = useBankConnections();
  const [accountToRemove, setAccountToRemove] = useState<Account | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const renderContent = () => {
    if (!data) {
      return (
        <Card>
          {error ? <ErrorState error={error} onRetry={refetch} /> : <Spinner />}
        </Card>
      );
    }
    if (data.accounts.length === 0) {
      return <NoBankState />;
    }
    return (
      <div className={styles.cards} role="list">
        {data.accounts.map((account) => (
          <AccountCard
            key={account.id}
            account={account}
            connection={connections?.find(({ id }) => id === account.bankConnectionId)}
            onRemove={() => setAccountToRemove(account)}
          />
        ))}
        <AddAccountCard onEdit={() => setIsEditing(true)} />
      </div>
    );
  };

  return (
    <Section title="Balances" isPageTitle>
      <title>Balances | FineBank</title>
      {renderContent()}
      {data && accountToRemove && (
        <RemoveAccountDialog
          account={accountToRemove}
          hasOtherAccountsOfBank={hasOtherAccountsOfBank(data.accounts, accountToRemove)}
          onClose={() => setAccountToRemove(null)}
        />
      )}
      {data && isEditing && (
        <EditAccountDialog accounts={data.accounts} onClose={() => setIsEditing(false)} />
      )}
    </Section>
  );
};
