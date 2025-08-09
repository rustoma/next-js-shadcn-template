import { NotFoundErrorPage } from '@/frontend/pages/errors/NotFoundErrorPage';
import { ROUTES } from '@/frontend/routing/consts';
import { generateMetadata } from '@/frontend/utils/metadata';

import type { Metadata } from 'next';

// eslint-disable-next-line react-refresh/only-export-components
export const metadata: Metadata = generateMetadata(ROUTES.ERROR.NOT_FOUND());

const NotFound = async () => {
  return <NotFoundErrorPage />;
};

export default NotFound;
