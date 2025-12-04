import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/react-app/types';
import { apiClient } from './api';
import { API_ENDPOINTS, STORAGE_KEYS } from '@/react-app/constants';

interface AuthContextType {
  user: User | null;
  isPending: boolean;
  isSuperAdmin: boolean;
  login: (email: string, password: string, tenantId?: string) => Promise<void>;
  logout: () => void;
  exchangeCodeForSessionToken: () => Promise<void>;
  refreshToken: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isPending, setIsPending] = useState(true);
  
  // Super Admin check - only for developers/system owners
  const isSuperAdmin = user?.isSuperAdmin === true || user?.role === 'super_admin';

  useEffect(() => {
    // Check for existing session
    const checkSession = async () => {
      const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
      const storedUser = localStorage.getItem(STORAGE_KEYS.USER);
      
      if (token && storedUser) {
        try {
          // Verify token is still valid
          const response = await apiClient.get<User>(API_ENDPOINTS.AUTH_ME);
          if (response.data) {
            setUser(response.data);
            localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.data));
          }
        } catch (error) {
          // Token invalid, clear storage
          localStorage.removeItem(STORAGE_KEYS.TOKEN);
          localStorage.removeItem(STORAGE_KEYS.USER);
        }
      } else if (storedUser) {
        // Fallback to stored user if no token
        setUser(JSON.parse(storedUser));
      }
      setIsPending(false);
    };

    checkSession();
  }, []);

  const login = async (email: string, password: string, tenantId?: string) => {
    try {
      const response = await apiClient.post<{ user: User; token: string }>(
        API_ENDPOINTS.AUTH_LOGIN,
        { email, password, tenantId }
      );

      if (response.data) {
        const { user, token } = response.data;
        setUser(user);
        localStorage.setItem(STORAGE_KEYS.TOKEN, token);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
        
        // Store tenant ID separately for quick access
        if (user.tenantId) {
          localStorage.setItem(STORAGE_KEYS.TENANT_ID, user.tenantId);
        }
      } else {
        throw new Error('Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await apiClient.post(API_ENDPOINTS.AUTH_LOGOUT, {});
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
      localStorage.removeItem(STORAGE_KEYS.TENANT_ID);
    }
  };

  const exchangeCodeForSessionToken = async () => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const state = params.get('state');

    if (!code) {
      throw new Error('No authorization code found');
    }

    try {
      const response = await apiClient.post<{ user: User; token: string }>(
        API_ENDPOINTS.AUTH_CALLBACK,
        { code, state }
      );

      if (response.data) {
        const { user, token } = response.data;
        setUser(user);
        localStorage.setItem(STORAGE_KEYS.TOKEN, token);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
        
        // Store tenant ID separately for quick access
        if (user.tenantId) {
          localStorage.setItem(STORAGE_KEYS.TENANT_ID, user.tenantId);
        }
      } else {
        throw new Error('Token exchange failed');
      }
    } catch (error) {
      console.error('Token exchange failed:', error);
      throw error;
    }
  };

  const refreshToken = async () => {
    try {
      const response = await apiClient.post<{ token: string }>(
        API_ENDPOINTS.AUTH_REFRESH,
        {}
      );

      if (response.data) {
        localStorage.setItem(STORAGE_KEYS.TOKEN, response.data.token);
      }
    } catch (error) {
      console.error('Token refresh failed:', error);
      // If refresh fails, logout user
      await logout();
    }
  };

  return (
    <AuthContext.Provider value={{ user, isPending, isSuperAdmin, login, logout, exchangeCodeForSessionToken, refreshToken }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

