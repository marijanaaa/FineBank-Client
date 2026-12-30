import { useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/api/apiRequest';
import { queryKeys } from '@/api/queryKeys';
import type { SearchResults } from '@/api/types';

export const minimumSearchLength = 2;

export const useSearch = (query: string) => {
  const term = query.trim();

  return useQuery({
    queryKey: queryKeys.search(term),
    queryFn: ({ signal }) =>
      apiRequest<SearchResults>(`/search?q=${encodeURIComponent(term)}`, { signal }),
    enabled: term.length >= minimumSearchLength,
  });
};
