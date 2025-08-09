import { config as allConfigs } from '@/config/configs';

export const config = allConfigs.configs[process.env.NEXT_PUBLIC_PLATFORM_CONFIG || 'dev'];
