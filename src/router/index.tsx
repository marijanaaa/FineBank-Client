import type { RouteObject } from 'react-router-dom';
import {
  AccountDetailsPage,
  BalancesPage,
  ErrorPage,
  ForgotPasswordPage,
  LoginPage,
  NotReadyPage,
  OverviewPage,
  ResetPasswordPage,
  SignupPage,
  TermsPage,
  TransactionsPage,
} from '@/components/pages';
import { RequireAuth } from './RequireAuth';
import { RequireGuest } from './RequireGuest';
import { routes } from './routes';

export const routeObjects: RouteObject[] = [
  {
    errorElement: (
      <ErrorPage title="Something went wrong" text="Please open the page again." />
    ),
    children: [
      {
        element: <RequireGuest />,
        children: [
          { path: routes.login, element: <LoginPage /> },
          { path: routes.signup, element: <SignupPage /> },
          { path: routes.forgotPassword, element: <ForgotPasswordPage /> },
        ],
      },
      { path: routes.resetPassword, element: <ResetPasswordPage /> },
      { path: routes.terms, element: <TermsPage /> },
      {
        element: <RequireAuth />,
        children: [
          { path: routes.overview, element: <OverviewPage /> },
          { path: routes.balances, element: <BalancesPage /> },
          { path: routes.accountDetails, element: <AccountDetailsPage /> },
          { path: routes.transactions, element: <TransactionsPage /> },
          { path: routes.bills, element: <NotReadyPage title="Bills" /> },
          { path: routes.expenses, element: <NotReadyPage title="Expenses" /> },
          { path: routes.goals, element: <NotReadyPage title="Goals" /> },
          { path: routes.settings, element: <NotReadyPage title="Settings" /> },
        ],
      },
      {
        path: '*',
        element: (
          <ErrorPage
            title="Page not found"
            text="This page does not exist in FineBank."
          />
        ),
      },
    ],
  },
];
