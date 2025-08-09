import { type ReactNode } from 'react';

import { BaseDashboardLayout } from '@/frontend/layouts/BaseDashboardLayout';

const DashboardLayout = async ({
  children,
}: Readonly<{
  children: ReactNode;
}>) => {
  return <BaseDashboardLayout>{children}</BaseDashboardLayout>;
};

export default DashboardLayout;
