import { ERROR_TYPES } from '@/backend/errors/consts';
import { AppError } from '@/backend/errors/errorHandler';
import { generateRequestId } from '@/backend/utils';
import { logger } from '@/lib/logger/logsHandler';

import type { Action, ServerErrorResponse } from '@/backend/types';
import type { Session } from '@/lib/auth/authTypes';

/**
 * Wraps a server action function with Higher Order Function functionality.
 *
 * The Higher Order Function  provides the following functionality:
 * - Logs the request start, end, arguments, errors etc.
 * - Logs errors and provides specific error handling
 * - Performs authentication
 *
 * @returns A wrapped function that measures time, logs requests and responses, and handles errors.
 */
export const baseServerActionWrapper = <P extends unknown[], R>({
  functionName,
  action,
  authValidation,
}: {
  functionName: string;
  action: Action<P, R>;
  authValidation?: () => Promise<Session>;
}) => {
  return async (...args: P): Promise<R | ServerErrorResponse> => {
    const startTimestamp = Date.now();
    const requestId = generateRequestId();

    logger.info({
      requestId,
      functionName,
      args,
      message: 'SERVER ACTION START',
    });

    try {
      const session = authValidation ? await authValidation() : undefined;
      const result = await action({ session }, ...args);

      logger.info({
        requestId,
        functionName,
        duration: Date.now() - startTimestamp,
        message: 'SERVER ACTION SUCCESS',
      });

      return result;
    } catch (error: unknown) {
      const appError =
        error instanceof AppError ? error : new AppError(ERROR_TYPES.INTERNAL, 'Internal Server Error', 500, error);

      logger.error({
        message: appError.message,
        type: appError.type,
        stack: typeof error === 'object' && error !== null && 'stack' in error ? error.stack || '' : '',
        originalError: appError.originalError ?? null,
      });

      const response: ServerErrorResponse = {
        success: false,
        statusCode: appError.statusCode,
        message: appError.message,
        type: appError.type,
      };

      return response;
    }
  };
};
