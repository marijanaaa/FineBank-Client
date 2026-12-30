import { useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/api/apiRequest';
import { queryKeys } from '@/api/queryKeys';
import type { Bill } from '@/api/types';

export const useBills = () =>
  useQuery({
    queryKey: queryKeys.bills,
    queryFn: ({ signal }) => apiRequest<Bill[]>('/bills', { signal }),
  });
