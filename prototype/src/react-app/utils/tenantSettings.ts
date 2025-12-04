// Tenant Settings Utilities - Feature flags and settings management

import { Tenant, TenantSettings } from '@/react-app/types';

/**
 * Check if a feature is enabled for a tenant
 */
export function isFeatureEnabled(tenant: Tenant | null, feature: string): boolean {
  if (!tenant) return false;

  // Check feature flags
  if (tenant.settings.featureFlags?.[feature]) {
    const flag = tenant.settings.featureFlags[feature];
    if (typeof flag === 'boolean') {
      return flag;
    }
    if (typeof flag === 'object' && flag.enabled !== undefined) {
      return flag.enabled;
    }
  }

  // Check features array (legacy support)
  if (tenant.settings.features?.includes(feature)) {
    return true;
  }

  return false;
}

/**
 * Get feature configuration for a tenant
 */
export function getFeatureConfig(
  tenant: Tenant | null,
  feature: string
): Record<string, unknown> | null {
  if (!tenant) return null;

  const flag = tenant.settings.featureFlags?.[feature];
  if (typeof flag === 'object' && flag.config) {
    return flag.config;
  }

  return null;
}

/**
 * Check if tenant has reached a limit
 */
export function hasReachedLimit(
  tenant: Tenant | null,
  limitType: keyof TenantSettings['limits'],
  currentCount: number
): boolean {
  if (!tenant) return true;

  const limit = tenant.settings.limits[limitType];
  if (limit === undefined || limit === null) {
    return false; // No limit set
  }

  return currentCount >= limit;
}

/**
 * Get remaining limit for a tenant
 */
export function getRemainingLimit(
  tenant: Tenant | null,
  limitType: keyof TenantSettings['limits'],
  currentCount: number
): number | null {
  if (!tenant) return null;

  const limit = tenant.settings.limits[limitType];
  if (limit === undefined || limit === null) {
    return null; // No limit set
  }

  return Math.max(0, limit - currentCount);
}

/**
 * Check if integration is enabled for tenant
 */
export function isIntegrationEnabled(
  tenant: Tenant | null,
  integrationName: string
): boolean {
  if (!tenant) return false;
  return tenant.settings.integrations?.[integrationName]?.enabled ?? false;
}

/**
 * Get integration configuration
 */
export function getIntegrationConfig(
  tenant: Tenant | null,
  integrationName: string
): Record<string, unknown> | null {
  if (!tenant) return null;
  return tenant.settings.integrations?.[integrationName]?.config ?? null;
}

/**
 * Check if notification type is enabled
 */
export function isNotificationEnabled(
  tenant: Tenant | null,
  type: 'email' | 'sms' | 'push'
): boolean {
  if (!tenant) return false;
  return tenant.settings.notifications?.[type] ?? false;
}

/**
 * Get tenant theme
 */
export function getTenantTheme(tenant: Tenant | null): string {
  return tenant?.settings.theme || 'default';
}

/**
 * Get tenant branding colors
 */
export function getTenantBranding(tenant: Tenant | null): {
  primaryColor?: string;
  secondaryColor?: string;
  logo?: string;
} {
  return tenant?.settings.branding || {};
}



