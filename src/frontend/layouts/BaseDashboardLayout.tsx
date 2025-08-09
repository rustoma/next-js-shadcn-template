import type { PropsWithChildren } from 'react';

import { ProfileDropdown } from '@/frontend/components/profile-dropdown/ProfileDropdown';
import { ThemeSwitch } from '@/frontend/components/theme-switch/ThemeSwitch';
import { Header } from '@/frontend/layouts/components/header/Header';
import { Main } from '@/frontend/layouts/components/main/Main';
import { SidebarProvider } from '@/frontend/layouts/components/sidebar';
import { MainSideBar } from '@/frontend/layouts/components/sidebars/MainSidebar';
import { cn } from '@/frontend/utils';

export const BaseDashboardLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className={cn('flex flex-col flex-[1_1_0] relative')}>
      <div className="flex flex-1">
        <SidebarProvider defaultOpen={true}>
          <MainSideBar />
          <div
            id="content"
            className={cn(
              'ml-auto w-full max-w-full',
              'peer-data-[state=collapsed]:w-[calc(100%-var(--sidebar-width-icon)-1rem)]',
              'peer-data-[state=expanded]:w-[calc(100%-var(--sidebar-width))]',
              'sm:transition-[width] sm:duration-200 sm:ease-linear',
              'flex h-svh flex-col',
              'group-data-[scroll-locked=1]/body:h-full',
              'has-[main.fixed-main]:group-data-[scroll-locked=1]/body:h-svh',
            )}>
            <Header>
              <div className="ml-auto flex items-center space-x-4">
                <ThemeSwitch />
                <ProfileDropdown />
              </div>
            </Header>
            <Main>{children}</Main>
          </div>
          {/* <main className="flex flex-col flex-1 gap-4 w-full overflow-x-hidden">
            <div className="bg-background flex h-16 justify-between p-4">
              <SidebarTrigger variant="outline" className="scale-125 sm:scale-100" />
              <ThemeSwitch />
              <ProfileDropdown />
            </div>

            {children}
          </main> */}
        </SidebarProvider>
      </div>
    </div>
  );
};
