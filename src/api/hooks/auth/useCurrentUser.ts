import { useQuery } from '@tanstack/react-query';
import { isUnauthorized } from '@/api/ApiError';
import { apiRequest } from '@/api/apiRequest';
import { queryKeys } from '@/api/queryKeys';
import type { User } from '@/api/types';
import { clearLoginMarker, hasLoginMarker } from '@/utils/loginMarker';

export const useCurrentUser = () =>
  useQuery({
    queryKey: queryKeys.currentUser,
    queryFn: async ({ signal }): Promise<User | null> => {
      if (!hasLoginMarker()) {
        return null;
      }
      try {
        return await apiRequest<User>('/users/me', { signal });
      } catch (error) {
        if (isUnauthorized(error)) {
          clearLoginMarker();
          return null;
        }
        throw error;
      }
    },
  });
