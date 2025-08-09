'use client';

import { useMemo } from 'react';

import { useWindowDimensions } from '@/frontend/hooks/useWindowDimensions';

export interface ResponsiveProp<T> extends Partial<Record<keyof Breakpoints, T>> {
  default: T;
}

export interface Breakpoints {
  sm: number;
  md: number;
  lg: number;
  xl: number;
  '2xl': number;
}

const BREAKPOINTS = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

export const useBreakpoints = () => {
  const { width } = useWindowDimensions();

  const screens = useMemo(() => {
    return {
      xs: BREAKPOINTS.xs,
      sm: BREAKPOINTS.sm,
      md: BREAKPOINTS.md,
      lg: BREAKPOINTS.lg,
      xl: BREAKPOINTS.xl,
      '2xl': BREAKPOINTS['2xl'],
    };
  }, []);

  const breakpoints = useMemo(
    () => ({
      sm: width >= screens.sm, // more or equal 640px
      md: width >= screens.md, // more or equal 768px
      lg: width >= screens.lg, // more or equal 1024px
      xl: width >= screens.xl, // more or equal 1280px
      '2xl': width >= screens['2xl'], // more or equal 1536px
    }),
    [width, screens],
  );

  const responsiveProp = <T>(responsiveValues: ResponsiveProp<T>) => {
    const orderedBreakpoints = Object.keys(breakpoints).reverse() as Array<keyof Breakpoints>;

    for (const breakpoint of orderedBreakpoints) {
      if (breakpoint in responsiveValues && breakpoints[breakpoint]) {
        return responsiveValues[breakpoint] as T;
      }
    }
    return responsiveValues.default;
  };

  return { breakpoints, responsiveProp };
};
