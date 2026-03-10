import React, { useState } from 'react';

interface MessageInputProps {
  onSendMessage: (content: string, parentId?: number) => void;
  placeholder?: string;
  parentId?: number;
}

const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage, placeholder, parentId }) => {
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (content.trim()) {
      onSendMessage(content, parentId);
      setContent('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Send on Enter, new line on Shift+Enter
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border-t border-gray-200 p-4 bg-white">
      <div className="flex items-end space-x-3">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder || 'Type a message...'}
          rows={1}
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none"
        />
        <button
          type="submit"
          disabled={!content.trim()}
          className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Send
        </button>
      </div>
      <p className="text-xs text-gray-500 mt-2">
        Use @name to mention someone • Press Enter to send, Shift+Enter for new line
      </p>
    </form>
  );
};

export default MessageInput;