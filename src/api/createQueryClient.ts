import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { ApiError, isUnauthorized } from './ApiError';
import { queryKeys } from './queryKeys';
import { clearLoginMarker } from '@/utils/loginMarker';

const maximumRetries = 2;

export const endSession = (queryClient: QueryClient) => {
  clearLoginMarker();
  queryClient.setQueryData(queryKeys.currentUser, null);
  queryClient.removeQueries({
    predicate: (query) => query.queryKey[0] !== queryKeys.currentUser[0],
  });
};

export const createQueryClient = () => {
  const handleError = (error: unknown) => {
    if (isUnauthorized(error)) {
      endSession(queryClient);
    }
  };

  const queryClient: QueryClient = new QueryClient({
    queryCache: new QueryCache({ onError: handleError }),
    mutationCache: new MutationCache({ onError: handleError }),
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        retry: (failureCount, error) => {
          const isClientError =
            error instanceof ApiError && error.status >= 400 && error.status < 500;
          return !isClientError && failureCount < maximumRetries;
        },
      },
    },
  });

  return queryClient;
};
