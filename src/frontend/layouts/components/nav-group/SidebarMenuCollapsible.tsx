import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/frontend/components/design-system/collapsible';
import { NavBadge } from '@/frontend/layouts/components/nav-group/NavBadge';
import {
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@/frontend/layouts/components/sidebar';
import { useSidebar } from '@/frontend/layouts/hooks/useSidebar';
import { isLinkActive } from '@/frontend/utils';

import type { NavCollapsible } from '@/frontend/types';

export const SidebarMenuCollapsible = ({ item, pathname }: { item: NavCollapsible; pathname: string }) => {
  const { setOpenMobile } = useSidebar();
  const isActive = item.items.find((subItem) => isLinkActive({ currentPath: pathname, path: subItem.url }));
  const { t } = useTranslation();

  return (
    <Collapsible asChild defaultOpen={!!isActive} className="group/collapsible">
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton tooltip={t(`nav.${item.title}`)}>
            {item.icon && <item.icon />}
            <span>{t(`nav.${item.title}`)}</span>
            {item.badge && <NavBadge>{item.badge}</NavBadge>}
            <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent className="CollapsibleContent">
          <SidebarMenuSub>
            {item.items.map((subItem) => (
              <SidebarMenuSubItem key={subItem.title}>
                <SidebarMenuSubButton asChild isActive={isLinkActive({ currentPath: pathname, path: subItem.url })}>
                  <Link href={subItem.url} onClick={() => setOpenMobile(false)}>
                    {subItem.icon && <subItem.icon />}
                    <span>{t(`nav.${subItem.title}`)}</span>
                    {subItem.badge && <NavBadge>{subItem.badge}</NavBadge>}
                  </Link>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
};
