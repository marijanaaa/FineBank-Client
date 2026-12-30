import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/api/apiRequest';
import { queryKeys } from '@/api/queryKeys';
import type { CategoryExpenses, ComparisonPeriod, ExpenseComparison } from '@/api/types';
import { getLocalDate } from '@/utils/format';

export const useExpenseComparison = (period: ComparisonPeriod) => {
  const today = getLocalDate(new Date());

  return useQuery({
    queryKey: queryKeys.expenseComparison(period, today),
    queryFn: ({ signal }) => {
      const search = new URLSearchParams({ period, today });
      return apiRequest<ExpenseComparison>(`/expenses/comparison?${search}`, { signal });
    },
    placeholderData: keepPreviousData,
  });
};

export const useCategoryExpenses = () => {
  const today = getLocalDate(new Date());

  return useQuery({
    queryKey: queryKeys.categoryExpenses(today),
    queryFn: ({ signal }) =>
      apiRequest<CategoryExpenses[]>(`/expenses/categories?today=${today}`, { signal }),
  });
};
