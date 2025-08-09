import { ERROR_TYPES } from '@/backend/errors/consts';

export const ERROR_TRANSLATIONS = {
  [ERROR_TYPES.BAD_REQUEST]: 'error.BAD_REQUEST',
  [ERROR_TYPES.UNAUTHORIZED]: 'error.UNAUTHORIZED',
  [ERROR_TYPES.FORBIDDEN]: 'error.FORBIDDEN',
  [ERROR_TYPES.NOT_FOUND]: 'error.NOT_FOUND',
  [ERROR_TYPES.INTERNAL]: 'error.INTERNAL',
} as const;
