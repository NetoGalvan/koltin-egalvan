import React, { useState } from 'react';
import type { User, Channel } from '@/types';
import type { ActiveChat } from '@/pages/DashboardPage';

interface SidebarProps {
  user: User;
  channels: Channel[];
  users: User[];
  activeChat: ActiveChat | null;
  onChannelSelect: (channel: Channel) => void;
  onUserSelect: (user: User) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  user,
  channels,
  users,
  activeChat,
  onChannelSelect,
  onUserSelect,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<'channels' | 'messages'>('channels');

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* Header with User Info */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-gray-900">Koltin</h1>
          <button
            onClick={onLogout}
            className="text-sm text-gray-600 hover:text-gray-900 transition"
            title="Logout"
          >
            Logout
          </button>
        </div>

        <div className="flex items-center space-x-3">
          <img
            src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}`}
            alt={user.name}
            className="w-10 h-10 rounded-full"
          />
          <div className="flex-1">
            <p className="font-semibold text-gray-900">{user.name}</p>
            <p className="text-xs text-gray-500">{user.email}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('channels')}
          className={`flex-1 py-3 text-sm font-medium transition ${
            activeTab === 'channels'
              ? 'text-primary-600 border-b-2 border-primary-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Channels
        </button>
        <button
          onClick={() => setActiveTab('messages')}
          className={`flex-1 py-3 text-sm font-medium transition ${
            activeTab === 'messages'
              ? 'text-primary-600 border-b-2 border-primary-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Direct Messages
        </button>
      </div>

      {/* Channels List */}
      {activeTab === 'channels' && (
        <div className="flex-1 overflow-y-auto">
          <div className="p-2">
            {channels.map((channel) => (
              <button
                key={channel.id}
                onClick={() => onChannelSelect(channel)}
                className={`w-full text-left px-3 py-2 rounded-lg transition mb-1 ${
                  activeChat?.type === 'channel' && activeChat?.id === channel.id
                    ? 'bg-primary-50 text-primary-700'
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium"># {channel.name}</span>
                  {channel.users_count && (
                    <span className="text-xs text-gray-500">{channel.users_count}</span>
                  )}
                </div>
                {channel.description && (
                  <p className="text-xs text-gray-500 mt-1 truncate">{channel.description}</p>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Direct Messages List */}
      {activeTab === 'messages' && (
        <div className="flex-1 overflow-y-auto">
          <div className="p-2">
            {users.map((dmUser) => (
              <button
                key={dmUser.id}
                onClick={() => onUserSelect(dmUser)}
                className={`w-full text-left px-3 py-2 rounded-lg transition mb-1 ${
                  activeChat?.type === 'direct' && activeChat?.id === dmUser.id
                    ? 'bg-primary-50 text-primary-700'
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={dmUser.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(dmUser.name)}`}
                    alt={dmUser.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="flex-1">
                    <p className="font-medium">{dmUser.name}</p>
                    <p className="text-xs text-gray-500 truncate">{dmUser.email}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;