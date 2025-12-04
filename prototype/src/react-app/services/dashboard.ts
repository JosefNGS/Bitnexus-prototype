// Dashboard Service

import { apiClient } from './api';
import { API_ENDPOINTS } from '@/react-app/constants';
import type { DashboardData } from '@/react-app/types';

export const dashboardService = {
  // Get dashboard data
  async getDashboardData(): Promise<DashboardData> {
    const response = await apiClient.get<DashboardData>(API_ENDPOINTS.DASHBOARD_DATA);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },
};



