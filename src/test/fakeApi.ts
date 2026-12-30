import { http, HttpResponse } from 'msw';
import type {
  Account,
  BankConnection,
  Bill,
  CategoryExpenses,
  CategoryLimit,
  ExpenseComparison,
  Goal,
  Transaction,
  User,
} from '@/api/types';

export const createUser = (): User => ({
  id: 'user-1',
  fullName: 'Ana Test',
  email: 'ana@example.com',
  username: 'ana.test',
  phoneNumber: null,
  profilePictureUrl: null,
});

export const createAccount = (values: Partial<Account> = {}): Account => ({
  id: 'account-1',
  bankConnectionId: 'bank-1',
  type: 'Checking',
  name: 'Plaid Checking',
  bankName: 'First Bank',
  lastDigits: '1111',
  balance: 1250.5,
  currency: 'USD',
  branchName: null,
  connectionStatus: 'Ready',
  lastUpdatedAt: '2026-12-01T10:00:00Z',
  ...values,
});

export const createConnection = (
  values: Partial<BankConnection> = {},
): BankConnection => ({
  id: 'bank-1',
  bankName: 'First Bank',
  bankLogo: null,
  status: 'Ready',
  lastUpdatedAt: '2026-12-01T10:00:00Z',
  hasLastUpdateFailed: false,
  ...values,
});

export const createTransactions = (count: number, name = 'Item'): Transaction[] =>
  Array.from({ length: count }, (_, index) => ({
    id: `${name}-${index}`,
    accountId: 'account-1',
    date: '2023-05-17',
    description: `${name} ${index + 1}`,
    merchantName: index === 0 ? null : 'Shop',
    logoUrl: null,
    category: 'Shopping',
    paymentMethod: 'CreditCard',
    type: 'Debit',
    status: 'Complete',
    receipt: `REF${index}`,
    amount: 10 + index,
    currency: 'USD',
  }));

const createCategoryExpenses = (
  category: CategoryExpenses['category'],
  amount = 0,
  changePercentage: number | null = null,
): CategoryExpenses => ({
  category,
  amount,
  changePercentage,
  latestTransactions:
    amount === 0
      ? []
      : [
          {
            id: `${category}-1`,
            date: '2023-05-17',
            description: `${category} payment`,
            amount,
          },
        ],
});

const createComparisons = (): Record<string, ExpenseComparison> => ({
  Weekly: {
    period: 'Weekly',
    points: [
      { startDate: '2023-05-21', currentAmount: 120, previousAmount: 80.5 },
      { startDate: '2023-05-22', currentAmount: null, previousAmount: 0 },
    ],
  },
  Monthly: {
    period: 'Monthly',
    points: [
      { startDate: '2023-01-01', currentAmount: 900, previousAmount: null },
      { startDate: '2023-02-01', currentAmount: 400, previousAmount: 700 },
    ],
  },
});

const createGoal = (): Goal => ({
  targetAmount: 1000,
  presentAmount: 400,
  isEditable: true,
  previousMonth: { targetAmount: 1000, presentAmount: 600 },
});

const createBills = (): Bill[] => [
  {
    id: 'bill-1',
    name: 'Rent',
    frequency: 'Monthly',
    amount: 1200,
    nextDueDate: '2027-01-05',
    lastChargeDate: '2026-12-05',
    logoUrl: null,
    bankName: 'First Bank',
    accountName: 'Plaid Checking',
    accountLastDigits: '1111',
  },
  {
    id: 'bill-2',
    name: 'Netflix',
    frequency: 'Monthly',
    amount: 15.99,
    nextDueDate: '2027-01-12',
    lastChargeDate: '2026-12-12',
    logoUrl: 'https://logo.example/netflix.png',
    bankName: 'First Bank',
    accountName: 'Plaid Checking',
    accountLastDigits: '1111',
  },
];

const createCategoryLimits = (): CategoryLimit[] => [
  { category: 'Housing', amount: 700 },
  { category: 'Food', amount: 300 },
  { category: 'Transportation', amount: null },
  { category: 'Entertainment', amount: null },
  { category: 'Shopping', amount: null },
  { category: 'Others', amount: null },
];

