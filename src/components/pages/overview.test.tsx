import { screen } from '@testing-library/react';
import { renderApp } from '@/test/renderApp';

describe('Overview', () => {
  it('shows the Goals widget with the current progress', async () => {
    renderApp('/');

    expect(await screen.findByRole('heading', { name: 'Goals' })).toBeVisible();
    expect(await screen.findByText('$400.00')).toBeVisible();
    expect(screen.getByText('$1,000.00')).toBeVisible();
  });

  it('shows the next two bills with their last charge and amount', async () => {
    renderApp('/');

    expect(await screen.findByText('Rent')).toBeVisible();
    expect(screen.getByText('Last Charge - 5 Dec, 2026')).toBeVisible();
    expect(screen.getByText('Netflix')).toBeVisible();
    expect(screen.getByText('Last Charge - 12 Dec, 2026')).toBeVisible();
    expect(screen.getByRole('link', { name: 'View all: Upcoming Bill' })).toHaveAttribute(
      'href',
      '/bills',
    );
  });
});
