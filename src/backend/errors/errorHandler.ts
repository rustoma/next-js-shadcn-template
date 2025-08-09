import { ERROR_TYPES } from '@/backend/errors/consts';
import { HttpStatusCode } from '@/backend/types/httpStatusCodes';

import type { ErrorTypes } from '@/backend/types';

export class AppError extends Error {
  type: ErrorTypes;
  statusCode: number;
  originalError?: unknown;

  constructor(type: ErrorTypes, message: string, statusCode = 500, originalError?: unknown) {
    super(message);
    this.type = type;
    this.statusCode = statusCode;
    this.originalError = originalError;
    Error.captureStackTrace(this, this.constructor);
  }
}

// Specific errors
export class InternalError extends AppError {
  constructor(message = 'Internal Server Error', originalError?: unknown) {
    super(ERROR_TYPES.INTERNAL, message, HttpStatusCode.INTERNAL_SERVER_ERROR, originalError);
  }
}

export class BadRequestError extends AppError {
  constructor(message = 'Bad Request', originalError?: unknown) {
    super(ERROR_TYPES.BAD_REQUEST, message, HttpStatusCode.BAD_REQUEST, originalError);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized', originalError?: unknown) {
    super(ERROR_TYPES.UNAUTHORIZED, message, HttpStatusCode.UNAUTHORIZED, originalError);
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Forbidden', originalError?: unknown) {
    super(ERROR_TYPES.FORBIDDEN, message, HttpStatusCode.FORBIDDEN, originalError);
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Not Found', originalError?: unknown) {
    super(ERROR_TYPES.NOT_FOUND, message, HttpStatusCode.NOT_FOUND, originalError);
  }
}
