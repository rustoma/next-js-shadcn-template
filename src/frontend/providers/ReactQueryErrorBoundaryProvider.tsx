'use client';

import type { ReactNode } from 'react';

import { QueryErrorResetBoundary } from '@tanstack/react-query';
import { ErrorBoundary } from 'react-error-boundary';

import type { FallbackProps } from 'react-error-boundary';

interface ReactQueryErrorBoundaryProviderProps {
  children: ReactNode;
  fallBack: (props: FallbackProps) => ReactNode;
}

export const ReactQueryErrorBoundaryProvider = ({ children, fallBack }: ReactQueryErrorBoundaryProviderProps) => (
  <QueryErrorResetBoundary>
    {({ reset }) => (
      <ErrorBoundary onReset={reset} fallbackRender={fallBack}>
        {children}
      </ErrorBoundary>
    )}
  </QueryErrorResetBoundary>
);
