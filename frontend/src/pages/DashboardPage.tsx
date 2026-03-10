import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Sidebar from '@/components/Sidebar';
import ChatArea from '@/components/ChatArea';
import type { Channel, User } from '@/types';
import api from '@/services/api';

export type ChatType = 'channel' | 'direct';

export interface ActiveChat {
  type: ChatType;
  id: number;
  name: string;
  data?: Channel | User;
}

const DashboardPage: React.FC = () => {
  const { user, logout } = useAuth();
  const [activeChat, setActiveChat] = useState<ActiveChat | null>(null);
  const [channels, setChannels] = useState<Channel[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch initial data on mount
  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      const [channelsRes, usersRes] = await Promise.all([
        api.get<{ channels: Channel[] }>('/channels'),
        api.get<{ users: User[] }>('/users'),
      ]);

      setChannels(channelsRes.channels);
      setUsers(usersRes.users);

      // Auto-select first channel
      if (channelsRes.channels.length > 0) {
        const firstChannel = channelsRes.channels[0];
        setActiveChat({
          type: 'channel',
          id: firstChannel.id,
          name: `#${firstChannel.name}`,
          data: firstChannel,
        });
      }
    } catch (error) {
      console.error('Failed to fetch initial data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChannelSelect = (channel: Channel) => {
    setActiveChat({
      type: 'channel',
      id: channel.id,
      name: `#${channel.name}`,
      data: channel,
    });
  };

  const handleUserSelect = (selectedUser: User) => {
    setActiveChat({
      type: 'direct',
      id: selectedUser.id,
      name: selectedUser.name,
      data: selectedUser,
    });
  };

  const handleLogout = async () => {
    await logout();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="h-screen flex bg-gray-100">
      {/* Sidebar */}
      <Sidebar
        user={user!}
        channels={channels}
        users={users}
        activeChat={activeChat}
        onChannelSelect={handleChannelSelect}
        onUserSelect={handleUserSelect}
        onLogout={handleLogout}
      />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {activeChat ? (
          <ChatArea activeChat={activeChat} currentUser={user!} />
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <p className="text-xl mb-2">Welcome to Koltin Solutions</p>
              <p className="text-sm">Select a channel or user to start chatting</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;