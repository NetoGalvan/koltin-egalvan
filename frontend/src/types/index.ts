export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  created_at: string;
  updated_at: string;
}

export interface Channel {
  id: number;
  name: string;
  description?: string;
  is_private: boolean;
  users_count?: number;
  users?: User[];
  created_at: string;
  updated_at: string;
}

export interface DirectConversation {
  id: number;
  user_one_id: number;
  user_two_id: number;
  user_one?: User;
  user_two?: User;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: number;
  content: string;
  user_id: number;
  user: User;
  channel_id?: number;
  direct_conversation_id?: number;
  parent_message_id?: number;
  mentions?: User[];
  replies?: Message[];
  replies_count?: number;
  created_at: string;
  updated_at: string;
}

export interface Notification {
  id: number;
  user_id: number;
  message_id: number;
  message?: Message;
  type: 'mention' | 'direct_message' | 'thread_reply';
  is_read: boolean;
  created_at: string;
  updated_at: string;
}

// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// API Response types
export interface ApiResponse<T> {
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}