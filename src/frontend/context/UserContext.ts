'use client';

import { createContext } from 'react';

import type { Session } from '@/lib/auth/authTypes';

export interface UserContextValue {
  isLoading: boolean;
  session: Session | null;
  refresh: () => Promise<void> | void;
  signOut: () => Promise<void>;
}

export const UserContext = createContext<UserContextValue | undefined>(undefined);
