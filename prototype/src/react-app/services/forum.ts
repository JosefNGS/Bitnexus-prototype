// Forum Service

import { apiClient } from './api';
import { API_ENDPOINTS } from '@/react-app/constants';
import type { Forum, ForumThread, ForumPost, ForumTag } from '@/react-app/types';

export interface ForumFilters extends Record<string, unknown> {
  allianceId?: string; // Filter by alliance
  forumId?: string; // Filter by forum
  tag?: string; // Filter by tag
  authorId?: string; // Filter by author
  category?: string; // Filter by category
  sort?: 'recent' | 'popular' | 'exhorts' | 'replies';
  page?: number;
  perPage?: number;
}

export interface ForumSearchParams extends Record<string, unknown> {
  query: string;
  allianceId?: string;
  forumId?: string;
  tag?: string;
  page?: number;
  perPage?: number;
}

export const forumService = {
  // Get all forums
  async getForums(): Promise<Forum[]> {
    const response = await apiClient.get<{ forums: Forum[] }>(API_ENDPOINTS.FORUM_LIST);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.forums || [];
  },

  // Get forum by ID
  async getForumById(id: string): Promise<Forum> {
    const endpoint = API_ENDPOINTS.FORUM_DETAIL.replace(':id', id);
    const response = await apiClient.get<Forum>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Get all threads with filters
  async getThreads(filters?: ForumFilters): Promise<ForumThread[]> {
    const response = await apiClient.get<{ threads: ForumThread[] }>(
      API_ENDPOINTS.FORUM_THREADS,
      filters
    );

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.threads || [];
  },

  // Get thread by ID
  async getThreadById(id: string): Promise<ForumThread> {
    const endpoint = API_ENDPOINTS.FORUM_THREAD_DETAIL.replace(':id', id);
    const response = await apiClient.get<ForumThread>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Create thread
  async createThread(data: {
    forumId: string;
    allianceId?: string;
    title: string;
    content: string;
    tags?: string[];
    category?: string;
  }): Promise<ForumThread> {
    const response = await apiClient.post<ForumThread>(API_ENDPOINTS.FORUM_THREAD_CREATE, data);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Update thread
  async updateThread(id: string, data: Partial<{
    title: string;
    content: string;
    tags: string[];
    category: string;
  }>): Promise<ForumThread> {
    const endpoint = API_ENDPOINTS.FORUM_THREAD_UPDATE.replace(':id', id);
    const response = await apiClient.put<ForumThread>(endpoint, data);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Delete thread
  async deleteThread(id: string): Promise<void> {
    const endpoint = API_ENDPOINTS.FORUM_THREAD_DELETE.replace(':id', id);
    const response = await apiClient.delete(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }
  },

  // Pin thread (Team Leader/Moderator only)
  async pinThread(id: string): Promise<ForumThread> {
    const endpoint = API_ENDPOINTS.FORUM_THREAD_PIN.replace(':id', id);
    const response = await apiClient.post<ForumThread>(endpoint, {});

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Lock thread (Team Leader/Moderator only)
  async lockThread(id: string): Promise<ForumThread> {
    const endpoint = API_ENDPOINTS.FORUM_THREAD_LOCK.replace(':id', id);
    const response = await apiClient.post<ForumThread>(endpoint, {});

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Get posts for thread
  async getPosts(threadId: string): Promise<ForumPost[]> {
    const endpoint = API_ENDPOINTS.FORUM_POSTS.replace(':id', threadId);
    const response = await apiClient.get<{ posts: ForumPost[] }>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.posts || [];
  },

  // Create post (reply)
  async createPost(threadId: string, data: {
    content: string;
    parentPostId?: string; // For nested replies
  }): Promise<ForumPost> {
    const endpoint = API_ENDPOINTS.FORUM_POST_CREATE.replace(':id', threadId);
    const response = await apiClient.post<ForumPost>(endpoint, data);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Update post
  async updatePost(id: string, content: string): Promise<ForumPost> {
    const endpoint = API_ENDPOINTS.FORUM_POST_UPDATE.replace(':id', id);
    const response = await apiClient.put<ForumPost>(endpoint, { content });

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Delete post
  async deletePost(id: string): Promise<void> {
    const endpoint = API_ENDPOINTS.FORUM_POST_DELETE.replace(':id', id);
    const response = await apiClient.delete(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }
  },

  // Exhort (like) thread or post
  async exhort(targetType: 'thread' | 'post', targetId: string): Promise<void> {
    const response = await apiClient.post(API_ENDPOINTS.FORUM_EXHORT, {
      targetType,
      targetId,
    });

    if (response.error) {
      throw new Error(response.error);
    }
  },

  // Remove exhort
  async removeExhort(exhortId: string): Promise<void> {
    const endpoint = API_ENDPOINTS.FORUM_EXHORT_REMOVE.replace(':id', exhortId);
    const response = await apiClient.delete(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }
  },

  // Get all tags
  async getTags(): Promise<ForumTag[]> {
    const response = await apiClient.get<{ tags: ForumTag[] }>(API_ENDPOINTS.FORUM_TAGS);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.tags || [];
  },

  // Search forum
  async search(params: ForumSearchParams): Promise<{
    threads: ForumThread[];
    posts: ForumPost[];
    total: number;
  }> {
    const response = await apiClient.get<{
      threads: ForumThread[];
      posts: ForumPost[];
      total: number;
    }>(API_ENDPOINTS.FORUM_SEARCH, params);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },
};

