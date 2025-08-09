import { headers } from 'next/headers';

import { UnauthorizedError } from '@/backend/errors/errorHandler';
import { baseServerActionWrapper } from '@/backend/utils/server-action-wrappers/baseServerActionWrapper';
import { auth } from '@/lib/auth/auth';

import type { Action } from '@/backend/types';

/**
 * Wraps a server action function with Higher Order Function functionality.
 *
 * @returns A wrapped function that measures time, logs requests and responses, and handles errors and with the authentication.
 */
export const authServerActionWrapper = <P extends unknown[], R>(functionName: string, action: Action<P, R>) => {
  const authValidation = async () => {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      throw new UnauthorizedError();
    }

    return session;
  };

  return baseServerActionWrapper({ functionName, action, authValidation });
};
