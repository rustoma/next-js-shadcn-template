import * as React from 'react';

import { Separator } from '@/frontend/components/design-system/separator';
import { cn } from '@/frontend/utils';

export const SidebarSeparator = ({ className, ...props }: React.ComponentProps<typeof Separator>) => {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      className={cn('bg-sidebar-border mx-2 w-auto', className)}
      {...props}
    />
  );
};
