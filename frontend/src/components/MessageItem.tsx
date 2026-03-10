import React from 'react';
import type { Message, User } from '@/types';
import { formatTime, highlightMentions } from '@/utils';

interface MessageItemProps {
  message: Message;
  currentUser: User;
  onOpenThread?: (message: Message) => void;
}

const MessageItem: React.FC<MessageItemProps> = ({ message, currentUser, onOpenThread }) => {
  const isOwnMessage = message.user_id === currentUser.id;

  // Render message content with mentions highlighted using utility function
  const renderContent = () => {
    const highlightedContent = highlightMentions(message.content, message.mentions);
    return <div dangerouslySetInnerHTML={{ __html: highlightedContent }} />;
  };

  return (
    <div className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`flex max-w-2xl ${isOwnMessage ? 'flex-row-reverse' : 'flex-row'} space-x-3`}>
        {/* Avatar */}
        {!isOwnMessage && (
          <img
            src={message.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(message.user.name)}`}
            alt={message.user.name}
            className="w-10 h-10 rounded-full flex-shrink-0"
          />
        )}

        {/* Message Content */}
        <div className={`flex flex-col ${isOwnMessage ? 'items-end' : 'items-start'}`}>
          {/* User Name and Time */}
          <div className={`flex items-center space-x-2 mb-1 ${isOwnMessage ? 'flex-row-reverse space-x-reverse' : ''}`}>
            <span className="text-sm font-semibold text-gray-900">{message.user.name}</span>
            <span className="text-xs text-gray-500">{formatTime(message.created_at)}</span>
          </div>

          {/* Message Bubble */}
          <div
            className={`px-4 py-2 rounded-2xl ${
              isOwnMessage
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-900'
            }`}
          >
            {renderContent()}
          </div>

          {/* Thread Info - Only show if there are actual replies */}
          {message.replies_count !== undefined && message.replies_count > 0 && onOpenThread && (
            <button
              onClick={() => onOpenThread(message)}
              className="mt-2 text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center space-x-1"
            >
              <span>💬</span>
              <span>{message.replies_count} {message.replies_count === 1 ? 'reply' : 'replies'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageItem;