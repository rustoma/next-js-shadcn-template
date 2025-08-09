import * as React from 'react';

import * as SheetPrimitive from '@radix-ui/react-dialog';

export const SheetTrigger = ({ ...props }: React.ComponentProps<typeof SheetPrimitive.Trigger>) => {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
};
