import { baseServerActionWrapper } from '@/backend/utils/server-action-wrappers/baseServerActionWrapper';

import type { Action } from '@/backend/types';

/**
 * Wraps a server action function with Higher Order Function functionality.
 *
 * @returns A wrapped function that measures time, logs requests and responses, and handles errors.
 */
export const publicServerActionWrapper = <P extends unknown[], R>(functionName: string, action: Action<P, R>) => {
  return baseServerActionWrapper({ functionName, action });
};
