'use client';

import { Loader } from '@/frontend/components/loader/Loader';

export const BaseLoadingScreen = () => {
  return (
    <div className="flex flex-1 items-center justify-center p-2">
      <div className="flex flex-col items-center gap-[30px]">
        <Loader size="xxl" />
      </div>
    </div>
  );
};
