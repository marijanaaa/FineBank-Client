import { useQueryClient } from '@tanstack/react-query';
import { isUnauthorized } from '@/api/ApiError';
import { apiRequest } from '@/api/apiRequest';
import { endSession } from '@/api/createQueryClient';
import { useAppMutation } from '@/api/hooks/useAppMutation';
import { queryKeys } from '@/api/queryKeys';
import type {
  LogInRequest,
  RegisterRequest,
  ResetPasswordRequest,
  User,
} from '@/api/types';
import { setLoginMarker } from '@/utils/loginMarker';

export const useLogIn = () => {
  const queryClient = useQueryClient();

  return useAppMutation({
    mutationFn: (request: LogInRequest) =>
      apiRequest<User>('/auth/login', { method: 'POST', body: request }),
    hasOwnErrorDisplay: true,
    onSuccess: (user, { keepSignedIn = false }) => {
      endSession(queryClient);
      setLoginMarker(keepSignedIn);
      queryClient.setQueryData(queryKeys.currentUser, user);
    },
  });
};

export const useLogOut = () => {
  const queryClient = useQueryClient();

  return useAppMutation({
    mutationFn: async () => {
      try {
        await apiRequest('/auth/logout', { method: 'POST' });
      } catch (error) {
        if (!isUnauthorized(error)) {
          throw error;
        }
      }
    },
    onSuccess: () => endSession(queryClient),
  });
};

export const useRegister = () =>
  useAppMutation({
    mutationFn: (request: RegisterRequest) =>
      apiRequest<User>('/auth/register', { method: 'POST', body: request }),
    hasOwnErrorDisplay: true,
  });

export const useForgotPassword = () =>
  useAppMutation({
    mutationFn: (email: string) =>
      apiRequest('/auth/forgot-password', { method: 'POST', body: { email } }),
    hasOwnErrorDisplay: true,
  });

export const useResetPassword = () => {
  const queryClient = useQueryClient();

  return useAppMutation({
    mutationFn: (request: ResetPasswordRequest) =>
      apiRequest('/auth/reset-password', { method: 'POST', body: request }),
    hasOwnErrorDisplay: true,
    onSuccess: () => endSession(queryClient),
  });
};
