import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { getLastResponseTime } from '@/api/apiRequest';
import { queryKeys } from '@/api/queryKeys';

const inactivityLimit = 15 * 60_000;
const extensionInterval = 5 * 60_000;
const checkInterval = 10_000;
const activityEvents = ['pointerdown', 'keydown', 'wheel'] as const;

export const useSessionCheck = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const checkSession = () =>
      queryClient.refetchQueries(
        { queryKey: queryKeys.currentUser },
        { cancelRefetch: false },
      );
    const getQuietTime = () => Date.now() - getLastResponseTime();

    const handleActivity = () => {
      if (getQuietTime() > extensionInterval) {
        void checkSession();
      }
    };
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        window.location.reload();
      }
    };
    const timer = window.setInterval(() => {
      if (getQuietTime() > inactivityLimit + checkInterval) {
        void checkSession();
      }
    }, checkInterval);

    activityEvents.forEach((name) =>
      window.addEventListener(name, handleActivity, { passive: true }),
    );
    window.addEventListener('pageshow', handlePageShow);

    return () => {
      window.clearInterval(timer);
      activityEvents.forEach((name) => window.removeEventListener(name, handleActivity));
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, [queryClient]);
};