const createState = () => ({
  comparisons: createComparisons(),
  categoryExpenses: [
    createCategoryExpenses('Housing', 250, 15),
    createCategoryExpenses('Food', 350, -8),
    createCategoryExpenses('Transportation', 50),
    createCategoryExpenses('Entertainment'),
    createCategoryExpenses('Shopping', 420, 0),
    createCategoryExpenses('Others'),
  ],
  goal: createGoal(),
  categoryLimits: createCategoryLimits(),
  bills: createBills(),
  user: createUser(),
  isLoggedIn: true,
  accounts: [
    createAccount(),
    createAccount({
      id: 'account-2',
      type: 'CreditCard',
      lastDigits: '2222',
      balance: 300,
    }),
  ],
  connections: [createConnection()],
  transactions: createTransactions(9),
  requests: [] as { method: string; path: string; body?: unknown }[],
  userChecks: [] as string[],
});

export const fakeApi = { state: createState() };

export const resetFakeApi = () => {
  fakeApi.state = createState();
};

const noContent = () => new HttpResponse(null, { status: 204 });

const getPage = (request: Request) => {
  const search = new URL(request.url).searchParams;
  const start = Number(search.get('cursor') ?? 0);
  const end = start + Number(search.get('limit'));
  const isRevenue = search.get('type') === 'Revenue';
  const transactions = isRevenue
    ? createTransactions(1, 'Salary')
    : fakeApi.state.transactions;

  return HttpResponse.json({
    transactions: transactions.slice(start, end),
    nextCursor: end < transactions.length ? String(end) : null,
  });
};

const record = async (request: Request) => {
  const text = await request.text();
  fakeApi.state.requests.push({
    method: request.method,
    path: new URL(request.url).pathname,
    body: text ? JSON.parse(text) : undefined,
  });
};

