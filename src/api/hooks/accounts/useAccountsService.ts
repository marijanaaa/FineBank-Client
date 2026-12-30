import { useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/api/apiRequest';
import { useAppMutation } from '@/api/hooks/useAppMutation';
import { queryKeys } from '@/api/queryKeys';
import type { Account, Accounts } from '@/api/types';

export const useAccounts = () =>
  useQuery({
    queryKey: queryKeys.accounts,
    queryFn: ({ signal }) => apiRequest<Accounts>('/accounts', { signal }),
  });

export const useAccount = (id: string) =>
  useQuery({
    queryKey: queryKeys.account(id),
    queryFn: ({ signal }) =>
      apiRequest<Account>(`/accounts/${encodeURIComponent(id)}`, { signal }),
  });

export const useChangeBranchName = () => {
  const queryClient = useQueryClient();

  return useAppMutation({
    mutationFn: ({ id, branchName }: { id: string; branchName: string }) =>
      apiRequest(`/accounts/${id}`, { method: 'PATCH', body: { branchName } }),
    successMessage: 'The branch name is saved.',
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.accounts }),
  });
};

export const useRemoveAccount = () => {
  const queryClient = useQueryClient();

  return useAppMutation({
    mutationFn: (id: string) => apiRequest(`/accounts/${id}`, { method: 'DELETE' }),
    successMessage: 'The account is removed.',
    onSuccess: async (_, id) => {
      queryClient.removeQueries({ queryKey: queryKeys.account(id), type: 'inactive' });
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.accounts, exact: true }),
        queryClient.invalidateQueries({ queryKey: queryKeys.bankConnections }),
        queryClient.invalidateQueries({ queryKey: queryKeys.transactions }),
      ]);
    },
  });
};
