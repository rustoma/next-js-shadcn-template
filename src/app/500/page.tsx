import { GeneralErrorPage } from '@/frontend/pages/errors/GeneralErrorPage';
import { ROUTES } from '@/frontend/routing/consts';
import { generateMetadata } from '@/frontend/utils/metadata';

import type { Metadata } from 'next';

// eslint-disable-next-line react-refresh/only-export-components
export const metadata: Metadata = generateMetadata(ROUTES.ERROR.GENERAL());

const GeneralError = async () => {
  return <GeneralErrorPage error={new Error('Test error')} resetErrorBoundary={() => {}} />;
};

export default GeneralError;
