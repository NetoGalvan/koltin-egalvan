import { useEffect } from 'react';
import echo from '@/services/echo';
import type { Message } from '@/types';

/**
 * Custom hook for subscribing to direct conversation messages via WebSocket
 * Automatically connects and disconnects from conversation
 */
export const useDirectMessages = (
  conversationId: number | null,
  onMessage: (message: Message) => void
) => {
  useEffect(() => {
    if (!conversationId) return;

    const channel = echo.channel(`conversation.${conversationId}`);

    channel.listen('.message.sent', (event: { message: Message }) => {
      onMessage(event.message);
    });

    return () => {
      echo.leave(`conversation.${conversationId}`);
    };
  }, [conversationId, onMessage]);
};