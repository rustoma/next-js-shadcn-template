import type { ERROR_TYPES } from '@/backend/errors/consts';
import type { Session } from '@/lib/auth/authTypes';

/**
 * Context object used in the Higher Order Function.
 */
export interface ServerActionContext {
  session?: Session | null;
}

/**
 * Represents a server action that is wrapped in a middleware that provides a context.
 *
 * @template P - Type of the arguments of the action
 * @template R - Type of the return value of the action
 */
export type Action<P extends unknown[], R> = (context: ServerActionContext, ...args: P) => Promise<R>;

export type ErrorTypes = keyof typeof ERROR_TYPES;
export interface ServerErrorResponse {
  success: boolean;
  statusCode: number;
  message: string;
  type: ErrorTypes;
}
