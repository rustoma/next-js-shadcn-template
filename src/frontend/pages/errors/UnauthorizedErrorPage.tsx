'use client';
import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';

import { Button } from '@/frontend/components/design-system/button/Button';
import { ROUTES } from '@/frontend/routing/consts';

export const UnauthorizedErrorPage = () => {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <div className="h-svh">
      <div className="m-auto flex h-full w-full flex-col items-center justify-center gap-2">
        <h1 className="text-[7rem] leading-tight font-bold">401</h1>
        <span className="font-medium">{t('errors.401.title')}</span>
        <p className="text-muted-foreground text-center">{t('errors.401.description')}</p>
        <div className="mt-6 flex gap-4">
          <Button variant="outline" onClick={() => router.back()}>
            {t('common.actions.goBack')}
          </Button>
          <Button onClick={() => router.push(ROUTES.HOME())}>{t('common.actions.backToHome')}</Button>
        </div>
      </div>
    </div>
  );
};
