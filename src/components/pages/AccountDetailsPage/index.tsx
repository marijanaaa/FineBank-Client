import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ApiError } from '@/api/ApiError';
import { useAccount, useAccounts } from '@/api/hooks/accounts/useAccountsService';
import { useBankConnections } from '@/api/hooks/bankConnections/useBankConnectionsService';
import { useAccountTransactions } from '@/api/hooks/transactions/useTransactionsService';
import { Card, Spinner } from '@/components/atoms';
import { ErrorState, Section, StateMessage } from '@/components/molecules';
import {
  AccountDetailsCard,
  AccountHistoryTable,
  EditAccountDialog,
  RemoveAccountDialog,
  TransactionList,
} from '@/components/organisms';
import { routes } from '@/router/routes';
import { hasOtherAccountsOfBank } from '@/utils/accounts';
import styles from './index.module.scss';

const firstPageSize = 4;

export const AccountDetailsPage = () => {
  const { accountId = '' } = useParams();
  const navigate = useNavigate();
  const { data: account, error, refetch } = useAccount(accountId);
  const { data: allAccounts } = useAccounts();
  const { data: connections } = useBankConnections();
  const history = useAccountTransactions(accountId, firstPageSize);
  const [openDialog, setOpenDialog] = useState<'edit' | 'remove' | null>(null);
  const closeDialog = () => setOpenDialog(null);

  if (error instanceof ApiError && error.status === 404) {
    return (
      <Section title="Account Details" isPageTitle>
        <title>Account Details | FineBank</title>
        <Card>
          <StateMessage title="This account does not exist or was removed." />
        </Card>
      </Section>
    );
  }

  const renderDetails = () => {
    if (!account) {
      return (
        <Card>
          {error ? <ErrorState error={error} onRetry={refetch} /> : <Spinner />}
        </Card>
      );
    }
    return (
      <AccountDetailsCard
        account={account}
        connection={connections?.find(({ id }) => id === account.bankConnectionId)}
        onEdit={() => setOpenDialog('edit')}
        onRemove={() => setOpenDialog('remove')}
      />
    );
  };

  return (
    <div className={styles.page}>
      <title>Account Details | FineBank</title>
      <Section title="Account Details" isPageTitle>
        {renderDetails()}
      </Section>
      <Section title="Transactions History">
        <TransactionList
          query={history}
          emptyText="This account has no transactions yet."
          className={styles.history}
          renderTable={(transactions) => (
            <AccountHistoryTable transactions={transactions} />
          )}
        />
      </Section>
      {account && openDialog === 'edit' && (
        <EditAccountDialog accounts={[account]} onClose={closeDialog} />
      )}
      {account && openDialog === 'remove' && (
        <RemoveAccountDialog
          account={account}
          hasOtherAccountsOfBank={hasOtherAccountsOfBank(
            allAccounts?.accounts ?? [],
            account,
          )}
          onClose={closeDialog}
          onRemoved={() => void navigate(routes.balances, { replace: true })}
        />
      )}
    </div>
  );
};
