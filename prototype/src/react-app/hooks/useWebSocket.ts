// Custom hook for WebSocket connections

import { useEffect, useRef } from 'react';
import { wsService } from '@/react-app/services/websocket';
import { useAuth } from '@/react-app/services/auth';
import { STORAGE_KEYS } from '@/react-app/constants';

interface UseWebSocketOptions {
  channel: 'arena' | 'alliance' | 'messages' | 'notifications';
  topic?: string;
  onMessage?: (payload: unknown) => void;
  onError?: (error: unknown) => void;
  enabled?: boolean;
}

export function useWebSocket(options: UseWebSocketOptions) {
  const { channel, topic, onMessage, onError, enabled = true } = options;
  const { user } = useAuth();
  const callbacksRef = useRef({ onMessage, onError });

  // Update callbacks ref when they change
  useEffect(() => {
    callbacksRef.current = { onMessage, onError };
  }, [onMessage, onError]);

  useEffect(() => {
    if (!enabled || !user) return;

    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (!token) return;

    // Connect if not already connected
    wsService.connect(token);

    // Join channel
    let channelInstance: any = null;

    if (channel === 'arena') {
      channelInstance = wsService.joinArena({
        onMessage: (payload) => callbacksRef.current.onMessage?.(payload),
        onError: (error) => callbacksRef.current.onError?.(error),
      });
    } else if (channel === 'alliance') {
      channelInstance = wsService.joinAlliance({
        onMessage: (payload) => callbacksRef.current.onMessage?.(payload),
        onError: (error) => callbacksRef.current.onError?.(error),
      });
    } else if (channel === 'messages' && user.id) {
      channelInstance = wsService.joinMessages(user.id, {
        onMessage: (payload) => callbacksRef.current.onMessage?.(payload),
        onError: (error) => callbacksRef.current.onError?.(error),
      });
    } else if (channel === 'notifications' && user.id) {
      channelInstance = wsService.joinNotifications(user.id, {
        onMessage: (payload) => callbacksRef.current.onMessage?.(payload),
        onError: (error) => callbacksRef.current.onError?.(error),
      });
    }

    // Cleanup on unmount
    return () => {
      if (channelInstance) {
        wsService.leaveChannel(channel);
      }
    };
  }, [channel, topic, enabled, user]);

  return {
    connected: true, // TODO: Track actual connection state
    disconnect: () => wsService.leaveChannel(channel),
  };
}



