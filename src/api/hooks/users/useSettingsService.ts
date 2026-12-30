import { useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/api/apiRequest';
import { useAppMutation } from '@/api/hooks/useAppMutation';
import { queryKeys } from '@/api/queryKeys';
import type { User } from '@/api/types';

interface UpdateProfileRequest {
  fullName: string;
  username: string;
  phoneNumber: string | null;
}

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useAppMutation({
    mutationFn: (profile: UpdateProfileRequest) =>
      apiRequest<User>('/users/me', { method: 'PATCH', body: profile }),
    hasOwnErrorDisplay: true,
    successMessage: 'Your profile is saved.',
    onSuccess: (user) => queryClient.setQueryData(queryKeys.currentUser, user),
  });
};

export const useUpdateProfilePicture = () => {
  const queryClient = useQueryClient();

  return useAppMutation({
    mutationFn: (photo: File) => {
      const body = new FormData();
      body.append('photo', photo);
      return apiRequest<User>('/users/me/picture', { method: 'PUT', body });
    },
    successMessage: 'Your profile photo is saved.',
    onSuccess: (user) => queryClient.setQueryData(queryKeys.currentUser, user),
  });
};

export const useRemoveProfilePicture = () => {
  const queryClient = useQueryClient();

  return useAppMutation({
    mutationFn: () => apiRequest<User>('/users/me/picture', { method: 'DELETE' }),
    onSuccess: (user) => queryClient.setQueryData(queryKeys.currentUser, user),
  });
};

export const useChangePassword = () =>
  useAppMutation({
    mutationFn: (passwords: { oldPassword: string; newPassword: string }) =>
      apiRequest('/users/me/password', { method: 'POST', body: passwords }),
    hasOwnErrorDisplay: true,
    successMessage: 'Your password is updated.',
  });
