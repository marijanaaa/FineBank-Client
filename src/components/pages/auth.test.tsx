import { act, screen, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { fakeApi } from '@/test/fakeApi';
import { renderApp } from '@/test/renderApp';
import { server } from '@/test/server';
import { hasLoginMarker } from '@/utils/loginMarker';

const password = 'a-long-password';

describe('login', () => {
  beforeEach(() => {
    fakeApi.state.isLoggedIn = false;
  });

  it('sends a visitor from a protected page to Login', async () => {
    const { router } = renderApp('/balances');

    expect(await screen.findByRole('button', { name: 'Login' })).toBeVisible();
    expect(router.state.location.pathname).toBe('/login');
  });

  it('opens Overview after a login with only the keyboard', async () => {
    const { user } = renderApp('/login');

    await user.click(await screen.findByLabelText('Email Address'));
    await user.keyboard(`ana@example.com{Tab}{Tab}${password}{Enter}`);

    expect(await screen.findByRole('heading', { name: 'Hello Ana' })).toBeVisible();
    expect(fakeApi.state.requests[0].body).toEqual({
      email: 'ana@example.com',
      password,
      keepSignedIn: false,
    });
  });

  it('shows one general message when the login is rejected', async () => {
    server.use(
      http.post('*/api/auth/login', () =>
        HttpResponse.json(
          { detail: 'Email or password is not correct.' },
          { status: 401 },
        ),
      ),
    );
    const { user } = renderApp('/login');

    await user.type(await screen.findByLabelText('Email Address'), 'ana@example.com');
    await user.type(screen.getByLabelText('Password'), password);
    await user.click(screen.getByRole('button', { name: 'Login' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Email or password is not correct.',
    );
    expect(screen.getByLabelText('Password')).toHaveValue(password);
  });

  it('shows and hides the password', async () => {
    const { user } = renderApp('/login');
    const input = await screen.findByLabelText('Password');

    await user.click(screen.getByRole('button', { name: 'Show password' }));
    expect(input).toHaveAttribute('type', 'text');

    await user.click(screen.getByRole('button', { name: 'Hide password' }));
    expect(input).toHaveAttribute('type', 'password');
  });
});

describe('signup', () => {
  beforeEach(() => {
    fakeApi.state.isLoggedIn = false;
  });

  it('shows a message next to every invalid field and sends nothing', async () => {
    const { user } = renderApp('/signup');

    await user.type(await screen.findByLabelText('Email Address'), 'ana');
    await user.type(screen.getByLabelText('Password'), 'short');
    await user.click(screen.getByRole('button', { name: 'Sign up' }));

    expect(await screen.findByText('Name is required.')).toBeVisible();
    expect(screen.getByText('Email address is not valid.')).toBeVisible();
    expect(
      screen.getByText('Password must be at least 12 characters long.'),
    ).toBeVisible();
    expect(fakeApi.state.requests).toHaveLength(0);
  });

  it('shows messages from the API next to their fields', async () => {
    server.use(
      http.post('*/api/auth/register', () =>
        HttpResponse.json({ errors: { Email: ['Use another email.'] } }, { status: 400 }),
      ),
    );
    const { user } = renderApp('/signup');

    await user.type(await screen.findByLabelText('Name'), 'Ana Test');
    await user.type(screen.getByLabelText('Email Address'), 'ana@example.com');
    await user.type(screen.getByLabelText('Password'), password);
    await user.click(screen.getByRole('button', { name: 'Sign up' }));

    expect(await screen.findByText('Use another email.')).toBeVisible();
    expect(screen.getByLabelText('Email Address')).toBeInvalid();
  });

  it('opens Login with the email filled in after signup', async () => {
    const { user, router } = renderApp('/signup');

    await user.type(await screen.findByLabelText('Name'), 'Ana Test');
    await user.type(screen.getByLabelText('Email Address'), 'ana@example.com');
    await user.type(screen.getByLabelText('Password'), password);
    await user.click(screen.getByRole('button', { name: 'Sign up' }));

    await waitFor(() => expect(router.state.location.pathname).toBe('/login'));
    expect(await screen.findByLabelText('Email Address')).toHaveValue('ana@example.com');
  });
});

describe('password reset', () => {
  beforeEach(() => {
    fakeApi.state.isLoggedIn = false;
  });

  afterEach(() => window.history.replaceState(null, '', '/'));

  it('confirms that the email is sent', async () => {
    const { user } = renderApp('/forgot-password');

    await user.type(await screen.findByLabelText('Email Address'), 'ana@example.com');
    await user.click(screen.getByRole('button', { name: 'Password Reset' }));

    expect(await screen.findByRole('heading', { name: 'Email sent' })).toBeVisible();
  });

  it('takes the token from the link and removes it from the address', async () => {
    window.history.replaceState(
      null,
      '',
      '/reset-password#email=ana%2Btest%40example.com&token=a%2Bb%3D',
    );
    const { user } = renderApp('/reset-password');

    await user.type(screen.getByLabelText('New Password'), password);
    await user.type(screen.getByLabelText('Repeat Password'), password);
    expect(window.location.hash).toBe('');
    await user.click(screen.getByRole('button', { name: 'Save password' }));

    await waitFor(() =>
      expect(fakeApi.state.requests[0]?.body).toEqual({
        email: 'ana+test@example.com',
        token: 'a+b=',
        newPassword: password,
      }),
    );
  });

  it('offers a new link when the link is not complete', () => {
    renderApp('/reset-password');

    expect(screen.getByRole('link', { name: 'Request a new link' })).toBeVisible();
  });
});

describe('session', () => {
  it('opens Login after logout', async () => {
    const { user, router } = renderApp('/balances');

    await user.click(await screen.findByRole('button', { name: 'Logout' }));

    expect(await screen.findByRole('button', { name: 'Login' })).toBeVisible();
    await act(() => router.navigate('/balances'));
    await waitFor(() => expect(router.state.location.pathname).toBe('/login'));
    expect(screen.queryByText('First Bank')).not.toBeInTheDocument();
  });

  it('opens Login when the API says that the session has ended', async () => {
    server.use(
      http.get('*/api/transactions', () => new HttpResponse(null, { status: 401 })),
    );
    renderApp('/transactions');

    expect(await screen.findByRole('button', { name: 'Login' })).toBeVisible();
  });
});

describe('stopped API', () => {
  it('says that FineBank cannot be reached', async () => {
    server.use(http.get('*/api/users/me', () => new HttpResponse(null, { status: 502 })));
    renderApp('/');

    expect(await screen.findByText(/FineBank cannot be reached/)).toBeVisible();
  });
});

describe('login check', () => {
  it.each(['/login', '/'])('does not ask the API for a visitor on %s', async (path) => {
    fakeApi.state.isLoggedIn = false;
    renderApp(path);

    expect(await screen.findByRole('button', { name: 'Login' })).toBeVisible();
    expect(fakeApi.state.userChecks).toHaveLength(0);
  });

  it('opens Overview when a logged-in user opens Login', async () => {
    renderApp('/login');

    expect(await screen.findByRole('heading', { name: 'Hello Ana' })).toBeVisible();
  });

  it('asks only once when the session has ended', async () => {
    const { unmount } = renderApp('/');
    await screen.findByRole('heading', { name: 'Hello Ana' });
    unmount();
    server.use(http.get('*/api/users/me', () => new HttpResponse(null, { status: 401 })));

    renderApp('/');

    expect(await screen.findByRole('button', { name: 'Login' })).toBeVisible();
    expect(hasLoginMarker()).toBe(false);
  });
});
