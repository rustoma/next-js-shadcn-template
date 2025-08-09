'use client';

import * as React from 'react';

import { PanelLeftIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Button } from '@/frontend/components/design-system/button/Button';
import { useSidebar } from '@/frontend/layouts/hooks/useSidebar';
import { cn } from '@/frontend/utils';

export const SidebarTrigger = ({ className, onClick, ...props }: React.ComponentProps<typeof Button>) => {
  const { toggleSidebar } = useSidebar();
  const { t } = useTranslation();

  return (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      variant="ghost"
      size="icon"
      className={cn('size-7 cursor-pointer', className)}
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
      {...props}>
      <PanelLeftIcon />
      <span className="sr-only">{t('sidebar.trigger.srOnly')}</span>
    </Button>
  );
};