export const handlers = [
  http.get('*/api/users/me', ({ request }) => {
    fakeApi.state.userChecks.push(request.url);
    return fakeApi.state.isLoggedIn
      ? HttpResponse.json(fakeApi.state.user)
      : new HttpResponse(null, { status: 401 });
  }),
  http.patch('*/api/users/me', async ({ request }) => {
    const body = (await request.clone().json()) as {
      fullName: string;
      username: string;
      phoneNumber: string | null;
    };
    await record(request);
    if (body.username === 'taken') {
      return HttpResponse.json({ detail: 'This username is already taken.' }, { status: 409 });
    }
    fakeApi.state.user = { ...fakeApi.state.user, ...body };
    return HttpResponse.json(fakeApi.state.user);
  }),
  http.put('*/api/users/me/picture', () => {
    fakeApi.state.user = {
      ...fakeApi.state.user,
      profilePictureUrl: 'data:image/png;base64,ZmFrZQ==',
    };
    return HttpResponse.json(fakeApi.state.user);
  }),
  http.delete('*/api/users/me/picture', () => {
    fakeApi.state.user = { ...fakeApi.state.user, profilePictureUrl: null };
    return HttpResponse.json(fakeApi.state.user);
  }),
  http.post('*/api/users/me/password', async ({ request }) => {
    const body = (await request.clone().json()) as { oldPassword: string; newPassword: string };
    await record(request);
    if (body.oldPassword === 'wrong-password') {
      return HttpResponse.json({ detail: 'The current password is incorrect.' }, { status: 400 });
    }
    return noContent();
  }),
  http.post('*/api/auth/login', async ({ request }) => {
    await record(request);
    fakeApi.state.isLoggedIn = true;
    return HttpResponse.json(fakeApi.state.user);
  }),
  http.post('*/api/auth/logout', () => {
    fakeApi.state.isLoggedIn = false;
    return noContent();
  }),
  http.post('*/api/auth/register', async ({ request }) => {
    await record(request);
    return HttpResponse.json(fakeApi.state.user, { status: 201 });
  }),
  http.post('*/api/auth/forgot-password', async ({ request }) => {
    await record(request);
    return new HttpResponse(null, { status: 202 });
  }),
  http.post('*/api/auth/reset-password', async ({ request }) => {
    await record(request);
    return noContent();
  }),
  http.get('*/api/accounts', () =>
    HttpResponse.json({ totalBalance: 950.5, accounts: fakeApi.state.accounts }),
  ),
  http.get('*/api/accounts/:id', ({ params }) => {
    const account = fakeApi.state.accounts.find(({ id }) => id === params.id);
    return account
      ? HttpResponse.json(account)
      : HttpResponse.json({ detail: 'Account was not found.' }, { status: 404 });
  }),
  http.patch('*/api/accounts/:id', async ({ request }) => {
    await record(request);
    return noContent();
  }),
  http.delete('*/api/accounts/:id', async ({ request, params }) => {
    await record(request);
    fakeApi.state.accounts = fakeApi.state.accounts.filter(({ id }) => id !== params.id);
    return noContent();
  }),
  http.get('*/api/accounts/:id/transactions', ({ request }) => getPage(request)),
  http.get('*/api/transactions', ({ request }) => getPage(request)),
  http.get('*/api/expenses/comparison', ({ request }) => {
    const period = new URL(request.url).searchParams.get('period') ?? 'Monthly';
    return HttpResponse.json(fakeApi.state.comparisons[period]);
  }),
  http.get('*/api/expenses/categories', () =>
    HttpResponse.json(fakeApi.state.categoryExpenses),
  ),
  http.get('*/api/bills', () => HttpResponse.json(fakeApi.state.bills)),
  http.get('*/api/search', ({ request }) => {
    const term = (new URL(request.url).searchParams.get('q') ?? '').trim().toLowerCase();
    const includes = (value: string | null | undefined) => !!value?.toLowerCase().includes(term);
    if (term.length < 2) {
      return HttpResponse.json({ transactions: [], accounts: [], bills: [] });
    }
    return HttpResponse.json({
      transactions: fakeApi.state.transactions.filter(
        (x) => includes(x.description) || includes(x.merchantName),
      ),
      accounts: fakeApi.state.accounts.filter((x) => includes(x.name) || includes(x.bankName)),
      bills: fakeApi.state.bills.filter((x) => includes(x.name)),
    });
  }),
  http.get('*/api/goals', () => HttpResponse.json(fakeApi.state.goal)),
  http.patch('*/api/goals', async ({ request }) => {
    const body = (await request.clone().json()) as {
      targetAmount: number;
      presentAmount: number;
    };
    await record(request);
    fakeApi.state.goal = { ...fakeApi.state.goal, ...body };
    return noContent();
  }),
  http.get('*/api/goals/savings-chart', ({ request }) => {
    const url = new URL(request.url);
    const month = url.searchParams.get('month') ?? '2026-01-01';
    const [year, monthNumber] = month.split('-').map(Number);
    const daysInMonth = new Date(year, monthNumber, 0).getDate();
    // Odd, non-round amounts so they never collide with another fixture's round dollar figures.
    const points = Array.from({ length: daysInMonth }, (_, index) => ({
      date: `${month.slice(0, 8)}${String(index + 1).padStart(2, '0')}`,
      currentAmount: index < daysInMonth - 5 ? index * 10 + 0.01 : null,
      previousAmount: index < daysInMonth - 2 ? index * 10 + 0.02 : null,
    }));
    return HttpResponse.json({ month, points });
  }),
  http.get('*/api/goals/category-limits', () =>
    HttpResponse.json({ limits: fakeApi.state.categoryLimits }),
  ),
  http.patch('*/api/goals/category-limits/:category', async ({ request, params }) => {
    const { amount } = (await request.clone().json()) as { amount: number };
    await record(request);
    fakeApi.state.categoryLimits = fakeApi.state.categoryLimits.map((limit) =>
      limit.category === params.category ? { ...limit, amount } : limit,
    );
    return noContent();
  }),
  http.get('*/api/bank-connections', () => HttpResponse.json(fakeApi.state.connections)),
  http.post('*/api/bank-connections/link-token', () =>
    HttpResponse.json({ linkToken: 'link-new', expiresAt: '2030-01-01T00:00:00Z' }),
  ),
  http.post('*/api/bank-connections/:id/link-token', ({ params }) =>
    HttpResponse.json({
      linkToken: `link-${String(params.id)}`,
      expiresAt: '2030-01-01T00:00:00Z',
    }),
  ),
  http.post('*/api/bank-connections/:id/sync', async ({ request }) => {
    await record(request);
    return new HttpResponse(null, { status: 202 });
  }),
  http.post('*/api/bank-connections', async ({ request }) => {
    await record(request);
    return HttpResponse.json({
      addedAccounts: [createAccount({ id: 'account-3' })],
      alreadyConnectedAccounts: [createAccount()],
    });
  }),
];
