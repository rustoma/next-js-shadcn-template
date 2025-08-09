'use client';

import { useCallback, useState, type ReactNode } from 'react';

import { WindowDimensionsContext } from '@/frontend/context/WindowDimensionsContext';
import { useIsomorphicLayoutEffect } from '@/frontend/hooks/useIsomorphicLayoutEffect';

interface WindowDimensionsWrapperProps {
  children: ReactNode | ReactNode[];
}

export const WindowDimensionsProvider = ({ children }: WindowDimensionsWrapperProps) => {
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  const handleDeviceDetection = useCallback(() => {
    const userAgent = navigator.userAgent.toLowerCase();
    const isMobile = /iphone|ipad|ipod|android|blackberry|windows phone/g.test(userAgent);
    const isTablet = /(ipad|tablet|playbook|silk)|(android(?!.*mobile))/g.test(userAgent);

    setIsMobile(isMobile);
    setIsTablet(isTablet);
    setIsDesktop(!isMobile && !isTablet);
  }, []);

  const debouncedUpdateSize = useCallback((fn: () => void, delay: number) => {
    let timeoutId: NodeJS.Timeout;
    return () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn(), delay);
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    const updateSize = () => {
      setWidth(window.innerWidth);
      setHeight(window.innerHeight);
      handleDeviceDetection();
    };

    window.addEventListener('resize', debouncedUpdateSize(updateSize, 100));

    updateSize();
    return () => window.removeEventListener('resize', updateSize);
  }, [debouncedUpdateSize]);

  return (
    <WindowDimensionsContext value={{ width, height, isMobile, isTablet, isDesktop }}>{children}</WindowDimensionsContext>
  );
};
