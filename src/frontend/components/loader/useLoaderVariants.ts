import { useMemo } from 'react';

import { tv } from 'tailwind-variants';

export const useLoaderVariants = () => {
  const loaderVariants = useMemo(
    () =>
      tv({
        base: 'relative inline-block max-w-full max-h-full',
        variants: {
          size: {
            unset: '',
            xs: 'w-4 h-4',
            sm: 'w-6 h-6',
            md: 'w-8 h-8',
            lg: 'w-10 h-10',
            xl: 'w-12 h-12',
            xxl: 'w-14 h-14',
          },
          fit: {
            true: 'w-full h-full',
          },
        },
        defaultVariants: {
          size: 'md',
          fit: false,
        },
      }),
    [],
  );

  return { loaderVariants };
};
