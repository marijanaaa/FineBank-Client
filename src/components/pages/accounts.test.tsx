import { act, screen, waitFor, within } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import type { PlaidLinkOptionsWithLinkToken } from 'react-plaid-link';
import { createAccount, createConnection, fakeApi } from '@/test/fakeApi';
import { renderApp } from '@/test/renderApp';
import { server } from '@/test/server';

const plaid = vi.hoisted(() => ({
  open: vi.fn(),
  options: null as unknown,
}));

vi.mock('react-plaid-link', () => ({
  usePlaidLink: (options: unknown) => {
    plaid.options = options;
    return { open: plaid.open, ready: true, error: null };
  },
}));

const getPlaidOptions = () => plaid.options as PlaidLinkOptionsWithLinkToken;

beforeEach(() => {
  plaid.open.mockClear();
  plaid.options = null;
});

describe('Overview', () => {
  it('shows the total and moves between the accounts', async () => {
    const { user } = renderApp('/');

    expect(await screen.findByText('$950.50')).toBeVisible();
    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
    expect(screen.getByText('$1,250.50')).toBeVisible();

    await user.click(screen.getByRole('button', { name: 'Next' }));

    expect(screen.getByText('$300.00')).toBeVisible();
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
    expect(screen.getByRole('img', { name: 'Account 2 of 2' })).toBeVisible();
  });

  it('shows the latest five transactions', async () => {
    renderApp('/');

    expect(await screen.findByText('Item 5')).toBeVisible();
    expect(screen.queryByText('Item 6')).not.toBeInTheDocument();
  });

  it('keeps the other parts when one part fails', async () => {
    server.use(http.get('*/api/accounts', () => new HttpResponse(null, { status: 500 })));
    renderApp('/');

    expect(await screen.findByRole('button', { name: 'Try again' })).toBeVisible();
    expect(await screen.findByText('Item 1')).toBeVisible();
  });

  it('offers to connect a bank when no bank is connected', async () => {
    fakeApi.state.accounts = [];
    fakeApi.state.connections = [];
    renderApp('/');

    expect(await screen.findByRole('button', { name: 'Connect a bank' })).toBeVisible();
  });
});

describe('Balances', () => {
  it('shows a card for every account', async () => {
    renderApp('/balances');

    const card = await screen.findByRole('listitem', { name: /Credit Card/ });
    expect(within(card).getByText('**** **** **** 2222')).toBeVisible();
    expect(within(card).getByText('$300.00')).toBeVisible();
    expect(within(card).getByText('First Bank')).toBeVisible();
  });

  it('removes an account only after a confirmation', async () => {
    const { user } = renderApp('/balances');
    const remove = await screen.findByRole('button', { name: /^Remove Credit Card/ });

    await user.click(remove);
    expect(
      screen.getByText('Your other accounts of First Bank stay connected.'),
    ).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(fakeApi.state.requests).toHaveLength(0);

    await user.click(remove);
    await user.click(screen.getByRole('button', { name: 'Remove' }));

    await waitFor(() =>
      expect(screen.queryByText('**** **** **** 2222')).not.toBeInTheDocument(),
    );
    expect(fakeApi.state.requests).toEqual([
      { method: 'DELETE', path: '/api/accounts/account-2', body: undefined },
    ]);
  });

  it('says that the bank is disconnected with its last account', async () => {
    fakeApi.state.accounts = [createAccount()];
    const { user } = renderApp('/balances');

    await user.click(await screen.findByRole('button', { name: /^Remove Checking/ }));

    expect(screen.getByText(/This is the last account of First Bank/)).toBeVisible();
  });

  it('saves the branch name of the selected account', async () => {
    const { user } = renderApp('/balances');

    await user.click(await screen.findByRole('button', { name: 'Edit Accounts' }));
    await user.selectOptions(screen.getByLabelText('Account'), 'account-2');
    await user.type(screen.getByLabelText('Branch Name'), 'Main Street');
    await user.click(screen.getByRole('button', { name: 'Save' }));

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(fakeApi.state.requests[0]).toEqual({
      method: 'PATCH',
      path: '/api/accounts/account-2',
      body: { branchName: 'Main Street' },
    });
  });

  it('shows the time of the last data when an update failed', async () => {
    fakeApi.state.connections = [createConnection({ hasLastUpdateFailed: true })];
    renderApp('/balances');

    expect(
      (
        await screen.findAllByText(/The last update of First Bank failed. Data is from/)
      )[0],
    ).toBeVisible();
  });

  it('tells the user what to do when the bank access is lost', async () => {
    fakeApi.state.connections = [createConnection({ status: 'ConnectAgainRequired' })];
    renderApp('/balances');

    expect(
      (await screen.findAllByText(/Remove its accounts and connect the bank again/))[0],
    ).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Reconnect' })).not.toBeInTheDocument();
  });
});

