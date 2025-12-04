// WebSocket Service for Phoenix Channels

import { WS_CHANNELS, STORAGE_KEYS } from '@/react-app/constants';

// Note: This requires phoenix npm package
// Install: npm install phoenix
// For now, using a simplified interface that can be implemented with phoenix later

interface SocketConfig {
  url: string;
  params?: Record<string, string>;
  reconnectAfterMs?: number;
}

interface ChannelCallbacks {
  onMessage?: (payload: unknown) => void;
  onError?: (error: unknown) => void;
  onJoin?: () => void;
  onLeave?: () => void;
}

class WebSocketService {
  private socket: any = null; // Will be Phoenix.Socket when phoenix package is added
  private channels: Map<string, any> = new Map();
  private wsUrl: string;

  constructor() {
    const wsBaseUrl = import.meta.env.VITE_WS_URL || 'ws://localhost:4000';
    this.wsUrl = `${wsBaseUrl}/socket`;
  }

  connect(token?: string) {
    const params: Record<string, string> = {};
    
    if (token) {
      params.token = token;
    } else {
      const storedToken = localStorage.getItem(STORAGE_KEYS.TOKEN);
      if (storedToken) {
        params.token = storedToken;
      }
    }

    // TODO: Implement with Phoenix Socket
    // import { Socket } from 'phoenix';
    // this.socket = new Socket(this.wsUrl, { params });
    // this.socket.connect();

    console.log('WebSocket connection initiated', { url: this.wsUrl, params });
  }

  joinChannel(channelName: string, topic: string, callbacks: ChannelCallbacks) {
    if (!this.socket) {
      console.warn('Socket not connected. Call connect() first.');
      return null;
    }

    // TODO: Implement with Phoenix Channel
    // const channel = this.socket.channel(topic, {});
    // 
    // channel.on('message', (payload) => {
    //   callbacks.onMessage?.(payload);
    // });
    // 
    // channel.onError((error) => {
    //   callbacks.onError?.(error);
    // });
    // 
    // channel.join()
    //   .receive('ok', () => {
    //     console.log(`Joined ${topic}`);
    //     callbacks.onJoin?.();
    //   })
    //   .receive('error', (error) => {
    //     console.error(`Failed to join ${topic}:`, error);
    //     callbacks.onError?.(error);
    //   });
    // 
    // this.channels.set(channelName, channel);
    // return channel;

    console.log('Channel join requested', { channelName, topic });
    return null;
  }

  leaveChannel(channelName: string) {
    const channel = this.channels.get(channelName);
    if (channel) {
      // channel.leave();
      this.channels.delete(channelName);
    }
  }

  disconnect() {
    this.channels.forEach((channel) => {
      // channel.leave();
    });
    this.channels.clear();
    
    if (this.socket) {
      // this.socket.disconnect();
      this.socket = null;
    }
  }

  // Helper methods for specific channels
  joinArena(callbacks: ChannelCallbacks) {
    return this.joinChannel('arena', WS_CHANNELS.ARENA, callbacks);
  }

  joinAlliance(callbacks: ChannelCallbacks) {
    return this.joinChannel('alliance', WS_CHANNELS.ALLIANCE, callbacks);
  }

  joinMessages(userId: string, callbacks: ChannelCallbacks) {
    return this.joinChannel('messages', `${WS_CHANNELS.MESSAGES}:${userId}`, callbacks);
  }

  joinNotifications(userId: string, callbacks: ChannelCallbacks) {
    return this.joinChannel('notifications', `${WS_CHANNELS.NOTIFICATIONS}:${userId}`, callbacks);
  }
}

export const wsService = new WebSocketService();



