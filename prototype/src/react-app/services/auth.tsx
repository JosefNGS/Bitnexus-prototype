import { createContext, useContext, useState, useEffect, ReactNode, useRef, useCallback } from 'react';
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
  refreshToken: () => Promise<boolean>;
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
  const refreshIntervalRef = useRef<number | null>(null);
  
  // Super Admin check - only for developers/system owners
  const isSuperAdmin = user?.isSuperAdmin === true || user?.role === 'super_admin';

  // Define logout first to avoid circular dependency
  const logout = useCallback(async () => {
    try {
      await apiClient.post(API_ENDPOINTS.AUTH_LOGOUT, {});
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear refresh interval
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
        refreshIntervalRef.current = null;
      }
      
      setUser(null);
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
      localStorage.removeItem(STORAGE_KEYS.TENANT_ID);
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
    }
  }, []);

  // Define refreshToken with useCallback
  const refreshToken = useCallback(async () => {
    try {
      const refreshTokenValue = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
      const response = await apiClient.post<{ token: string; refreshToken?: string; expiresIn?: number }>(
        API_ENDPOINTS.AUTH_REFRESH,
        { refreshToken: refreshTokenValue }
      );

      if (response.data) {
        localStorage.setItem(STORAGE_KEYS.TOKEN, response.data.token);
        if (response.data.refreshToken) {
          localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, response.data.refreshToken);
        }
        return true;
      }
      return false;
    } catch (error) {
      console.error('Token refresh failed:', error);
      // If refresh fails, logout user
      await logout();
      return false;
    }
  }, [logout]);

  // Setup automatic token refresh
  useEffect(() => {
    const setupTokenRefresh = () => {
      // Clear existing interval
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
      }

      // Only setup refresh if user is logged in
      if (user) {
        refreshIntervalRef.current = window.setInterval(async () => {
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
        window.clearInterval(refreshIntervalRef.current);
      }
    };
  }, [user, refreshToken, logout]);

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
            const refreshTokenValue = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
            const refreshResponse = await apiClient.post<{ token: string; refreshToken?: string }>(
              API_ENDPOINTS.AUTH_REFRESH,
              { refreshToken: refreshTokenValue }
            );
            if (refreshResponse.data) {
              localStorage.setItem(STORAGE_KEYS.TOKEN, refreshResponse.data.token);
              if (refreshResponse.data.refreshToken) {
                localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshResponse.data.refreshToken);
              }
              const retryResponse = await apiClient.get<User>(API_ENDPOINTS.AUTH_ME);
              if (retryResponse.data) {
                setUser(retryResponse.data);
                localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(retryResponse.data));
              }
            }
          } catch (refreshError) {
            // Refresh failed, clear storage
            localStorage.removeItem(STORAGE_KEYS.TOKEN);
            localStorage.removeItem(STORAGE_KEYS.USER);
            localStorage.removeItem(STORAGE_KEYS.TENANT_ID);
            localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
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

  const login = async (email: string, password: string, tenantId?: string, twoFactorCode?: string) => {
    try {
      const response = await apiClient.post<LoginResponse>(
        API_ENDPOINTS.AUTH_LOGIN,
        { email, password, tenantId, twoFactorCode }
      );

      if (response.data) {
        const { user, token, refreshToken: refreshTokenValue, expiresIn } = response.data;
        setUser(user);
        localStorage.setItem(STORAGE_KEYS.TOKEN, token);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
        
        if (refreshTokenValue) {
          localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshTokenValue);
        }
        
        // Store tenant ID separately for quick access
        if (user.tenantId) {
          localStorage.setItem(STORAGE_KEYS.TENANT_ID, user.tenantId);
        }

        // Schedule token refresh based on expiry
        if (expiresIn) {
          const refreshTime = (expiresIn * 1000) - TOKEN_EXPIRY_BUFFER;
          setTimeout(async () => {
            await refreshToken();
          }, Math.max(refreshTime, 0));
        }
      } else {
        throw new Error('Login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const register = async (data: RegisterRequest) => {
    try {
      const response = await apiClient.post<LoginResponse>(
        API_ENDPOINTS.AUTH_REGISTER,
        data
      );

      if (response.data) {
        const { user, token, refreshToken: refreshTokenValue } = response.data;
        setUser(user);
        localStorage.setItem(STORAGE_KEYS.TOKEN, token);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
        
        if (refreshTokenValue) {
          localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshTokenValue);
        }
        
        if (user.tenantId) {
          localStorage.setItem(STORAGE_KEYS.TENANT_ID, user.tenantId);
        }
      } else {
        throw new Error('Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  };


  const exchangeCodeForSessionToken = async () => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const state = params.get('state');
    const error = params.get('error');
    const errorDescription = params.get('error_description');

    // Check for OAuth errors
    if (error) {
      throw new Error(errorDescription || `OAuth error: ${error}`);
    }

    if (!code) {
      throw new Error('No authorization code found');
    }

    try {
      // Parse state to extract tenant context if available
      let tenantId: string | undefined;
      if (state) {
        try {
          const stateData = JSON.parse(atob(state));
          tenantId = stateData.tenantId;
        } catch (e) {
          // State parsing failed, continue without tenant
          console.warn('Failed to parse OAuth state:', e);
        }
      }

      const response = await apiClient.post<LoginResponse>(
        API_ENDPOINTS.AUTH_CALLBACK,
        { code, state, tenantId }
      );

      if (response.data) {
        const { user, token, refreshToken: refreshTokenValue, expiresIn } = response.data;
        setUser(user);
        localStorage.setItem(STORAGE_KEYS.TOKEN, token);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
        
        if (refreshTokenValue) {
          localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshTokenValue);
        }
        
        // Store tenant ID separately for quick access
        if (user.tenantId) {
          localStorage.setItem(STORAGE_KEYS.TENANT_ID, user.tenantId);
        }

        // Schedule token refresh based on expiry
        if (expiresIn) {
          const refreshTime = (expiresIn * 1000) - TOKEN_EXPIRY_BUFFER;
          setTimeout(async () => {
            await refreshToken();
          }, Math.max(refreshTime, 0));
        }
      } else {
        throw new Error('Token exchange failed');
      }
    } catch (error) {
      console.error('Token exchange failed:', error);
      throw error;
    }
  };


  // Password Reset
  const requestPasswordReset = async (data: PasswordResetRequest) => {
    try {
      await apiClient.post(API_ENDPOINTS.AUTH_PASSWORD_RESET_REQUEST, data);
    } catch (error) {
      console.error('Password reset request error:', error);
      throw error;
    }
  };

  const verifyPasswordResetToken = async (data: PasswordResetVerifyRequest): Promise<boolean> => {
    try {
      const response = await apiClient.post<{ valid: boolean }>(
        API_ENDPOINTS.AUTH_PASSWORD_RESET_VERIFY,
        data
      );
      return response.data?.valid ?? false;
    } catch (error) {
      console.error('Password reset token verification error:', error);
      return false;
    }
  };

  const resetPassword = async (data: PasswordResetSubmitRequest) => {
    try {
      await apiClient.post(API_ENDPOINTS.AUTH_PASSWORD_RESET, data);
    } catch (error) {
      console.error('Password reset error:', error);
      throw error;
    }
  };

  // Email Verification
  const requestEmailVerification = async () => {
    try {
      await apiClient.post(API_ENDPOINTS.AUTH_EMAIL_VERIFY_REQUEST, {});
    } catch (error) {
      console.error('Email verification request error:', error);
      throw error;
    }
  };

  const verifyEmail = async (data: EmailVerifyRequest) => {
    try {
      const response = await apiClient.post<{ user: User }>(
        API_ENDPOINTS.AUTH_EMAIL_VERIFY,
        data
      );
      if (response.data?.user) {
        setUser(response.data.user);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.data.user));
      }
    } catch (error) {
      console.error('Email verification error:', error);
      throw error;
    }
  };

  // Two-Factor Authentication
  const setup2FA = async (): Promise<TwoFactorSetup> => {
    try {
      const response = await apiClient.post<TwoFactorSetup>(
        API_ENDPOINTS.AUTH_2FA_SETUP,
        {}
      );
      return response.data!;
    } catch (error) {
      console.error('2FA setup error:', error);
      throw error;
    }
  };

  const enable2FA = async (code: string) => {
    try {
      const response = await apiClient.post<{ user: User }>(
        API_ENDPOINTS.AUTH_2FA_ENABLE,
        { code }
      );
      if (response.data?.user) {
        setUser(response.data.user);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.data.user));
      }
    } catch (error) {
      console.error('2FA enable error:', error);
      throw error;
    }
  };

  const disable2FA = async (code: string) => {
    try {
      const response = await apiClient.post<{ user: User }>(
        API_ENDPOINTS.AUTH_2FA_DISABLE,
        { code }
      );
      if (response.data?.user) {
        setUser(response.data.user);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.data.user));
      }
    } catch (error) {
      console.error('2FA disable error:', error);
      throw error;
    }
  };

  const verify2FA = async (data: TwoFactorVerifyRequest) => {
    try {
      const response = await apiClient.post<LoginResponse>(
        API_ENDPOINTS.AUTH_2FA_VERIFY,
        data
      );
      if (response.data) {
        const { user, token, refreshToken: refreshTokenValue } = response.data;
        setUser(user);
        localStorage.setItem(STORAGE_KEYS.TOKEN, token);
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
        
        if (refreshTokenValue) {
          localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshTokenValue);
        }
        
        if (user.tenantId) {
          localStorage.setItem(STORAGE_KEYS.TENANT_ID, user.tenantId);
        }
      }
    } catch (error) {
      console.error('2FA verification error:', error);
      throw error;
    }
  };

  // Session Management
  const getSessions = async (): Promise<Session[]> => {
    try {
      const response = await apiClient.get<Session[]>(API_ENDPOINTS.AUTH_SESSIONS);
      return response.data ?? [];
    } catch (error) {
      console.error('Get sessions error:', error);
      throw error;
    }
  };

  const revokeSession = async (sessionId: string) => {
    try {
      const endpoint = apiClient.replaceParams(API_ENDPOINTS.AUTH_SESSION_REVOKE, { id: sessionId });
      await apiClient.post(endpoint, {});
    } catch (error) {
      console.error('Revoke session error:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isPending, 
      isSuperAdmin, 
      login, 
      register,
      logout, 
      exchangeCodeForSessionToken, 
      refreshToken,
      requestPasswordReset,
      verifyPasswordResetToken,
      resetPassword,
      requestEmailVerification,
      verifyEmail,
      setup2FA,
      enable2FA,
      disable2FA,
      verify2FA,
      getSessions,
      revokeSession
    }}>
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

