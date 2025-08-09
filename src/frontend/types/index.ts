import type { ElementType } from 'react';

export interface IconProps {
  className?: string;
}

export interface BaseNavItem {
  title: string;
  badge?: string;
  icon?: ElementType;
}

export type NavLink = BaseNavItem & {
  url: string;
  items?: never;
};

export type NavCollapsible = BaseNavItem & {
  items: (BaseNavItem & { url: string })[];
  url?: never;
};

export type NavItem = NavCollapsible | NavLink;

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export interface SidebarData {
  navGroups: NavGroup[];
}
