import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { AppError } from '@/backend/errors/errorHandler';
import { getErrorTranslation } from '@/frontend/utils/error';

export const useErrors = () => {
  const { t } = useTranslation();
  const toastTranslatedError = (error: unknown, defaultTranslation: string, description?: string) => {
    if (error instanceof AppError) {
      const translatedError = getErrorTranslation(error.message, defaultTranslation, t);
      toast.error(translatedError);
      return;
    }

    toast.error(defaultTranslation || t('error.INVALID_ERROR'), {
      description,
    });
  };

  return { toastTranslatedError };
};
