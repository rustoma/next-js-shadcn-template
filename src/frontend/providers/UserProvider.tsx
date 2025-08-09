'use client';

import type { PropsWithChildren } from 'react';

import { useQueryClient } from '@tanstack/react-query';

import { UserContext } from '@/frontend/context/UserContext';
import { useGetSessionQuery } from '@/frontend/features/auth/api/queries/useGetSessionQuery';
import { ROUTES } from '@/frontend/routing/consts';
import { authClient } from '@/lib/auth/authClient';

export const UserProvider = ({ children }: PropsWithChildren) => {
  const queryClient = useQueryClient();
  const { data, isLoading } = useGetSessionQuery();

  const signOut = async () => {
    try {
      await authClient.signOut();
    } finally {
      globalThis.location.href = ROUTES.HOME();
    }
  };

  const value = {
    isLoading,
    session: data ?? null,
    refresh: async () => {
      await queryClient.invalidateQueries({ queryKey: ['auth', 'session'] });
    },
    signOut,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};
