import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';
import { queryKeys } from '@/api/queryKeys';
import { useBankConnections } from './useBankConnectionsService';

export const useBankUpdates = () => {
  const queryClient = useQueryClient();
  const { data: connections } = useBankConnections();
  const previousVersion = useRef<string | undefined>(undefined);
  const version = connections
    ?.map(({ id, status, lastUpdatedAt }) => `${id} ${status} ${lastUpdatedAt}`)
    .join();

  useEffect(() => {
    if (version === undefined) {
      return;
    }
    if (previousVersion.current !== undefined && previousVersion.current !== version) {
      void queryClient.invalidateQueries({ queryKey: queryKeys.accounts });
      void queryClient.invalidateQueries({ queryKey: queryKeys.transactions });
    }
    previousVersion.current = version;
  }, [queryClient, version]);
};
