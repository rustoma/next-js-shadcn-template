'use client';

import { useEffect } from 'react';

import { Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Button } from '@/frontend/components/design-system/button/Button';
import { useTheme } from '@/frontend/hooks/useTheme';

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const { t } = useTranslation();

  /* Update theme-color meta tag
   * when theme is updated */
  useEffect(() => {
    const themeColor = theme === 'dark' ? '#020817' : '#fff';
    const metaThemeColor = document.querySelector("meta[name='theme-color']");
    if (metaThemeColor) metaThemeColor.setAttribute('content', themeColor);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <Button variant="ghost" size="icon" className="scale-95 rounded-full cursor-pointer" onClick={toggleTheme}>
      <Sun className="size-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
      <Moon className="absolute size-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
      <span className="sr-only">{t('theme.toggle')}</span>
    </Button>
  );
}
