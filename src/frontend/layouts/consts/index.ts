import {
  Album,
  AlertTriangle,
  Bug,
  Construction,
  GalleryVertical,
  HelpCircle,
  LayoutDashboard,
  Lock,
  Settings,
  Shield,
  UserCog,
  UserX,
  Wrench,
} from 'lucide-react';

import { ROUTES } from '@/frontend/routing/consts';

import type { SidebarData } from '@/frontend/types';

export const MAIN_SIDEBAR_DATA: SidebarData = {
  navGroups: [
    {
      title: 'General',
      items: [
        {
          title: 'Dashboard',
          url: '/',
          icon: LayoutDashboard,
        },
        {
          title: 'Galleries',
          url: '/galleries',
          icon: GalleryVertical,
        },
        {
          title: 'Albums',
          url: '/albums',
          icon: Album,
        },
      ],
    },
    {
      title: 'Pages',
      items: [
        {
          title: 'Auth',
          icon: Lock,
          items: [
            {
              title: 'Sign In',
              url: ROUTES.AUTH.SIGN_IN(),
            },
            {
              title: 'Sign Up',
              url: ROUTES.AUTH.SIGN_UP(),
            },
          ],
        },
        {
          title: 'Errors',
          icon: Bug,
          items: [
            {
              title: 'Unauthorized',
              url: ROUTES.ERROR.UNAUTHORIZED(),
              icon: Shield,
            },
            {
              title: 'Forbidden',
              url: ROUTES.ERROR.FORBIDDEN(),
              icon: UserX,
            },
            {
              title: 'Not Found',
              url: ROUTES.ERROR.NOT_FOUND(),
              icon: AlertTriangle,
            },
            {
              title: 'Internal Server Error',
              url: ROUTES.ERROR.GENERAL(),
              icon: AlertTriangle,
            },
            {
              title: 'Maintenance Error',
              url: ROUTES.ERROR.MAINTENANCE(),
              icon: Construction,
            },
          ],
        },
      ],
    },
    {
      title: 'Other',
      items: [
        {
          title: 'Settings',
          icon: Settings,
          items: [
            {
              title: 'Profile',
              url: '/settings',
              icon: UserCog,
            },
            {
              title: 'Account',
              url: '/settings/account',
              icon: Wrench,
            },
          ],
        },
        {
          title: 'Help Center',
          url: '/help-center',
          icon: HelpCircle,
        },
      ],
    },
  ],
};
