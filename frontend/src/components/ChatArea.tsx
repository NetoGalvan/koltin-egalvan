import React, { useState, useEffect, useRef } from 'react';
import type { ActiveChat } from '@/pages/DashboardPage';
import type { Message, User } from '@/types';
import api from '@/services/api';
import { useChannelMessages, useDirectMessages } from '@/hooks';
import MessageItem from '@/components/MessageItem';
import MessageInput from '@/components/MessageInput';
import ThreadView from '@/components/ThreadView';

interface ChatAreaProps {
  activeChat: ActiveChat;
  currentUser: User;
}

const ChatArea: React.FC<ChatAreaProps> = ({ activeChat, currentUser }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeThread, setActiveThread] = useState<Message | null>(null);
  const [conversationId, setConversationId] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Fetch messages when active chat changes
  useEffect(() => {
    fetchMessages();
  }, [activeChat]);

  // Subscribe to real-time messages using custom hooks
  // For channels
  useChannelMessages(
    activeChat.type === 'channel' ? activeChat.id : null,
    (newMessage) => {
      setMessages((prev) => {
        // Prevent duplicates - check if message already exists by ID
        const exists = prev.some(msg => msg.id === newMessage.id);
        if (exists) {
          return prev; // Message already in list, don't add again
        }
        return [...prev, newMessage];
      });
    }
  );

  // For direct messages - use conversation ID
  useDirectMessages(
    activeChat.type === 'direct' ? conversationId : null,
    (newMessage) => {
      setMessages((prev) => {
        // Prevent duplicates - check if message already exists by ID
        const exists = prev.some(msg => msg.id === newMessage.id);
        if (exists) {
          return prev; // Message already in list, don't add again
        }
        return [...prev, newMessage];
      });
    }
  );

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchMessages = async () => {
    setLoading(true);
    setConversationId(null); // Reset conversation ID
    try {
      let response;
      if (activeChat.type === 'channel') {
        response = await api.get<{ messages: Message[] }>(`/channels/${activeChat.id}/messages`);
      } else {
        response = await api.get<{ messages: Message[] }>(`/users/${activeChat.id}/messages`);

        // Extract conversation_id from first message for WebSocket subscription
        if (response.messages.length > 0 && response.messages[0].direct_conversation_id) {
          setConversationId(response.messages[0].direct_conversation_id);
        }
      }
      setMessages(response.messages.reverse());
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (content: string, parentId?: number) => {
    try {
      if (activeChat.type === 'channel') {
        const response = await api.post<{ message: Message }>(
          `/channels/${activeChat.id}/messages`,
          { content, parent_message_id: parentId }
        );
        if (!parentId) {
          // Add message optimistically for instant feedback
          // Duplicate check in broadcast listener prevents double-add
          setMessages((prev) => {
            const exists = prev.some(msg => msg.id === response.message.id);
            return exists ? prev : [...prev, response.message];
          });
        }
      } else {
        const response = await api.post<{ message: Message }>(
          `/users/${activeChat.id}/messages`,
          { content, parent_message_id: parentId }
        );

        // Save conversation_id from first message for WebSocket subscription
        if (response.message.direct_conversation_id && !conversationId) {
          setConversationId(response.message.direct_conversation_id);
        }

        if (!parentId) {
          // Add message optimistically for instant feedback
          // Duplicate check in broadcast listener prevents double-add
          setMessages((prev) => {
            const exists = prev.some(msg => msg.id === response.message.id);
            return exists ? prev : [...prev, response.message];
          });
        }
      }
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  const handleOpenThread = (message: Message) => {
    setActiveThread(message);
  };

  const handleCloseThread = () => {
    setActiveThread(null);
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-gray-500">Loading messages...</div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-gray-200 bg-white">
          <h2 className="text-xl font-semibold text-gray-900">{activeChat.name}</h2>
          {activeChat.type === 'channel' && activeChat.data && 'description' in activeChat.data && (
            <p className="text-sm text-gray-500 mt-1">{activeChat.data.description}</p>
          )}
        </div>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <MessageItem
              key={message.id}
              message={message}
              currentUser={currentUser}
              onOpenThread={handleOpenThread}
            />
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <MessageInput onSendMessage={handleSendMessage} placeholder={`Message ${activeChat.name}`} />
      </div>

      {/* Thread Sidebar */}
      {activeThread && (
        <ThreadView
          parentMessage={activeThread}
          currentUser={currentUser}
          onClose={handleCloseThread}
          onSendReply={handleSendMessage}
        />
      )}
    </div>
  );
};

export default ChatArea;