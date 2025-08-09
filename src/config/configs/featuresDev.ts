import { featuresCommon } from '@/config/configs/featuresCommon';

import type { FeaturesConfig } from '@/config/types/configs';

export const featuresDev: FeaturesConfig = {
  ...featuresCommon,

  baseURL: 'http://localhost:3000',

  authConfig: {
    betterAuth: {
      baseUrl: 'http://localhost:3000',
      secret: process.env.BETTER_AUTH_SECRET ?? '',
    },
  },

  metadata: {
    title: 'Next JS Boilerplate',
    description: 'Next JS Boilerplate',
    url: 'https://next-js-boilerplate.com',
    siteName: 'Next JS Boilerplate',
    author: 'Next JS Boilerplate',
    robots: 'noindex, nofollow',
  },
};
