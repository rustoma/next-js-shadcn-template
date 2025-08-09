import { AppError } from '@/backend/errors/errorHandler';

import type { ServerErrorResponse } from '@/backend/types';

export const isServerActionError = (err: unknown): err is ServerErrorResponse =>
  typeof err === 'object' &&
  err !== null &&
  'success' in err &&
  'message' in err &&
  'statusCode' in err &&
  'type' in err &&
  err.success === false;

/**
 * Wraps a server action, handling potential errors in the response.
 * If the response indicates an AppError, it throws an AppError with the corresponding type, status code and message.
 * Otherwise, it returns the original response, excluding properties related to AppError.
 *
 * @param response - The server action response to be wrapped and checked for errors.
 * @returns The original response with potential error properties excluded.
 * @throws AppError - Thrown if the response indicates an AppError.
 */
export const handleServerActionResponse = <T>(response: T): Exclude<T, ServerErrorResponse> => {
  if (Array.isArray(response)) {
    const resWithError = response.find((res) => isServerActionError(res));

    if (isServerActionError(resWithError)) {
      throw new AppError(resWithError.type, resWithError.message, resWithError.statusCode);
    }
  }

  if (isServerActionError(response)) {
    throw new AppError(response.type, response.message, response.statusCode);
  }

  return response as Exclude<T, ServerErrorResponse>;
};
