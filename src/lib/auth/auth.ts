import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { nextCookies } from 'better-auth/next-js';
import { magicLink } from 'better-auth/plugins';

//It needs to be relative path for better-auth cli to work
import { PrismaClient } from '../../../prisma/generated';

const prisma = new PrismaClient();

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: 'postgresql',
  }),

  socialProviders: {
    google: {
      enabled: true,
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      scope: ['profile', 'email'],
      prompt: 'select_account',
    },
  },
  plugins: [
    magicLink({
      sendMagicLink: async ({ email: _email, token: _token, url: _url }, _request) => {
        // TODO: send email to the user
      },
    }),
    nextCookies(),
  ],
});
