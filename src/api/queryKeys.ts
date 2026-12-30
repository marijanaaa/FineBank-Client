import type { ComparisonPeriod, TransactionFilter } from './types';

export const queryKeys = {
  currentUser: ['current-user'] as const,
  accounts: ['accounts'] as const,
  account: (id: string) => ['accounts', id] as const,
  bankConnections: ['bank-connections'] as const,
  transactions: ['transactions'] as const,
  transactionList: (source: string, filter: TransactionFilter) =>
    ['transactions', source, filter] as const,
  expenseComparison: (period: ComparisonPeriod, today: string) =>
    ['transactions', 'expense-comparison', period, today] as const,
  categoryExpenses: (today: string) =>
    ['transactions', 'category-expenses', today] as const,
  goal: (month: string, today: string) => ['goals', month, today] as const,
  categoryLimits: ['goals', 'category-limits'] as const,
  savingsChart: (month: string, today: string) => ['goals', 'savings-chart', month, today] as const,
  bills: ['bills'] as const,
  search: (query: string) => ['search', query] as const,
};
