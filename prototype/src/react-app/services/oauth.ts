// OAuth Service - Google OAuth 2.0 Integration

import { API_ENDPOINTS, ROUTES } from '@/react-app/constants';

export type OAuthProvider = 'google' | 'github';

export interface OAuthState {
  provider: OAuthProvider;
  tenantId?: string;
  redirectPath?: string;
}

/**
 * Generate Google OAuth authorization URL
 * This redirects the user to Google's consent screen
 */
export function getGoogleOAuthUrl(tenantId?: string, redirectPath?: string): string {
  const redirectUri = `${window.location.origin}${ROUTES.AUTH_CALLBACK}`;
  
  // Create state with provider and tenant context
  const state: OAuthState = {
    provider: 'google',
    tenantId,
    redirectPath: redirectPath || ROUTES.DASHBOARD,
  };
  
  const encodedState = btoa(JSON.stringify(state));
  
  // Build Google OAuth URL
  // The backend will handle the actual OAuth flow
  const oauthUrl = `${API_ENDPOINTS.OAUTH_BASE}/google?redirect_uri=${encodeURIComponent(redirectUri)}&state=${encodeURIComponent(encodedState)}`;
  
  return oauthUrl;
}

/**
 * Generate GitHub OAuth authorization URL
 */
export function getGitHubOAuthUrl(tenantId?: string, redirectPath?: string): string {
  const redirectUri = `${window.location.origin}${ROUTES.AUTH_CALLBACK}`;
  
  const state: OAuthState = {
    provider: 'github',
    tenantId,
    redirectPath: redirectPath || ROUTES.DASHBOARD,
  };
  
  const encodedState = btoa(JSON.stringify(state));
  
  const oauthUrl = `${API_ENDPOINTS.OAUTH_BASE}/github?redirect_uri=${encodeURIComponent(redirectUri)}&state=${encodeURIComponent(encodedState)}`;
  
  return oauthUrl;
}

/**
 * Initiate OAuth login flow
 * Redirects user to OAuth provider
 */
export function initiateOAuthLogin(provider: OAuthProvider, tenantId?: string, redirectPath?: string): void {
  let oauthUrl: string;
  
  switch (provider) {
    case 'google':
      oauthUrl = getGoogleOAuthUrl(tenantId, redirectPath);
      break;
    case 'github':
      oauthUrl = getGitHubOAuthUrl(tenantId, redirectPath);
      break;
    default:
      throw new Error(`Unsupported OAuth provider: ${provider}`);
  }
  
  // Redirect to OAuth provider
  window.location.href = oauthUrl;
}

/**
 * Parse OAuth state from URL parameter
 */
export function parseOAuthState(state: string | null): OAuthState | null {
  if (!state) {
    return null;
  }
  
  try {
    return JSON.parse(atob(state)) as OAuthState;
  } catch (error) {
    console.error('Failed to parse OAuth state:', error);
    return null;
  }
}

/**
 * Google OAuth Scopes
 * These are the permissions requested from Google
 */
export const GOOGLE_OAUTH_SCOPES = [
  'openid',
  'https://www.googleapis.com/auth/userinfo.email',
  'https://www.googleapis.com/auth/userinfo.profile',
] as const;

/**
 * GitHub OAuth Scopes
 */
export const GITHUB_OAUTH_SCOPES = [
  'user:email',
  'read:user',
] as const;



