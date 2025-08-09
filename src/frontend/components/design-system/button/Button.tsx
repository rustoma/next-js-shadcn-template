import * as React from 'react';

import { Slot } from '@radix-ui/react-slot';
import { type VariantProps } from 'class-variance-authority';

import { buttonVariants } from '@/frontend/components/design-system/button/buttonVariants';
import { cn } from '@/frontend/utils';

export const Button = ({
  className,
  variant,
  size,
  type = 'button',
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) => {
  const Comp = asChild ? Slot : 'button';

  return <Comp type={type} data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
};