describe('Plaid Link', () => {
  it('connects a bank and names accounts that were already connected', async () => {
    const { user } = renderApp('/balances');

    await user.click(await screen.findByRole('button', { name: 'Add Accounts' }));
    await waitFor(() => expect(plaid.open).toHaveBeenCalled());
    expect(getPlaidOptions().token).toBe('link-new');

    act(() => getPlaidOptions().onSuccess('public-token', {} as never));

    expect(
      await screen.findByText(
        'Connected accounts: 1. Already connected before: Checking 1111.',
      ),
    ).toBeVisible();
    expect(fakeApi.state.requests[0].body).toEqual({ publicToken: 'public-token' });
  });

  it('changes nothing when the window is closed', async () => {
    const { user } = renderApp('/balances');
    const add = await screen.findByRole('button', { name: 'Add Accounts' });

    await user.click(add);
    await waitFor(() => expect(plaid.open).toHaveBeenCalled());
    act(() => getPlaidOptions().onExit?.(null, {} as never));

    await waitFor(() => expect(add).toBeEnabled());
    expect(fakeApi.state.requests).toHaveLength(0);
  });

  it('reconnects a bank and asks for new data', async () => {
    fakeApi.state.connections = [createConnection({ status: 'ReconnectRequired' })];
    const { user } = renderApp('/');

    await user.click(await screen.findByRole('button', { name: 'Reconnect' }));
    await waitFor(() => expect(plaid.open).toHaveBeenCalled());
    expect(getPlaidOptions().token).toBe('link-bank-1');

    act(() => getPlaidOptions().onSuccess('unused', {} as never));

    await waitFor(() =>
      expect(fakeApi.state.requests).toEqual([
        { method: 'POST', path: '/api/bank-connections/bank-1/sync', body: undefined },
      ]),
    );
  });
});

describe('Account Details', () => {
  it('shows the account and loads older transactions', async () => {
    const { user } = renderApp('/balances/account-1');

    expect(await screen.findByText('$1,250.50')).toBeVisible();
    expect(await screen.findByText('REF3')).toBeVisible();
    expect(screen.queryByText('REF4')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Load More' }));

    expect(await screen.findByText('REF8')).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Load More' })).not.toBeInTheDocument();
  });

  it('returns to Balances after the account is removed', async () => {
    const { user, router } = renderApp('/balances/account-1');

    await user.click(await screen.findByRole('button', { name: 'Remove' }));
    const dialog = await screen.findByRole('dialog', { name: 'Remove account?' });
    await user.click(within(dialog).getByRole('button', { name: 'Remove' }));

    await waitFor(() => expect(router.state.location.pathname).toBe('/balances'));
  });

  it('explains that an unknown account does not exist', async () => {
    renderApp('/balances/unknown');

    expect(
      await screen.findByText('This account does not exist or was removed.'),
    ).toBeVisible();
  });
});

describe('Transactions', () => {
  it('filters, loads older transactions and shows a dash without a merchant', async () => {
    const { user } = renderApp('/transactions');

    const firstRow = (await screen.findByText('Item 1')).closest('tr')!;
    expect(within(firstRow).getByText('-')).toBeVisible();
    expect(screen.queryByText('Item 8')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Load More' }));
    expect(await screen.findByText('Item 9')).toBeVisible();

    await user.click(screen.getByRole('button', { name: 'Revenue' }));
    expect(await screen.findByText('Salary 1')).toBeVisible();
    expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
  });
});
