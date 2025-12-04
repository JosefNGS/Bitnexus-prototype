// Hook for accessing tenant feature flags and settings

import { useTenant } from '@/react-app/contexts/TenantContext';
import {
  isFeatureEnabled,
  getFeatureConfig,
  hasReachedLimit,
  getRemainingLimit,
  isIntegrationEnabled,
  getIntegrationConfig,
  isNotificationEnabled,
  getTenantTheme,
  getTenantBranding,
} from '@/react-app/utils/tenantSettings';

export function useTenantFeatures() {
  const { currentTenant } = useTenant();

  return {
    // Feature flags
    isFeatureEnabled: (feature: string) => isFeatureEnabled(currentTenant, feature),
    getFeatureConfig: (feature: string) => getFeatureConfig(currentTenant, feature),

    // Limits
    hasReachedLimit: (
      limitType: keyof typeof currentTenant?.settings.limits,
      currentCount: number
    ) => hasReachedLimit(currentTenant, limitType, currentCount),
    getRemainingLimit: (
      limitType: keyof typeof currentTenant?.settings.limits,
      currentCount: number
    ) => getRemainingLimit(currentTenant, limitType, currentCount),

    // Integrations
    isIntegrationEnabled: (integrationName: string) =>
      isIntegrationEnabled(currentTenant, integrationName),
    getIntegrationConfig: (integrationName: string) =>
      getIntegrationConfig(currentTenant, integrationName),

    // Notifications
    isNotificationEnabled: (type: 'email' | 'sms' | 'push') =>
      isNotificationEnabled(currentTenant, type),

    // Theme & Branding
    theme: getTenantTheme(currentTenant),
    branding: getTenantBranding(currentTenant),

    // Direct access
    tenant: currentTenant,
    settings: currentTenant?.settings,
  };
}



