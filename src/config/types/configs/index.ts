import type { FeatureAuthConfig } from '@/config/types/auth_data';
import type { FeatureMetadata } from '@/config/types/metadata';

export interface FeaturesConfig {
  appVersion: string;
  baseURL: string;
  metadata: FeatureMetadata;
  authConfig: FeatureAuthConfig;
}

export interface FeaturesCommonConfig {
  appVersion: string;
  baseURL: string;
}

interface AppConfig {
  features: FeaturesConfig;
}

export interface AppConfigs {
  configs: Record<string, AppConfig>;
}
