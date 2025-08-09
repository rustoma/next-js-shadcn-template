import { MaintenanceErrorPage } from '@/frontend/pages/errors/MaintenanceErrorPage';
import { ROUTES } from '@/frontend/routing/consts';
import { generateMetadata } from '@/frontend/utils/metadata';

import type { Metadata } from 'next';

// eslint-disable-next-line react-refresh/only-export-components
export const metadata: Metadata = generateMetadata(ROUTES.ERROR.MAINTENANCE());

const Maintenance = async () => {
  return <MaintenanceErrorPage />;
};

export default Maintenance;
