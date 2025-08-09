import { useQuery } from '@tanstack/react-query';

import { QUERY_KEYS } from '@/frontend/api/consts';
import { authClient } from '@/lib/auth/authClient';

import type { Session } from '@/lib/auth/authTypes';

export const useGetSessionQuery = () =>
  useQuery<Session | null>({
    queryKey: QUERY_KEYS.SESSION,
    queryFn: async () => {
      const session = await authClient.getSession();
      if (!session.data) return null;
      return session.data satisfies Session;
    },
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
