import { useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/api/apiRequest';
import { useAppMutation } from '@/api/hooks/useAppMutation';
import { queryKeys } from '@/api/queryKeys';
import type { BankConnection, ConnectBankResult, LinkToken } from '@/api/types';

const loadingCheckInterval = 3_000;
const maximumLoadingChecks = 100;
const maximumReconnectChecks = 10;

export const useBankConnections = () =>
  useQuery({
    queryKey: queryKeys.bankConnections,
    queryFn: ({ signal }) =>
      apiRequest<BankConnection[]>('/bank-connections', { signal }),
    refetchInterval: ({ state }) =>
      state.data?.some((connection) => connection.status === 'Loading') &&
      state.dataUpdateCount < maximumLoadingChecks
        ? loadingCheckInterval
        : false,
  });

export const useCreateLinkToken = () =>
  useAppMutation({
    mutationFn: (connectionId: string | null) =>
      apiRequest<LinkToken>(
        connectionId
          ? `/bank-connections/${connectionId}/link-token`
          : '/bank-connections/link-token',
        { method: 'POST' },
      ),
  });

export const useConnectBank = () => {
  const queryClient = useQueryClient();

  return useAppMutation({
    mutationFn: (publicToken: string) =>
      apiRequest<ConnectBankResult>('/bank-connections', {
        method: 'POST',
        body: { publicToken },
      }),
    onSuccess: () =>
      Promise.all([
        queryClient.resetQueries({ queryKey: queryKeys.bankConnections }),
        queryClient.invalidateQueries({ queryKey: queryKeys.accounts }),
      ]),
  });
};

export const useSyncBank = () => {
  const queryClient = useQueryClient();

  const refreshUntilReconnected = async (connectionId: string) => {
    for (let check = 0; check < maximumReconnectChecks; check++) {
      await new Promise((resolve) => setTimeout(resolve, loadingCheckInterval));
      await queryClient.refetchQueries({ queryKey: queryKeys.bankConnections });
      const connection = queryClient
        .getQueryData<BankConnection[]>(queryKeys.bankConnections)
        ?.find(({ id }) => id === connectionId);
      if (connection?.status !== 'ReconnectRequired') {
        return;
      }
    }
  };

  return useAppMutation({
    mutationFn: (connectionId: string) =>
      apiRequest(`/bank-connections/${connectionId}/sync`, { method: 'POST' }),
    onSuccess: (_, connectionId) => {
      void refreshUntilReconnected(connectionId);
    },
  });
};
