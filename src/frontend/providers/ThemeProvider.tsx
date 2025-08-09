'use client';

import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';

import { ThemeContext, initialThemeState, type Theme } from '@/frontend/context/ThemeContext';

type ThemeProviderProps = {
  children: ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

export const ThemeProvider = ({
  children,
  defaultTheme = 'system',
  storageKey = 'ui-theme',
  ...props
}: ThemeProviderProps) => {
  const getThemeFromLocalStorage = globalThis?.localStorage ? (globalThis.localStorage.getItem(storageKey) as Theme) : null;

  const [theme, _setTheme] = useState<Theme>(() => (getThemeFromLocalStorage as Theme) || defaultTheme);

  useEffect(() => {
    const root = globalThis.document.documentElement;
    const mediaQuery = globalThis.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = (themeToApply: Theme) => {
      root.classList.remove('light', 'dark');
      const systemTheme = mediaQuery.matches ? 'dark' : 'light';
      const effectiveTheme = themeToApply === 'system' ? systemTheme : themeToApply;
      root.classList.add(effectiveTheme);
    };

    const handleChange = () => {
      if (theme === 'system') {
        applyTheme('system');
      }
    };

    applyTheme(theme);

    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  const setTheme = (nextTheme: Theme) => {
    globalThis.localStorage.setItem(storageKey, nextTheme);
    _setTheme(nextTheme);
  };

  const value = {
    ...initialThemeState,
    theme,
    setTheme,
  };

  return (
    <ThemeContext.Provider {...props} value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
