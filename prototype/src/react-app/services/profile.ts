// Profile Service

import { apiClient } from './api';
import { API_ENDPOINTS } from '@/react-app/constants';
import { UserProfile, ActivityLog } from '@/react-app/types';

export const profileService = {
  /**
   * Get current user's profile
   */
  async getProfile(): Promise<{ user: any; profile: UserProfile }> {
    const response = await apiClient.get<{ user: any; profile: UserProfile }>(
      '/profile'
    );
    return response.data;
  },

  /**
   * Update user profile
   */
  async updateProfile(profileData: Partial<UserProfile>): Promise<{ user: any; profile: UserProfile }> {
    const response = await apiClient.put<{ user: any; profile: UserProfile }>(
      '/profile',
      profileData
    );
    return response.data;
  },

  /**
   * Get user activity log
   */
  async getActivityLog(limit = 100, offset = 0): Promise<{
    activities: ActivityLog[];
    total: number;
    limit: number;
    offset: number;
  }> {
    const response = await apiClient.get<{
      activities: ActivityLog[];
      total: number;
      limit: number;
      offset: number;
    }>('/profile/activity', { limit, offset });
    return response.data;
  },
};

