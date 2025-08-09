import { usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';

import { SidebarMenuCollapsedDropdown } from '@/frontend/layouts/components/nav-group/SidebarMenuCollapsedDropdown';
import { SidebarMenuCollapsible } from '@/frontend/layouts/components/nav-group/SidebarMenuCollapsible';
import { SidebarMenuLink } from '@/frontend/layouts/components/nav-group/SidebarMenuLink';
import { SidebarGroup, SidebarGroupLabel, SidebarMenu } from '@/frontend/layouts/components/sidebar';
import { useSidebar } from '@/frontend/layouts/hooks/useSidebar';

import type { NavGroup as NavGroupType } from '@/frontend/types';

export function NavGroup({ title, items }: NavGroupType) {
  const { state, isMobile } = useSidebar();
  const pathname = usePathname();
  const { t } = useTranslation();
  return (
    <SidebarGroup>
      <SidebarGroupLabel>{t(`nav.${title}`)}</SidebarGroupLabel>
      <SidebarMenu>
        {items.map((item) => {
          const key = `${item.title}-${item.url}`;

          if (!item.items) return <SidebarMenuLink key={key} item={item} pathname={pathname} />;

          if (state === 'collapsed' && !isMobile)
            return <SidebarMenuCollapsedDropdown key={key} item={item} pathname={pathname} />;

          return <SidebarMenuCollapsible key={key} item={item} pathname={pathname} />;
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
