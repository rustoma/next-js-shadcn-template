import { HomePage } from '@/frontend/pages/Home';
import { ROUTES } from '@/frontend/routing/consts';
import { generateMetadata } from '@/frontend/utils/metadata';

import type { Metadata } from 'next';

// eslint-disable-next-line react-refresh/only-export-components
export const metadata: Metadata = generateMetadata(ROUTES.HOME());

const Home = async () => {
  return <HomePage />;
};

export default Home;
