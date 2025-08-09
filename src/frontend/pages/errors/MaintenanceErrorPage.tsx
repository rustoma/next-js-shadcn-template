'use client';

import { useTranslation } from 'react-i18next';

import { Button } from '@/frontend/components/design-system/button/Button';

export const MaintenanceErrorPage = () => {
  const { t } = useTranslation();
  return (
    <div className="h-svh">
      <div className="m-auto flex h-full w-full flex-col items-center justify-center gap-2">
        <h1 className="text-[7rem] leading-tight font-bold">503</h1>
        <span className="font-medium">{t('errors.503.title')}</span>
        <p className="text-muted-foreground text-center">{t('errors.503.description')}</p>
        <div className="mt-6 flex gap-4">
          <Button variant="outline">{t('common.actions.learnMore')}</Button>
        </div>
      </div>
    </div>
  );
};
