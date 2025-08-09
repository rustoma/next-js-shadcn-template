'use client';

import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';

import { Button } from '@/frontend/components/design-system/button/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/frontend/components/design-system/card';
import { useUser } from '@/frontend/hooks/useUser';
import { ROUTES } from '@/frontend/routing/consts';

export const HomePage = () => {
  const router = useRouter();

  const { session, isLoading, signOut, refresh } = useUser();
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <div className="px-4 flex-1">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 flex-1">
      <h1 className="text-2xl font-bold mb-6">{t('home.title')}</h1>

      {session ? (
        <Card>
          <CardHeader>
            <CardTitle>{t('home.loggedIn.title')}</CardTitle>
            <CardDescription>{t('home.loggedIn.description')}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                {session?.user?.image && (
                  <img src={session?.user?.image} alt={session?.user?.name} className="w-10 h-10 rounded-full" />
                )}
                <div>
                  <p className="font-medium">{session?.user?.name}</p>
                  <p className="text-sm text-gray-500">{session?.user?.email}</p>
                </div>
              </div>
              <div className="flex gap-4 mt-10">
                <Button onClick={refresh}>{t('home.actions.refresh')}</Button>
                <Button variant="destructive" onClick={() => signOut()}>
                  {t('auth.actions.signOut')}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>{t('home.loggedOut.title')}</CardTitle>
            <CardDescription>{t('home.loggedOut.description')}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-gray-600">{t('home.loggedOut.helper')}</p>
              <Button variant="default" className="cursor-pointer" onClick={() => router.push(ROUTES.AUTH.SIGN_IN())}>
                {t('auth.actions.signIn')}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
