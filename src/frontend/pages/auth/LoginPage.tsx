'use client';

import Link from 'next/link';
import { redirect } from 'next/navigation';
import { useTranslation } from 'react-i18next';

import { Loader } from '@/frontend/components/loader/Loader';
import { MainLogo } from '@/frontend/components/logos/MainLogo';
import { LoginForm } from '@/frontend/features/auth/components/forms/login/LoginForm';
import { useUser } from '@/frontend/hooks/useUser';
import { ROUTES } from '@/frontend/routing/consts';

export const LoginPage = () => {
  const { session, isLoading } = useUser();
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <div className="flex-1 w-full flex items-center justify-center">
        <Loader size="xxl" />
      </div>
    );
  }

  if (session) {
    redirect(ROUTES.HOME());
  }

  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Link href={ROUTES.HOME()} className="flex items-center gap-2 self-center font-medium">
          <MainLogo width={30} height={30} />
          <span className="text-lg font-medium">{t('brand.name')}</span>
        </Link>
        <LoginForm />
      </div>
    </div>
  );
};
