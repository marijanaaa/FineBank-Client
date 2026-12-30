import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/api/apiRequest';
import { useAppMutation } from '@/api/hooks/useAppMutation';
import { queryKeys } from '@/api/queryKeys';
import type { CategoryLimits, Goal, SavingsChart, TransactionCategory } from '@/api/types';
import { getLocalDate } from '@/utils/format';

export const useGoal = (month: string) => {
  const today = getLocalDate(new Date());

  return useQuery({
    queryKey: queryKeys.goal(month, today),
    queryFn: ({ signal }) =>
      apiRequest<Goal>(`/goals?today=${today}&month=${month}`, { signal }),
  });
};

export const useCategoryLimits = () =>
  useQuery({
    queryKey: queryKeys.categoryLimits,
    queryFn: ({ signal }) => apiRequest<CategoryLimits>('/goals/category-limits', { signal }),
  });

export const useSavingsChart = (month: string) => {
  const today = getLocalDate(new Date());

  return useQuery({
    queryKey: queryKeys.savingsChart(month, today),
    queryFn: ({ signal }) =>
      apiRequest<SavingsChart>(`/goals/savings-chart?month=${month}&today=${today}`, { signal }),
    placeholderData: keepPreviousData,
  });
};

export const useSetGoal = () => {
  const queryClient = useQueryClient();

  return useAppMutation({
    mutationFn: (goal: { targetAmount: number; presentAmount: number }) =>
      apiRequest('/goals', {
        method: 'PATCH',
        body: { ...goal, today: getLocalDate(new Date()) },
      }),
    successMessage: 'The goal is saved.',
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['goals'] }),
  });
};

export const useSetCategoryLimit = () => {
  const queryClient = useQueryClient();

  return useAppMutation({
    mutationFn: ({ category, amount }: { category: TransactionCategory; amount: number }) =>
      apiRequest(`/goals/category-limits/${category}`, { method: 'PATCH', body: { amount } }),
    successMessage: 'The category limit is saved.',
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.categoryLimits }),
  });
};
