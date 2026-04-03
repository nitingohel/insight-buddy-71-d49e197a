/**
 * Authentication Service
 * Handles login, logout, proxy login, and session management
 * In production, replace mock logic with real API calls
 */

import { users, roles } from '@/data/mockData';
import type { User, AuthTokens } from '@/types';
import {
  generateTokens,
  saveTokens,
  saveUser,
  clearAuthStorage,
  validateSession,
  decodeToken,
} from './jwt.service';

export interface LoginResult {
  success: boolean;
  user: User | null;
  tokens: AuthTokens | null;
  error?: string;
}

// Simulate API login
export const loginUser = (email: string, _password: string): LoginResult => {
  // Find user by email
  const user = users.find(u => u.email === email);

  if (user) {
    const tokens = generateTokens(user);
    saveTokens(tokens);
    saveUser(user);
    return { success: true, user, tokens };
  }

  // Demo: allow any email
  const demoUser: User = {
    ...users[0],
    email,
    name: email.split('@')[0],
    id: `demo-${Date.now()}`,
  };
  const tokens = generateTokens(demoUser);
  saveTokens(tokens);
  saveUser(demoUser);
  return { success: true, user: demoUser, tokens };
};

// Logout
export const logoutUser = (): void => {
  clearAuthStorage();
};

// Proxy login - admin views as another user
export const proxyLoginUser = (userId: string): User | null => {
  // Search in the mutable users array (which includes dynamically pushed signup users)
  const user = users.find(u => u.id === userId);
  return user || null;
};

// Restore session on app load
export const restoreSession = (): LoginResult => {
  const { user, tokens, valid } = validateSession();
  if (valid && user && tokens) {
    return { success: true, user, tokens };
  }
  return { success: false, user: null, tokens: null };
};

// Get current user role from token
export const getUserRoleFromToken = (accessToken: string): string | null => {
  const payload = decodeToken(accessToken);
  return payload?.role || null;
};

// Check if user has required permission
export const hasPermission = (
  userRole: string,
  module: string,
  requiredLevel: 'View' | 'Full'
): boolean => {
  const role = roles.find((r) => r.name === userRole);
  if (!role) return false;

  const permission = role.permissions[module];
  if (!permission || permission === 'None') return false;
  if (requiredLevel === 'View') return permission === 'View' || permission === 'Full';
  return permission === 'Full';
};
