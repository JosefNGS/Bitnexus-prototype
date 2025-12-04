// Forum Service

import { apiClient } from './api';
import { API_ENDPOINTS } from '@/react-app/constants';
import type { ForumThread, ForumPost } from '@/react-app/types';

export interface ForumFilters {
  tag?: string;
  sort?: 'recent' | 'popular' | 'exhorts';
  page?: number;
  perPage?: number;
}

export const forumService = {
  // Get all threads
  async getThreads(filters?: ForumFilters): Promise<ForumThread[]> {
    const response = await apiClient.get<{ threads: ForumThread[] }>(
      API_ENDPOINTS.FORUM_THREADS,
      filters
    );

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.threads;
  },

  // Get thread by ID
  async getThreadById(id: string): Promise<ForumThread> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.FORUM_THREAD_DETAIL, { id });
    const response = await apiClient.get<ForumThread>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Create thread
  async createThread(data: { title: string; content: string; tags: string[] }): Promise<ForumThread> {
    const response = await apiClient.post<ForumThread>(API_ENDPOINTS.FORUM_THREADS, data);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Get posts for thread
  async getPosts(threadId: string): Promise<ForumPost[]> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.FORUM_POSTS, { id: threadId });
    const response = await apiClient.get<{ posts: ForumPost[] }>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.posts;
  },

  // Create post
  async createPost(threadId: string, content: string): Promise<ForumPost> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.FORUM_POSTS, { id: threadId });
    const response = await apiClient.post<ForumPost>(endpoint, { content });

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Exhort (like) thread or post
  async exhort(threadId: string, postId?: string): Promise<void> {
    const endpoint = postId
      ? apiClient.replaceParams(API_ENDPOINTS.FORUM_POSTS, { id: threadId }) + `/${postId}/exhort`
      : apiClient.replaceParams(API_ENDPOINTS.FORUM_THREAD_DETAIL, { id: threadId }) + '/exhort';
    
    const response = await apiClient.post(endpoint, {});

    if (response.error) {
      throw new Error(response.error);
    }
  },
};

