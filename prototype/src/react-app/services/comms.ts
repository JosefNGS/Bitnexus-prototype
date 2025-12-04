// Secure Comms Service

import { apiClient } from './api';
import { API_ENDPOINTS } from '@/react-app/constants';
import type { Conversation, Message } from '@/react-app/types';

export const commsService = {
  // Get all conversations
  async getConversations(): Promise<Conversation[]> {
    const response = await apiClient.get<{ conversations: Conversation[] }>(
      API_ENDPOINTS.MESSAGES_CONVERSATIONS
    );

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.conversations;
  },

  // Get conversation by ID
  async getConversation(conversationId: string): Promise<Conversation> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.MESSAGES_CONVERSATION, { id: conversationId });
    const response = await apiClient.get<Conversation>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Get messages for conversation
  async getMessages(conversationId: string): Promise<Message[]> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.MESSAGES_CONVERSATION, { id: conversationId });
    const response = await apiClient.get<{ messages: Message[] }>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.messages;
  },

  // Send message
  async sendMessage(conversationId: string, content: string, type: 'text' | 'image' | 'file' = 'text'): Promise<Message> {
    const response = await apiClient.post<Message>(API_ENDPOINTS.MESSAGES_SEND, {
      conversationId,
      content,
      type,
    });

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Create or get conversation with user
  async getOrCreateConversation(userId: string): Promise<Conversation> {
    const response = await apiClient.post<Conversation>(API_ENDPOINTS.MESSAGES_CONVERSATIONS, {
      participantId: userId,
    });

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },
};



