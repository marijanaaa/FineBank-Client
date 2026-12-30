import { screen } from '@testing-library/react';
import { renderApp } from '@/test/renderApp';

describe('Search', () => {
  it('shows no results message for an unmatched query', async () => {
    const { user } = renderApp('/');

    await user.type(await screen.findByRole('searchbox', { name: 'Search' }), 'zzzzz');

    expect(await screen.findByText('No results for "zzzzz".')).toBeVisible();
  });

  it('does not search below two characters', async () => {
    const { user } = renderApp('/');

    await user.type(await screen.findByRole('searchbox', { name: 'Search' }), 'z');

    expect(screen.queryByRole('listbox', { name: 'Search results' })).not.toBeInTheDocument();
  });

  it('finds a matching bill and navigates to Bills when selected', async () => {
    const { user } = renderApp('/');

    await user.type(await screen.findByRole('searchbox', { name: 'Search' }), 'netflix');
    const result = await screen.findByRole('button', { name: /Netflix/ });
    await user.click(result);

    expect(await screen.findByRole('heading', { name: 'Bills' })).toBeVisible();
    expect(screen.queryByRole('listbox', { name: 'Search results' })).not.toBeInTheDocument();
  });

  it('finds a matching account and navigates to its details when selected', async () => {
    const { user } = renderApp('/');

    await user.type(await screen.findByRole('searchbox', { name: 'Search' }), 'plaid checking');
    const result = (await screen.findAllByRole('button', { name: /Plaid Checking/ }))[0];
    await user.click(result);

    expect(await screen.findByRole('heading', { name: 'Account Details' })).toBeVisible();
  });
});
