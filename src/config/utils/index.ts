import { config } from '@/config';

import type { FeatureAuthConfig } from '@/config/types/auth_data';
import type { FeaturesConfig } from '@/config/types/configs';
import type { FeatureMetadata } from '@/config/types/metadata';

const getConfig = <T>(configName: keyof FeaturesConfig): T => {
  const tmpConfig = config.features[configName];
  if (!tmpConfig) throw new Error(`Feature "${configName}" not enabled`);
  return tmpConfig as T;
};
const getAppVersion = () => config.features.appVersion;
const getBaseURL = () => config.features.baseURL;
const getMetadataConfig = () => getConfig<FeatureMetadata>('metadata');
const getAuthConfig = () => getConfig<FeatureAuthConfig>('authConfig');

export { getAppVersion, getAuthConfig, getBaseURL, getMetadataConfig };
