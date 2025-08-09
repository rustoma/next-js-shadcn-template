import { ERROR_TRANSLATIONS } from '@/frontend/consts';

import type { ERROR_TYPES } from '@/backend/errors/consts';
import type { TFunction } from 'i18next';

export const getErrorTranslation = (code: string, defaultTranslation: string, t: TFunction): string => {
  const translateKey = ERROR_TRANSLATIONS[code as keyof typeof ERROR_TYPES];

  if (translateKey && t(translateKey, { defaultValue: '' })) {
    return t(translateKey);
  }

  return defaultTranslation || t('error.INVALID_ERROR');
};
