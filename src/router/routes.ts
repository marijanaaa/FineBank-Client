export const routes = {
  overview: '/',
  balances: '/balances',
  accountDetails: '/balances/:accountId',
  transactions: '/transactions',
  bills: '/bills',
  expenses: '/expenses',
  goals: '/goals',
  settings: '/settings',
  login: '/login',
  signup: '/signup',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  terms: '/terms',
} as const;

export const getAccountDetailsPath = (accountId: string) =>
  routes.accountDetails.replace(':accountId', accountId);
