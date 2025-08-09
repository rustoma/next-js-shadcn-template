import { useContext } from 'react';

import { WindowDimensionsContext } from '@/frontend/context/WindowDimensionsContext';

export const useWindowDimensions = () => {
  const context = useContext(WindowDimensionsContext);
  if (context === undefined || context === null) {
    throw new Error('useWindowDimensions must be used within a WindowDimensionsProvider');
  }
  return context;
};
