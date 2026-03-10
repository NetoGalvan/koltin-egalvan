import React, { useState, useEffect } from 'react';
import type { Message, User } from '@/types';
import api from '@/services/api';
import MessageItem from '@/components/MessageItem';
import MessageInput from '@/components/MessageInput';

interface ThreadViewProps {
  parentMessage: Message;
  currentUser: User;
  onClose: () => void;
  onSendReply: (content: string, parentId: number) => void;
}

const ThreadView: React.FC<ThreadViewProps> = ({
  parentMessage,
  currentUser,
  onClose,
  onSendReply,
}) => {
  const [replies, setReplies] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchThreadReplies();
  }, [parentMessage]);

  const fetchThreadReplies = async () => {
    setLoading(true);
    try {
      const response = await api.get<{ parent_message: Message; replies: Message[] }>(
        `/messages/${parentMessage.id}/thread`
      );
      setReplies(response.replies.reverse());
    } catch (error) {
      console.error('Failed to fetch thread replies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendReply = (content: string) => {
    onSendReply(content, parentMessage.id);
    // Optimistically add reply to list
    setTimeout(fetchThreadReplies, 500);
  };

  return (
    <div className="w-96 border-l border-gray-200 bg-white flex flex-col h-full">
      {/* Thread Header */}
      <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Thread</h3>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700 transition"
          title="Close thread"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Parent Message */}
      <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
        <MessageItem message={parentMessage} currentUser={currentUser} />
      </div>

      {/* Thread Replies */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {loading ? (
          <div className="text-center text-gray-500 text-sm">Loading replies...</div>
        ) : replies.length === 0 ? (
          <div className="text-center text-gray-500 text-sm">No replies yet</div>
        ) : (
          replies.map((reply) => (
            <MessageItem key={reply.id} message={reply} currentUser={currentUser} />
          ))
        )}
      </div>

      {/* Reply Input */}
      <MessageInput
        onSendMessage={handleSendReply}
        placeholder="Reply to thread..."
        parentId={parentMessage.id}
      />
    </div>
  );
};

export default ThreadView;