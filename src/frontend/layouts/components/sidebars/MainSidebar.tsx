'use client';

import React from 'react';

import { useRouter } from 'next/navigation';
import { useTranslation } from 'react-i18next';

import { Button } from '@/frontend/components/design-system/button';
import { MainLogo } from '@/frontend/components/logos/MainLogo';
import { useUser } from '@/frontend/hooks/useUser';
import { NavGroup } from '@/frontend/layouts/components/nav-group';
import { NavUser } from '@/frontend/layouts/components/nav-user';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuButton,
  SidebarRail,
} from '@/frontend/layouts/components/sidebar';
import { MAIN_SIDEBAR_DATA } from '@/frontend/layouts/consts';
import { useSidebar } from '@/frontend/layouts/hooks/useSidebar';
import { ROUTES } from '@/frontend/routing/consts';
import { cn } from '@/frontend/utils';

export const MainSideBar = ({ ...props }: React.ComponentProps<typeof Sidebar>) => {
  const { session, isLoading } = useUser();
  const router = useRouter();
  const { open } = useSidebar();
  const { t } = useTranslation();

  return (
    <Sidebar collapsible="icon" variant="floating" {...props}>
      <SidebarHeader>
        <SidebarMenuButton
          size="lg"
          onClick={() => router.push(ROUTES.HOME())}
          className={cn('cursor-pointer px-2', !open && 'justify-center')}>
          <MainLogo width={20} height={20} />
          {open && <p className="grid flex-1 text-left text-sm font-medium leading-tight">{t('brand.name')}</p>}
        </SidebarMenuButton>
      </SidebarHeader>
      <SidebarContent>
        {MAIN_SIDEBAR_DATA.navGroups.map((props) => (
          <NavGroup key={props.title} {...props} />
        ))}
      </SidebarContent>

      <SidebarFooter>
        {!session && !isLoading && (
          <Button variant="default" onClick={() => router.push(ROUTES.AUTH.SIGN_IN())}>
            {t('auth.actions.signIn')}
          </Button>
        )}
        {session && (
          <NavUser
            user={{
              name: session.user.name ?? '',
              email: session.user.email ?? '',
              avatar: session.user.image ?? '',
            }}
          />
        )}
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
};
