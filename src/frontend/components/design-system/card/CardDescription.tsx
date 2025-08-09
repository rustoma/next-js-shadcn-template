import * as React from 'react';

import { cn } from '@/frontend/utils/index';

export const CardDescription = ({ className, ...props }: React.ComponentProps<'div'>) => {
  return <div data-slot="card-description" className={cn('text-muted-foreground text-sm', className)} {...props} />;
};
