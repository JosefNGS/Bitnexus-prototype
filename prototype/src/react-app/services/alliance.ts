// Alliance Service

import { apiClient } from './api';
import { API_ENDPOINTS } from '@/react-app/constants';
import type { AllianceData, AllianceMember } from '@/react-app/types';

export const allianceService = {
  // Get alliance data
  async getAllianceData(): Promise<AllianceData> {
    const response = await apiClient.get<AllianceData>(API_ENDPOINTS.ALLIANCE_DATA);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Get alliance members
  async getMembers(): Promise<AllianceMember[]> {
    const response = await apiClient.get<{ members: AllianceMember[] }>(
      API_ENDPOINTS.ALLIANCE_MEMBERS
    );

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.members;
  },
};

