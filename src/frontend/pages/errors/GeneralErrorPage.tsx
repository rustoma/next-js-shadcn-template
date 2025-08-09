'use client';

import type { HTMLAttributes } from 'react';

import { t } from 'i18next';

import { Button } from '@/frontend/components/design-system/button/Button';
import { cn } from '@/frontend/utils';

import type { FallbackProps } from 'react-error-boundary';

interface GeneralErrorProps extends HTMLAttributes<HTMLDivElement>, FallbackProps {
  minimal?: boolean;
}

export const GeneralErrorPage = ({ className, minimal = false, resetErrorBoundary }: GeneralErrorProps) => {
  return (
    <div className={cn('h-svh w-full', className)}>
      <div className="m-auto flex h-full w-full flex-col items-center justify-center gap-2">
        {!minimal && <h1 className="text-[7rem] leading-tight font-bold">500</h1>}
        <span className="font-medium">{t('errors.500.title')}</span>
        <p className="text-muted-foreground text-center">{t('errors.500.description')}</p>
        {!minimal && (
          <div className="mt-6 flex gap-4">
            <Button variant="outline" onClick={() => resetErrorBoundary()}>
              {t('common.actions.tryAgain')}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
