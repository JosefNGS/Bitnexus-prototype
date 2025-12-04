// Tenant Context for Multi-Tenant Support

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Tenant } from '@/react-app/types';
import { apiClient } from '@/react-app/services/api';
import { API_ENDPOINTS, STORAGE_KEYS } from '@/react-app/constants';

interface TenantContextType {
  currentTenant: Tenant | null;
  availableTenants: Tenant[];
  switchTenant: (tenantId: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

const TenantContext = createContext<TenantContextType | undefined>(undefined);

export function TenantProvider({ children }: { children: ReactNode }) {
  const [currentTenant, setCurrentTenant] = useState<Tenant | null>(null);
  const [availableTenants, setAvailableTenants] = useState<Tenant[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load current tenant and available tenants on mount
  useEffect(() => {
    const loadTenants = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Get current tenant
        const currentResponse = await apiClient.get<{ tenant: Tenant }>(
          API_ENDPOINTS.TENANT_CURRENT
        );
        
        if (currentResponse.data) {
          const tenant = currentResponse.data.tenant;
          setCurrentTenant(tenant);
          localStorage.setItem(STORAGE_KEYS.TENANT_ID, tenant.id);
        }

        // Get available tenants
        const listResponse = await apiClient.get<{ tenants: Tenant[] }>(
          API_ENDPOINTS.TENANT_LIST
        );
        
        if (listResponse.data) {
          setAvailableTenants(listResponse.data.tenants);
        }
      } catch (err) {
        console.error('Failed to load tenants:', err);
        setError(err instanceof Error ? err.message : 'Failed to load tenants');
      } finally {
        setIsLoading(false);
      }
    };

    loadTenants();
  }, []);

  const switchTenant = async (tenantId: string) => {
    try {
      setIsLoading(true);
      setError(null);

      // Validate user has access to tenant
      const hasAccess = availableTenants.some(t => t.id === tenantId);
      if (!hasAccess) {
        throw new Error('Access denied to this tenant');
      }

      // Switch tenant via API
      const response = await apiClient.post<{ tenant: Tenant }>(
        API_ENDPOINTS.TENANT_SWITCH,
        { tenantId }
      );

      if (response.data) {
        const tenant = response.data.tenant;
        setCurrentTenant(tenant);
        localStorage.setItem(STORAGE_KEYS.TENANT_ID, tenant.id);

        // Clear cached data and reload page to refresh all data
        // In a more sophisticated implementation, we'd clear React Query cache
        window.location.reload();
      } else {
        throw new Error('Failed to switch tenant');
      }
    } catch (err) {
      console.error('Failed to switch tenant:', err);
      setError(err instanceof Error ? err.message : 'Failed to switch tenant');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <TenantContext.Provider
      value={{
        currentTenant,
        availableTenants,
        switchTenant,
        isLoading,
        error,
      }}
    >
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant() {
  const context = useContext(TenantContext);
  if (context === undefined) {
    throw new Error('useTenant must be used within a TenantProvider');
  }
  return context;
}

