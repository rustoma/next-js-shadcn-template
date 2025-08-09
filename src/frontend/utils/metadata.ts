import { getMetadataConfig } from '@/config/utils';
import { ROUTE_TITLES } from '@/frontend/routing/consts';

import type { Metadata } from 'next';

const metadataConfig = getMetadataConfig();

const getTitleByPath = (path?: string): string => {
  const defaultTitle = 'Next JS Boilerplate';

  return path ? (ROUTE_TITLES[path] ?? defaultTitle) : defaultTitle;
};

export const generateMetadata = (path?: string): Metadata => {
  const pageTitle = getTitleByPath(path);

  return {
    title: pageTitle,
    description: metadataConfig.description || 'Next JS Boilerplate',
    openGraph: {
      title: pageTitle,
      description: metadataConfig.description || 'Next JS Boilerplate',
      url: metadataConfig.url || 'https://next-js-boilerplate.com/',
      siteName: metadataConfig.siteName || 'Next JS Boilerplate',
      type: 'website',
    },

    authors: [{ name: metadataConfig.author || 'Next JS Boilerplate' }],
    robots: metadataConfig.robots || 'noindex, nofollow',
    icons: {
      icon: [{ rel: 'icon', url: '/favicon.ico', sizes: 'any' }],
    },
  };
};
