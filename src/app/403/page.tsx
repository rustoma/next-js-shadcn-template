import { ForbiddenErrorPage } from '@/frontend/pages/errors/ForbiddenPage';
import { ROUTES } from '@/frontend/routing/consts';
import { generateMetadata } from '@/frontend/utils/metadata';

import type { Metadata } from 'next';

// eslint-disable-next-line react-refresh/only-export-components
export const metadata: Metadata = generateMetadata(ROUTES.ERROR.FORBIDDEN());

const Forbidden = async () => {
  return <ForbiddenErrorPage />;
};

export default Forbidden;
