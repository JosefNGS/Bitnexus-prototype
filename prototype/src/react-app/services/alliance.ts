// Alliance Service

import { apiClient } from './api';
import { API_ENDPOINTS } from '@/react-app/constants';
import type { Alliance, AllianceData, AllianceMember, AllianceMetrics } from '@/react-app/types';

export const allianceService = {
  // Get all alliances (user can be member of multiple)
  async getAll(): Promise<Alliance[]> {
    const response = await apiClient.get<{ alliances: Alliance[] }>(API_ENDPOINTS.ALLIANCE_LIST);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.alliances || [];
  },

  // Get alliance by ID
  async getById(id: string): Promise<Alliance> {
    const endpoint = API_ENDPOINTS.ALLIANCE_DETAIL.replace(':id', id);
    const response = await apiClient.get<Alliance>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Create new alliance (Team Leaders only)
  async create(data: {
    name: string;
    description: string;
    productId: string;
    productIds?: string[];
  }): Promise<Alliance> {
    const response = await apiClient.post<Alliance>(API_ENDPOINTS.ALLIANCE_CREATE, data);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Update alliance (Team Leader only)
  async update(id: string, data: Partial<{
    name: string;
    description: string;
    productIds: string[];
    status: 'active' | 'recruiting' | 'disbanded';
  }>): Promise<Alliance> {
    const endpoint = API_ENDPOINTS.ALLIANCE_UPDATE.replace(':id', id);
    const response = await apiClient.put<Alliance>(endpoint, data);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Delete alliance (Team Leader only)
  async delete(id: string): Promise<void> {
    const endpoint = API_ENDPOINTS.ALLIANCE_DELETE.replace(':id', id);
    const response = await apiClient.delete(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }
  },

  // Join alliance
  async join(id: string): Promise<AllianceMember> {
    const endpoint = API_ENDPOINTS.ALLIANCE_JOIN.replace(':id', id);
    const response = await apiClient.post<{ member: AllianceMember }>(endpoint, {});

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.member;
  },

  // Leave alliance
  async leave(id: string): Promise<void> {
    const endpoint = API_ENDPOINTS.ALLIANCE_LEAVE.replace(':id', id);
    const response = await apiClient.post(endpoint, {});

    if (response.error) {
      throw new Error(response.error);
    }
  },

  // Get alliance members
  async getMembers(allianceId: string): Promise<AllianceMember[]> {
    const endpoint = API_ENDPOINTS.ALLIANCE_MEMBERS.replace(':id', allianceId);
    const response = await apiClient.get<{ members: AllianceMember[] }>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.members || [];
  },

  // Add member to alliance (Team Leader only)
  async addMember(allianceId: string, userId: string): Promise<AllianceMember> {
    const endpoint = API_ENDPOINTS.ALLIANCE_MEMBER_ADD.replace(':id', allianceId);
    const response = await apiClient.post<{ member: AllianceMember }>(endpoint, { userId });

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.member;
  },

  // Remove member from alliance (Team Leader only)
  async removeMember(allianceId: string, memberId: string): Promise<void> {
    const endpoint = API_ENDPOINTS.ALLIANCE_MEMBER_REMOVE
      .replace(':id', allianceId)
      .replace(':memberId', memberId);
    const response = await apiClient.delete(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }
  },

  // Get alliance metrics
  async getMetrics(allianceId: string): Promise<AllianceMetrics> {
    const endpoint = API_ENDPOINTS.ALLIANCE_METRICS.replace(':id', allianceId);
    const response = await apiClient.get<AllianceMetrics>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Legacy: Get user's primary alliance data
  async getAllianceData(): Promise<AllianceData> {
    const response = await apiClient.get<AllianceData>(API_ENDPOINTS.ALLIANCE_DATA);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },
};

