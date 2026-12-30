import { useCallback, useMemo, useState, type ReactNode } from 'react';
import {
  useConnectBank,
  useCreateLinkToken,
  useSyncBank,
} from '@/api/hooks/bankConnections/useBankConnectionsService';
import type { ConnectBankResult } from '@/api/types';
import { useMessages } from '@/components/molecules';
import { formatAccountNumber, formatAccountType } from '@/utils/format';
import { PlaidLinkWindow } from './PlaidLinkWindow';
import { BankLinkContext } from './useBankLink';

interface LinkSession {
  token: string;
  connectionId: string | null;
}

interface BankLinkProviderProps {
  children: ReactNode;
}

const describeResult = ({
  addedAccounts,
  alreadyConnectedAccounts,
}: ConnectBankResult) => {
  const messages: string[] = [];
  if (addedAccounts.length > 0) {
    messages.push(`Connected accounts: ${addedAccounts.length}.`);
  }
  if (alreadyConnectedAccounts.length > 0) {
    const names = alreadyConnectedAccounts
      .map(
        ({ type, lastDigits }) =>
          `${formatAccountType(type)} ${formatAccountNumber(lastDigits).slice(-4)}`,
      )
      .join(', ');
    messages.push(`Already connected before: ${names}.`);
  }
  return messages.join(' ') || 'No accounts were added.';
};

export const BankLinkProvider = ({ children }: BankLinkProviderProps) => {
  const { showMessage } = useMessages();
  const [session, setSession] = useState<LinkSession | null>(null);
  const { mutate: createLinkToken, isPending: isCreatingToken } = useCreateLinkToken();
  const { mutate: saveConnection, isPending: isConnecting } = useConnectBank();
  const { mutate: syncBank, isPending: isSyncing } = useSyncBank();

  const openLink = useCallback(
    (connectionId: string | null) =>
      createLinkToken(connectionId, {
        onSuccess: ({ linkToken }) => setSession({ token: linkToken, connectionId }),
      }),
    [createLinkToken],
  );

  const closeLink = useCallback(() => setSession(null), []);

  const handleLoadError = useCallback(() => {
    setSession(null);
    showMessage('The bank window could not be opened. Please try again.', 'error');
  }, [showMessage]);

  const handleSuccess = (publicToken: string | null) => {
    const connectionId = session?.connectionId;
    setSession(null);

    if (connectionId) {
      syncBank(connectionId, {
        onSuccess: () =>
          showMessage('The bank is reconnected. Its data is being updated.'),
      });
    } else if (publicToken) {
      saveConnection(publicToken, {
        onSuccess: (result) => showMessage(describeResult(result)),
      });
    }
  };

  const isBusy = isCreatingToken || isConnecting || isSyncing || session !== null;

  const context = useMemo(
    () => ({
      connectBank: () => openLink(null),
      reconnectBank: (connectionId: string) => openLink(connectionId),
      isBusy,
    }),
    [openLink, isBusy],
  );

  return (
    <BankLinkContext value={context}>
      {children}
      {session && (
        <PlaidLinkWindow
          key={session.token}
          token={session.token}
          onSuccess={handleSuccess}
          onClose={closeLink}
          onLoadError={handleLoadError}
        />
      )}
    </BankLinkContext>
  );
};
