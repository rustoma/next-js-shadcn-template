'use client';

import { type PropsWithChildren } from 'react';

import '@/frontend/translations/utils';

export const TranslationProvider = ({ children }: PropsWithChildren) => {
  return <>{children}</>;
};
