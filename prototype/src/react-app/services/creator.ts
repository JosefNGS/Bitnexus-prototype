// Creator Command Service

import { apiClient } from './api';
import { API_ENDPOINTS } from '@/react-app/constants';
import type { GeneratedContent } from '@/react-app/types';

export interface GenerateContentRequest {
  productId: string;
  contentType: 'text' | 'image' | 'video';
  channel: string;
  tone?: string;
  length?: string;
  audience?: string;
}

export const creatorService = {
  // Generate content
  async generateContent(request: GenerateContentRequest): Promise<GeneratedContent> {
    const response = await apiClient.post<GeneratedContent>(
      API_ENDPOINTS.CREATOR_GENERATE,
      request
    );

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Get generation history
  async getHistory(): Promise<GeneratedContent[]> {
    const response = await apiClient.get<{ content: GeneratedContent[] }>(
      API_ENDPOINTS.CREATOR_HISTORY
    );

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.content;
  },
};



