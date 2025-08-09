'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';

import { MainLogo } from '@/frontend/components/logos/MainLogo';
import { RegisterForm } from '@/frontend/features/auth/components/forms/register/RegisterForm';
import { ROUTES } from '@/frontend/routing/consts';

export const RegisterPage = () => {
  const { t } = useTranslation();
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Link href={ROUTES.HOME()} className="flex items-center gap-2 self-center font-medium">
          <MainLogo width={30} height={30} />
          <span className="text-lg font-medium">{t('brand.name')}</span>
        </Link>
        <RegisterForm />
      </div>
    </div>
  );
};
