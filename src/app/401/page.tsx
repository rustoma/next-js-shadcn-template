import { UnauthorizedErrorPage } from '@/frontend/pages/errors/UnauthorizedErrorPage';
import { ROUTES } from '@/frontend/routing/consts';
import { generateMetadata } from '@/frontend/utils/metadata';

import type { Metadata } from 'next';

// eslint-disable-next-line react-refresh/only-export-components
export const metadata: Metadata = generateMetadata(ROUTES.ERROR.UNAUTHORIZED());

const Unauthorized = async () => {
  return <UnauthorizedErrorPage />;
};

export default Unauthorized;
