import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { fakeApi } from '@/test/fakeApi';
import { renderApp } from '@/test/renderApp';
import { server } from '@/test/server';

describe('Bills', () => {
  it('shows the upcoming bills ordered by due date', async () => {
    renderApp('/bills');

    const rent = await screen.findByRole('row', { name: 'Rent' });
    expect(rent).toBeVisible();
    const netflix = screen.getByRole('row', { name: 'Netflix' });

    const rows = screen.getAllByRole('row').slice(1);
    expect(rows).toEqual([rent, netflix]);
    expect(rent).toHaveTextContent('$1,200.00');
    expect(rent).toHaveTextContent('First Bank');
    expect(rent).toHaveTextContent('Monthly');
    expect(rent).toHaveTextContent('5 Dec, 2026');
    expect(rent).toHaveTextContent('R');
    expect(netflix).toHaveTextContent('$15.99');
    expect(screen.getByAltText('')).toHaveAttribute('src', 'https://logo.example/netflix.png');
  });

  it('shows an empty state when there are no bills', async () => {
    fakeApi.state.bills = [];
    renderApp('/bills');

    expect(await screen.findByText('No upcoming bills yet.')).toBeVisible();
  });

  it('shows an error state when bills cannot be loaded', async () => {
    server.use(http.get('*/api/bills', () => new HttpResponse(null, { status: 500 })));
    renderApp('/bills');

    expect(await screen.findByRole('button', { name: 'Try again' })).toBeVisible();
  });
});
