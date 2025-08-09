import { useLoaderVariants } from '@/frontend/components/loader/useLoaderVariants';
import { cn } from '@/frontend/utils';

import type { IconProps } from '@/frontend/types';

interface LoaderProps extends IconProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'unset';
  fit?: boolean;
}

export const Loader = ({ size = 'md', fit = false, className }: LoaderProps) => {
  const { loaderVariants } = useLoaderVariants();

  return (
    <svg
      className={cn(loaderVariants({ size, fit }), className)}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <path
        d="M64 32C64 49.6731 49.6731 64 32 64C14.3269 64 0 49.6731 0 32C0 14.3269 14.3269 0 32 0C49.6731 0 64 14.3269 64 32ZM4.8 32C4.8 47.0221 16.9779 59.2 32 59.2C47.0221 59.2 59.2 47.0221 59.2 32C59.2 16.9779 47.0221 4.8 32 4.8C16.9779 4.8 4.8 16.9779 4.8 32Z"
        fill="currentColor"
      />
      <path
        d="M51.2928 57.5301C55.698 54.2012 59.1668 49.7891 61.3621 44.7227C63.5574 39.6563 64.4044 34.1081 63.8207 28.6175L59.0476 29.1248C59.5437 33.7919 58.8238 38.5078 56.9578 42.8143C55.0918 47.1207 52.1433 50.871 48.3989 53.7006L51.2928 57.5301Z"
        fill="currentColor"
        className="animate-spin text-secondary"
        style={{ transformOrigin: 'center', animationDuration: '0.7s' }}
      />
    </svg>
  );
};
