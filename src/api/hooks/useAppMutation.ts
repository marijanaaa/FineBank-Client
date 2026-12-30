import { useMutation, type UseMutationOptions } from '@tanstack/react-query';
import { useMessages } from '@/components/molecules/Messages/useMessages';

interface AppMutationOptions<TData, TVariables> extends UseMutationOptions<
  TData,
  Error,
  TVariables
> {
  successMessage?: string;
  hasOwnErrorDisplay?: boolean;
}

export const useAppMutation = <TData = void, TVariables = void>({
  successMessage,
  hasOwnErrorDisplay = false,
  onSuccess,
  onError,
  ...options
}: AppMutationOptions<TData, TVariables>) => {
  const { showMessage } = useMessages();

  return useMutation<TData, Error, TVariables>({
    ...options,
    onSuccess: (...parameters) => {
      if (successMessage) {
        showMessage(successMessage);
      }
      return onSuccess?.(...parameters);
    },
    onError: (...parameters) => {
      if (!hasOwnErrorDisplay) {
        showMessage(parameters[0].message, 'error');
      }
      return onError?.(...parameters);
    },
  });
};
