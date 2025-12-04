// Tenant Service for Multi-Tenant Management

import { apiClient } from './api';
import { API_ENDPOINTS } from '@/react-app/constants';
import { Tenant, TenantSettings } from '@/react-app/types';

export interface CreateTenantInput {
  name: string;
  slug: string;
  domain?: string;
  settings?: Partial<TenantSettings>;
}

export interface UpdateTenantInput {
  name?: string;
  slug?: string;
  domain?: string;
  settings?: Partial<TenantSettings>;
}

export interface TenantListResponse {
  tenants: Tenant[];
}

export interface TenantResponse {
  tenant: Tenant;
}

class TenantService {
  /**
   * Get current tenant
   */
  async getCurrent(): Promise<Tenant> {
    const response = await apiClient.get<TenantResponse>(API_ENDPOINTS.TENANT_CURRENT);
    if (!response.data?.tenant) {
      throw new Error('No current tenant found');
    }
    return response.data.tenant;
  }

  /**
   * Get all available tenants for current user
   */
  async list(): Promise<Tenant[]> {
    const response = await apiClient.get<TenantListResponse>(API_ENDPOINTS.TENANT_LIST);
    return response.data?.tenants || [];
  }

  /**
   * Get tenant by ID
   */
  async getById(tenantId: string): Promise<Tenant> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.TENANT_DETAIL, { id: tenantId });
    const response = await apiClient.get<TenantResponse>(endpoint);
    if (!response.data?.tenant) {
      throw new Error('Tenant not found');
    }
    return response.data.tenant;
  }

  /**
   * Switch to a different tenant
   */
  async switch(tenantId: string): Promise<Tenant> {
    const response = await apiClient.post<TenantResponse>(API_ENDPOINTS.TENANT_SWITCH, {
      tenantId,
    });
    if (!response.data?.tenant) {
      throw new Error('Failed to switch tenant');
    }
    return response.data.tenant;
  }

  /**
   * Create a new tenant (Admin/Super Admin only)
   */
  async create(input: CreateTenantInput): Promise<Tenant> {
    const response = await apiClient.post<TenantResponse>(API_ENDPOINTS.TENANT_CREATE, input);
    if (!response.data?.tenant) {
      throw new Error('Failed to create tenant');
    }
    return response.data.tenant;
  }

  /**
   * Update tenant (Admin/Super Admin only)
   */
  async update(tenantId: string, input: UpdateTenantInput): Promise<Tenant> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.TENANT_UPDATE, { id: tenantId });
    const response = await apiClient.put<TenantResponse>(endpoint, input);
    if (!response.data?.tenant) {
      throw new Error('Failed to update tenant');
    }
    return response.data.tenant;
  }

  /**
   * Delete tenant (Super Admin only)
   */
  async delete(tenantId: string): Promise<void> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.TENANT_DELETE, { id: tenantId });
    await apiClient.delete(endpoint);
  }

  /**
   * Update tenant settings (Admin/Super Admin only)
   */
  async updateSettings(tenantId: string, settings: Partial<TenantSettings>): Promise<Tenant> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.TENANT_SETTINGS, { id: tenantId });
    const response = await apiClient.put<TenantResponse>(endpoint, { settings });
    if (!response.data?.tenant) {
      throw new Error('Failed to update tenant settings');
    }
    return response.data.tenant;
  }

  /**
   * Check if user has access to tenant
   */
  async checkAccess(tenantId: string): Promise<boolean> {
    try {
      const tenants = await this.list();
      return tenants.some((t) => t.id === tenantId);
    } catch {
      return false;
    }
  }
}

export const tenantService = new TenantService();



