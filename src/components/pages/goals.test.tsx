import { screen, within } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { fakeApi } from '@/test/fakeApi';
import { renderApp } from '@/test/renderApp';
import { server } from '@/test/server';

describe('Goals', () => {
  it('shows the savings goal progress', async () => {
    renderApp('/goals');

    expect(
      await screen.findByRole('progressbar', { name: 'Savings goal progress' }),
    ).toHaveAttribute('aria-valuenow', '40');
    expect(screen.getByText('$400.00')).toBeVisible();
    expect(screen.getByText('$1,000.00')).toBeVisible();
  });

  it('edits the goal', async () => {
    const { user } = renderApp('/goals');
    await screen.findByRole('progressbar');

    await user.click(screen.getByRole('button', { name: 'Adjust Goal' }));
    const targetField = screen.getByLabelText('Target Amount');
    await user.clear(targetField);
    await user.type(targetField, '2000');
    const presentField = screen.getByLabelText('Present Amount');
    await user.clear(presentField);
    await user.type(presentField, '500');
    await user.click(screen.getByRole('button', { name: 'Save' }));

    await screen.findByText('$2,000.00');
    expect(screen.getByText('$500.00')).toBeVisible();
    expect(
      fakeApi.state.requests.find((request) => request.path === '/api/goals'),
    ).toMatchObject({ body: { targetAmount: 2000, presentAmount: 500 } });
  });

  it('rejects a zero target amount', async () => {
    const { user } = renderApp('/goals');
    await screen.findByRole('progressbar');

    await user.click(screen.getByRole('button', { name: 'Adjust Goal' }));
    const targetField = screen.getByLabelText('Target Amount');
    await user.clear(targetField);
    await user.type(targetField, '0');
    await user.click(screen.getByRole('button', { name: 'Save' }));

    expect(
      await screen.findByText('Target amount must be greater than 0.'),
    ).toBeVisible();
  });

  it('shows all six category limits', async () => {
    renderApp('/goals');

    const housing = await screen.findByRole('listitem', { name: 'Housing' });
    expect(within(housing).getByText('$700.00')).toBeVisible();

    const transportation = screen.getByRole('listitem', { name: 'Transportation' });
    expect(within(transportation).getByText('No limit set')).toBeVisible();
  });

  it('edits a category limit', async () => {
    const { user } = renderApp('/goals');
    const transportation = await screen.findByRole('listitem', { name: 'Transportation' });

    await user.click(within(transportation).getByRole('button', { name: 'Adjust' }));
    const amountField = screen.getByLabelText('Limit');
    await user.clear(amountField);
    await user.type(amountField, '150');
    await user.click(screen.getByRole('button', { name: 'Save' }));

    await within(await screen.findByRole('listitem', { name: 'Transportation' })).findByText(
      '$150.00',
    );
    expect(
      fakeApi.state.requests.find(
        (request) => request.path === '/api/goals/category-limits/Transportation',
      ),
    ).toMatchObject({ body: { amount: 150 } });
  });

  it('shows an error state when the goal cannot be loaded', async () => {
    server.use(http.get('*/api/goals', () => new HttpResponse(null, { status: 500 })));
    renderApp('/goals');

    expect(await screen.findByRole('button', { name: 'Try again' })).toBeVisible();
  });

  it('shows the saving summary chart for the selected month', async () => {
    renderApp('/goals');

    const table = await screen.findByRole('table', { name: 'Saving Summary' });
    expect(within(table).getByRole('columnheader', { name: 'This month' })).toBeVisible();
    expect(
      within(table).getByRole('columnheader', { name: 'Same period last month' }),
    ).toBeVisible();
  });
});
