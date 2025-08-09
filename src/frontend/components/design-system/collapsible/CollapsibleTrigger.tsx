import type { ComponentProps } from 'react';

import * as CollapsiblePrimitive from '@radix-ui/react-collapsible';

export const CollapsibleTrigger = ({ ...props }: ComponentProps<typeof CollapsiblePrimitive.CollapsibleTrigger>) => {
  return <CollapsiblePrimitive.CollapsibleTrigger data-slot="collapsible-trigger" {...props} />;
};
