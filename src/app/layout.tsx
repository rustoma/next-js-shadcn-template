import './globals.css';

import { type ReactNode } from 'react';

import { Toaster } from 'sonner';

import { GeneralErrorPage } from '@/frontend/pages/errors/GeneralErrorPage';
import { ReactQueryErrorBoundaryProvider } from '@/frontend/providers/ReactQueryErrorBoundaryProvider';
import { ReactQueryProvider } from '@/frontend/providers/ReactQueryProvider';
import { ThemeProvider } from '@/frontend/providers/ThemeProvider';
import { TranslationProvider } from '@/frontend/providers/TranslationProvider';
import { UserProvider } from '@/frontend/providers/UserProvider';
import { WindowDimensionsProvider } from '@/frontend/providers/WindowDimensionsProvider';

const RootLayout = async ({
  children,
}: Readonly<{
  children: ReactNode;
}>) => {
  return (
    <html lang="en">
      <body className={`antialiased relative flex h-dvh flex-[1_1_0] flex-col`}>
        <WindowDimensionsProvider>
          <ThemeProvider defaultTheme="system" storageKey="ui-theme">
            <ReactQueryErrorBoundaryProvider fallBack={GeneralErrorPage}>
              <ReactQueryProvider>
                <TranslationProvider>
                  <UserProvider>{children}</UserProvider>
                </TranslationProvider>
              </ReactQueryProvider>
            </ReactQueryErrorBoundaryProvider>
          </ThemeProvider>
        </WindowDimensionsProvider>
        <Toaster richColors />
      </body>
    </html>
  );
};

export default RootLayout;
