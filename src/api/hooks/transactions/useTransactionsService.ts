import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/api/apiRequest';
import { queryKeys } from '@/api/queryKeys';
import type { TransactionFilter, TransactionPage } from '@/api/types';

const recentTransactionCount = 5;
const nextPageSize = 20;

const createSearch = (
  limit: number,
  cursor: string | null,
  filter?: TransactionFilter,
) => {
  const search = new URLSearchParams({ limit: String(limit) });
  if (filter) {
    search.set('type', filter);
  }
  if (cursor) {
    search.set('cursor', cursor);
  }
  return search;
};

export const useRecentTransactions = (filter: TransactionFilter) =>
  useQuery({
    queryKey: queryKeys.transactionList('recent', filter),
    queryFn: async ({ signal }) => {
      const search = createSearch(recentTransactionCount, null, filter);
      const page = await apiRequest<TransactionPage>(`/transactions?${search}`, {
        signal,
      });
      return page.transactions;
    },
  });

export const useTransactions = (filter: TransactionFilter, firstPageSize: number) =>
  useInfiniteQuery({
    queryKey: queryKeys.transactionList('all', filter),
    queryFn: ({ pageParam, signal }) => {
      const limit = pageParam ? nextPageSize : firstPageSize;
      const search = createSearch(limit, pageParam, filter);
      return apiRequest<TransactionPage>(`/transactions?${search}`, { signal });
    },
    initialPageParam: null as string | null,
    getNextPageParam: (page) => page.nextCursor,
  });

export const useAccountTransactions = (accountId: string, firstPageSize: number) =>
  useInfiniteQuery({
    queryKey: queryKeys.transactionList(accountId, 'All'),
    queryFn: ({ pageParam, signal }) => {
      const search = createSearch(pageParam ? nextPageSize : firstPageSize, pageParam);
      return apiRequest<TransactionPage>(
        `/accounts/${encodeURIComponent(accountId)}/transactions?${search}`,
        { signal },
      );
    },
    initialPageParam: null as string | null,
    getNextPageParam: (page) => page.nextCursor,
  });
