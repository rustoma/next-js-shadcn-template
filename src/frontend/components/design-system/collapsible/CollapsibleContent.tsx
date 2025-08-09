import type { ComponentProps } from 'react';

import * as CollapsiblePrimitive from '@radix-ui/react-collapsible';

export const CollapsibleContent = ({ ...props }: ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>) => {
  return <CollapsiblePrimitive.CollapsibleContent data-slot="collapsible-content" {...props} />;
};
