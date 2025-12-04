// Arena Service

import { apiClient } from './api';
import { API_ENDPOINTS } from '@/react-app/constants';
import type { ArenaData, LeaderboardEntry } from '@/react-app/types';

export interface LeaderboardFilters extends Record<string, unknown> {
  metric?: 'earnings' | 'volume' | 'growth' | 'streaks';
  timeframe?: 'daily' | 'weekly' | 'monthly' | 'all-time';
  limit?: number;
}

export const arenaService = {
  // Get arena data
  async getArenaData(): Promise<ArenaData> {
    const response = await apiClient.get<ArenaData>(API_ENDPOINTS.ARENA_DATA);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Get leaderboard
  async getLeaderboard(filters?: LeaderboardFilters): Promise<LeaderboardEntry[]> {
    const response = await apiClient.get<{ entries: LeaderboardEntry[] }>(
      API_ENDPOINTS.ARENA_LEADERBOARD,
      filters
    );

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.entries;
  },
};

