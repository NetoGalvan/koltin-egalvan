import api from './api';
import type { LoginCredentials, AuthResponse, User } from '@/types';

/**
 * Authentication service using native Fetch API
 * Handles login, logout, and token management
 */
export const authService = {
  // Login user with credentials
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    return api.post<AuthResponse>('/login', credentials);
  },

  // Logout current user
  async logout(): Promise<void> {
    await api.post<void>('/logout');
  },

  // Get current authenticated user
  async me(): Promise<{ user: User }> {
    return api.get<{ user: User }>('/me');
  },

  // Store auth token
  setToken(token: string): void {
    localStorage.setItem('auth_token', token);
  },

  // Get stored auth token
  getToken(): string | null {
    return localStorage.getItem('auth_token');
  },

  // Remove auth token
  removeToken(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!this.getToken();
  },
};