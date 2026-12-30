import { expect, test, type Page } from '@playwright/test';

const password = 'a-long-test-password';

const signUpAndLogIn = async (page: Page) => {
  const email = `test-${crypto.randomUUID()}@example.com`;
  await page.goto('/');
  await expect(page).toHaveURL(/\/login$/);

  await page.getByRole('link', { name: 'Create an account' }).click();
  await page.getByLabel('Name').fill('Ana Test');
  await page.getByLabel('Email Address').fill(email);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page.getByRole('button', { name: 'Sign up' }).click();

  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByLabel('Email Address')).toHaveValue(email);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Hello Ana' })).toBeVisible();
};

const connectTestBank = (page: Page) =>
  page.evaluate(async () => {
    const response = await fetch('/api/dev/bank-connections', { method: 'POST' });
    return response.status;
  });

test('a new user sees accounts and transactions of a test bank', async ({ page }) => {
  await signUpAndLogIn(page);
  await expect(page.getByRole('button', { name: 'Connect a bank' })).toBeVisible();

  expect(await connectTestBank(page)).toBe(200);
  await page.reload();
  await expect(page.getByText('All Accounts')).toBeVisible();
  await expect(page.locator('main li').first()).toBeVisible({ timeout: 60_000 });

  await expect(page.locator('.recharts-bar-rectangle path').first()).toBeVisible();

  await page.getByRole('link', { name: 'Open Expenses: Food' }).click();
  await expect(page.getByRole('heading', { name: 'Expenses Comparison' })).toBeVisible();
  await expect(page.locator('.recharts-bar-rectangle path').first()).toBeVisible();
  await page.getByLabel('Comparison', { exact: true }).selectOption('Weekly');
  await expect(page.getByText('Last Week').first()).toBeAttached();
  await expect(page.getByRole('listitem', { name: 'Food' })).toBeVisible();

  await page.getByRole('link', { name: 'Transactions', exact: true }).click();
  await page.getByRole('button', { name: 'Load More' }).click();
  await expect(page.locator('tbody tr').nth(7)).toBeVisible();
  await page.getByRole('button', { name: 'Expenses' }).click();
  await expect(page.locator('tbody tr').first()).toBeVisible();

  await page.getByRole('link', { name: 'Balances', exact: true }).click();
  const cards = page.getByRole('main').getByRole('listitem');
  await expect(cards.first()).toBeVisible();
  const cardCount = await cards.count();

  await page
    .getByRole('link', { name: /^Details of/ })
    .first()
    .click();
  await page.getByRole('button', { name: 'Edit Details' }).click();
  await page.getByLabel('Branch Name').fill('Main Street');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(
    page.getByRole('definition').filter({ hasText: 'Main Street' }),
  ).toBeVisible();

  await page.getByRole('button', { name: 'Remove' }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByRole('button', { name: 'Remove' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Remove' }).click();
  await expect(page).toHaveURL(/\/balances$/);
  await expect(cards).toHaveCount(cardCount - 1);

  await page.getByRole('button', { name: 'Logout' }).click();
  await expect(page).toHaveURL(/\/login$/);
  await page.goBack();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  await expect(page.getByText('Account Number')).toHaveCount(0);
});

test('the Plaid Link window opens and closes without changes', async ({ page }) => {
  await signUpAndLogIn(page);
  await page.getByRole('button', { name: 'Connect a bank' }).click();

  const plaid = page.frameLocator('iframe[id^="plaid-link-iframe"]').first();
  await expect(plaid.getByRole('button').first()).toBeVisible({ timeout: 30_000 });
  await expect(page.getByText('No bank is connected yet.')).toBeAttached();
});
