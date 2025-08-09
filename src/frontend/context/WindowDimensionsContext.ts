'use client';

import { createContext } from 'react';

type WindowDimensionsContextType = {
  width: number;
  height: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
};

export const WindowDimensionsContext = createContext<WindowDimensionsContextType | null>(null);
