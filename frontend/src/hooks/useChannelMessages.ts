import { useEffect } from 'react';
import echo from '@/services/echo';
import type { Message } from '@/types';

/**
 * Custom hook for subscribing to channel messages via WebSocket
 * Automatically connects and disconnects from channel
 */
export const useChannelMessages = (
  channelId: number | null,
  onMessage: (message: Message) => void
) => {
  useEffect(() => {
    if (!channelId) return;

    const channel = echo.channel(`channel.${channelId}`);

    channel.listen('.message.sent', (event: { message: Message }) => {
      onMessage(event.message);
    });

    return () => {
      echo.leave(`channel.${channelId}`);
    };
  }, [channelId, onMessage]);
};