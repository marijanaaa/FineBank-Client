import { screen, within } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { fakeApi } from '@/test/fakeApi';
import { renderApp } from '@/test/renderApp';
import { server } from '@/test/server';

describe('Expenses', () => {
  it('compares the months of this year with last year', async () => {
    renderApp('/expenses');

    const table = await screen.findByRole('table', {
      name: 'Monthly Comparison of expenses',
    });
    expect(within(table).getByRole('columnheader', { name: 'This Year' })).toBeVisible();
    expect(within(table).getByRole('columnheader', { name: 'Last Year' })).toBeVisible();
    expect(
      within(table).getByRole('row', { name: 'Jan $900.00 No data' }),
    ).toBeInTheDocument();
  });

  it('switches to the weekly comparison', async () => {
    const { user } = renderApp('/expenses');
    await screen.findByRole('table');

    await user.selectOptions(screen.getByLabelText('Comparison'), 'Weekly Comparison');

    const table = await screen.findByRole('table', {
      name: 'Weekly Comparison of expenses',
    });
    expect(within(table).getByRole('columnheader', { name: 'This Week' })).toBeVisible();
    expect(
      within(table).getByRole('row', { name: '21 Sun $120.00 $80.50' }),
    ).toBeInTheDocument();
  });

  it('explains an empty chart', async () => {
    fakeApi.state.comparisons.Monthly.points = [
      { startDate: '2023-01-01', currentAmount: 0, previousAmount: null },
    ];
    renderApp('/expenses');

    expect(await screen.findByText('No expenses in this period.')).toBeVisible();
    expect(screen.getByLabelText('Comparison')).toBeVisible();
  });

  it('shows the total, change and latest transactions of every category', async () => {
    renderApp('/expenses');

    const housing = await screen.findByRole('listitem', { name: 'Housing' });
    expect(within(housing).getByText('Housing payment')).toBeVisible();
    expect(
      within(housing).getByRole('img', { name: '15% more than last month' }),
    ).toBeVisible();

    const food = screen.getByRole('listitem', { name: 'Food' });
    expect(
      within(food).getByRole('img', { name: '8% less than last month' }),
    ).toBeVisible();

    const transportation = screen.getByRole('listitem', { name: 'Transportation' });
    expect(within(transportation).queryByRole('img')).not.toBeInTheDocument();

    const others = screen.getByRole('listitem', { name: 'Others' });
    expect(within(others).getByText('$0.00')).toBeVisible();
    expect(within(others).getByText('No spending this month.')).toBeVisible();
  });

  it('keeps the categories when the chart fails', async () => {
    server.use(
      http.get(
        '*/api/expenses/comparison',
        () => new HttpResponse(null, { status: 500 }),
      ),
    );
    renderApp('/expenses');

    expect(await screen.findByRole('button', { name: 'Try again' })).toBeVisible();
    expect(await screen.findByText('Housing payment')).toBeVisible();
  });

  it('offers to connect a bank when no bank is connected', async () => {
    fakeApi.state.accounts = [];
    fakeApi.state.connections = [];
    renderApp('/expenses');

    expect(await screen.findByRole('button', { name: 'Connect a bank' })).toBeVisible();
  });
});

describe('Expenses on Overview', () => {
  it('starts with the weekly comparison', async () => {
    renderApp('/');

    expect(
      await screen.findByRole('table', { name: 'Weekly Comparison of expenses' }),
    ).toBeInTheDocument();
  });

  it('opens Expenses from a category', async () => {
    const { user, router } = renderApp('/');

    await user.click(await screen.findByRole('link', { name: 'Open Expenses: Food' }));

    expect(router.state.location.pathname).toBe('/expenses');
    expect(
      await screen.findByRole('heading', { name: 'Expenses Comparison' }),
    ).toBeVisible();
  });
});
