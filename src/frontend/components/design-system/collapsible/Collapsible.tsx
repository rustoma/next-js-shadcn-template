import type { ComponentProps } from 'react';

import * as CollapsiblePrimitive from '@radix-ui/react-collapsible';

export const Collapsible = ({ ...props }: ComponentProps<typeof CollapsiblePrimitive.Root>) => {
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
};
