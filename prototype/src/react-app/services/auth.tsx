import { createContext, useContext, useState, useEffect, ReactNode, useRef } from 'react';
import { 
  User, 
  LoginResponse, 
  RegisterRequest, 
  PasswordResetRequest, 
  PasswordResetVerifyRequest,
  PasswordResetSubmitRequest,
  EmailVerifyRequest,
  TwoFactorSetup,
  TwoFactorVerifyRequest,
  Session
} from '@/react-app/types';
import { apiClient } from './api';
import { API_ENDPOINTS, STORAGE_KEYS } from '@/react-app/constants';

interface AuthContextType {
  user: User | null;
  isPending: boolean;
  isSuperAdmin: boolean;
  login: (email: string, password: string, tenantId?: string, twoFactorCode?: string) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
  exchangeCodeForSessionToken: () => Promise<void>;
  refreshToken: () => Promise<void>;
  // Password Reset
  requestPasswordReset: (data: PasswordResetRequest) => Promise<void>;
  verifyPasswordResetToken: (data: PasswordResetVerifyRequest) => Promise<boolean>;
  resetPassword: (data: PasswordResetSubmitRequest) => Promise<void>;
  // Email Verification
  requestEmailVerification: () => Promise<void>;
  verifyEmail: (data: EmailVerifyRequest) => Promise<void>;
  // Two-Factor Authentication
  setup2FA: () => Promise<TwoFactorSetup>;
  enable2FA: (code: string) => Promise<void>;
  disable2FA: (code: string) => Promise<void>;
  verify2FA: (data: TwoFactorVerifyRequest) => Promise<void>;
  // Session Management
  getSessions: () => Promise<Session[]>;
  revokeSession: (sessionId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Token refresh interval (refresh 5 minutes before expiry)
const TOKEN_REFRESH_INTERVAL = 15 * 60 * 1000; // 15 minutes
const TOKEN_EXPIRY_BUFFER = 5 * 60 * 1000; // 5 minutes

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isPending, setIsPending] = useState(true);
  const refreshIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
  // Super Admin check - only for developers/system owners
  const isSuperAdmin = user?.isSuperAdmin === true || user?.role === 'super_admin';

  // Setup automatic token refresh
  useEffect(() => {
    const setupTokenRefresh = () => {
      // Clear existing interval
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
      }

      // Only setup refresh if user is logged in
      if (user) {
        refreshIntervalRef.current = setInterval(async () => {
          try {
            await refreshToken();
          } catch (error) {
            console.error('Automatic token refresh failed:', error);
            // If refresh fails, logout user
            await logout();
          }
        }, TOKEN_REFRESH_INTERVAL);
      }
    };

    setupTokenRefresh();

    return () => {
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
      }
    };
  }, [user]);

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
          // Token invalid, try to refresh
          try {
            await refreshToken();
            const retryResponse = await apiClient.get<User>(API_ENDPOINTS.AUTH_ME);
            if (retryResponse.data) {
              setUser(retryResponse.data);
              localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(retryResponse.data));
            }
          } catch (refreshError) {
            // Refresh failed, clear storage
            localStorage.removeItem(STORAGE_KEYS.TOKEN);
            localStorage.removeItem(STORAGE_KEYS.USER);
            localStorage.removeItem(STORAGE_KEYS.TENANT_ID);
          }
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

