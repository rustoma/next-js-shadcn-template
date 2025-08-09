import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

import type { ClassValue } from 'tailwind-variants';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const isLinkActive = ({ currentPath, path, exact }: { currentPath: string; path: string; exact?: boolean }) => {
  if (exact) {
    return currentPath === path;
  }

  return currentPath.startsWith(path);
};
