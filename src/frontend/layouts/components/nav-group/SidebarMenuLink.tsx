import Link from 'next/link';
import { useTranslation } from 'react-i18next';

import { NavBadge } from '@/frontend/layouts/components/nav-group/NavBadge';
import { SidebarMenuButton, SidebarMenuItem } from '@/frontend/layouts/components/sidebar';
import { useSidebar } from '@/frontend/layouts/hooks/useSidebar';
import { isLinkActive } from '@/frontend/utils';

import type { NavLink } from '@/frontend/types';

export const SidebarMenuLink = ({ item, pathname }: { item: NavLink; pathname: string }) => {
  const { setOpenMobile } = useSidebar();
  const { t } = useTranslation();
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        isActive={isLinkActive({ currentPath: pathname, path: item.url })}
        tooltip={t(`nav.${item.title}`)}>
        <Link href={item.url} onClick={() => setOpenMobile(false)}>
          {item.icon && <item.icon />}
          <span>{t(`nav.${item.title}`)}</span>
          {item.badge && <NavBadge>{item.badge}</NavBadge>}
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
};
