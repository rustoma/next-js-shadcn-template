import { magicLinkClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';

import { getAuthConfig } from '@/config/utils';

const authConfig = getAuthConfig();

export const authClient = createAuthClient({
  baseURL: authConfig.betterAuth.baseUrl,
  plugins: [magicLinkClient()],
});
