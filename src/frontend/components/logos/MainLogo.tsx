import Image from 'next/image';

export const MainLogo = ({ width = 100, height = 100 }: { width?: number; height?: number }) => {
  return <Image src="/images/png/logo-512.png" alt="Main Logo" width={width} height={height} />;
};
