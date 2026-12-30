import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter } from 'react-router-dom';
import { createQueryClient } from '@/api/createQueryClient';
import { App } from '@/App';
import { routeObjects } from '@/router';
import { clearLoginMarker, setLoginMarker } from '@/utils/loginMarker';
import { fakeApi } from './fakeApi';

export const renderApp = (path: string) => {
  if (fakeApi.state.isLoggedIn) {
    setLoginMarker(false);
  } else {
    clearLoginMarker();
  }
  const queryClient = createQueryClient();
  queryClient.setDefaultOptions({ queries: { staleTime: 30_000, retry: false } });
  const router = createMemoryRouter(routeObjects, { initialEntries: [path] });

  return {
    user: userEvent.setup(),
    router,
    ...render(<App queryClient={queryClient} router={router} />),
  };
};
