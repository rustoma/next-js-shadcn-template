import type { ReactNode } from 'react';

import { Badge } from '@/frontend/components/design-system/badge';

export const NavBadge = ({ children }: { children: ReactNode }) => (
  <Badge className="rounded-full px-1 py-0 text-xs">{children}</Badge>
);
