# Google OAuth Integration

This document describes the Google OAuth 2.0 integration for BitNexus authentication.

## Overview

The BitNexus prototype supports Google OAuth 2.0 for user authentication. Users can sign in with their Google account instead of using email/password credentials.

## OAuth Flow

### 1. User Initiates OAuth Login

When a user clicks "Continue with Google" on the login page:

```typescript
// User selects tenant (if applicable)
// User clicks "Continue with Google" button
// Frontend calls initiateOAuthLogin('google', tenantId)
```

### 2. Redirect to Google

The frontend redirects the user to Google's OAuth consent screen:

```
https://accounts.google.com/o/oauth2/v2/auth?
  client_id=YOUR_CLIENT_ID
  &redirect_uri=https://yourapp.com/auth/callback
  &response_type=code
  &scope=openid email profile
  &state=ENCODED_STATE
```

The `state` parameter contains:
- Provider: `'google'`
- Tenant ID: Selected tenant (if multi-tenant)
- Redirect path: Where to redirect after successful login

### 3. User Authorizes

User authorizes the application on Google's consent screen.

### 4. Google Redirects Back

Google redirects back to the callback URL with:
- `code`: Authorization code
- `state`: Original state parameter
- `error` (if error occurred)

### 5. Backend Exchanges Code for Token

The frontend sends the authorization code to the backend:

```typescript
POST /api/v1/auth/callback
{
  "code": "authorization_code",
  "state": "encoded_state",
  "tenantId": "tenant-id" // Optional, extracted from state
}
```

The backend:
1. Exchanges authorization code for access token
2. Fetches user info from Google API
3. Creates or updates user account
4. Generates JWT token
5. Returns user and token

### 6. Frontend Completes Login

The frontend:
1. Stores JWT token
2. Stores user data
3. Stores tenant ID
4. Redirects to dashboard

## Implementation Details

### Frontend Components

#### OAuth Service (`src/react-app/services/oauth.ts`)

Provides helper functions for OAuth:

```typescript
// Generate Google OAuth URL
getGoogleOAuthUrl(tenantId?, redirectPath?): string

// Initiate OAuth login
initiateOAuthLogin(provider, tenantId?, redirectPath?): void

// Parse OAuth state
parseOAuthState(state): OAuthState | null
```

#### Login Page (`src/react-app/pages/Login.tsx`)

- Shows "Continue with Google" button
- Requires tenant selection (if multi-tenant)
- Calls `initiateOAuthLogin()` on button click

#### Auth Callback Page (`src/react-app/pages/AuthCallback.tsx`)

- Handles OAuth callback
- Extracts `code` and `state` from URL
- Calls `exchangeCodeForSessionToken()`
- Handles errors gracefully
- Redirects to dashboard on success

### Backend Requirements

The backend must implement:

#### OAuth Initiation Endpoint

```
GET /api/v1/auth/oauth/google
  ?redirect_uri=https://yourapp.com/auth/callback
  &state=encoded_state
```

**Response**: Redirects to Google OAuth URL

#### OAuth Callback Endpoint

```
POST /api/v1/auth/callback
{
  "code": "authorization_code",
  "state": "encoded_state",
  "tenantId": "tenant-id" // Optional
}
```

**Response**:
```json
{
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "name": "User Name",
    "role": "affiliate_marketer",
    "tenantId": "tenant-id",
    "emailVerified": true,
    "profile": { ... }
  },
  "token": "jwt_token",
  "refreshToken": "refresh_token", // Optional
  "expiresIn": 86400 // Optional, in seconds
}
```

### Google OAuth Configuration

#### Required Scopes

- `openid`: OpenID Connect
- `https://www.googleapis.com/auth/userinfo.email`: User email
- `https://www.googleapis.com/auth/userinfo.profile`: User profile

#### Google Cloud Console Setup

1. **Create OAuth 2.0 Client ID**
   - Go to Google Cloud Console
   - Create OAuth 2.0 credentials
   - Set authorized redirect URIs:
     - `http://localhost:5173/auth/callback` (development)
     - `https://yourapp.com/auth/callback` (production)

2. **Configure OAuth Consent Screen**
   - Set application name
   - Set support email
   - Add scopes: `openid`, `email`, `profile`
   - Add test users (for development)

3. **Get Client ID and Secret**
   - Client ID: Used in frontend (public)
   - Client Secret: Used in backend only (never expose)

### Environment Variables

#### Backend

```env
GOOGLE_OAUTH_CLIENT_ID=your-client-id
GOOGLE_OAUTH_CLIENT_SECRET=your-client-secret
GOOGLE_OAUTH_REDIRECT_URI=https://yourapp.com/auth/callback
```

#### Frontend

No sensitive credentials needed in frontend. The backend handles the OAuth flow.

### Multi-Tenant Support

Google OAuth supports multi-tenant architecture:

1. **Tenant Selection**: User selects tenant before OAuth login
2. **State Parameter**: Tenant ID is encoded in OAuth state
3. **Backend Processing**: Backend extracts tenant ID from state
4. **User Association**: User is associated with selected tenant

### Error Handling

#### OAuth Errors

Google may return errors in the callback:
- `access_denied`: User denied authorization
- `invalid_request`: Invalid request parameters
- `server_error`: Google server error

The callback page handles these errors and shows user-friendly messages.

#### Backend Errors

- Invalid authorization code
- Token exchange failure
- User creation failure
- Tenant access denied

All errors are caught and displayed to the user.

### Security Considerations

1. **State Parameter**: Used to prevent CSRF attacks
   - Random value generated
   - Verified on callback
   - Contains tenant context

2. **HTTPS Only**: OAuth must use HTTPS in production

3. **Client Secret**: Never exposed to frontend
   - Only backend has access
   - Used for token exchange

4. **Token Storage**: JWT tokens stored securely
   - localStorage (frontend)
   - httpOnly cookies (preferred for production)

5. **Token Expiry**: Tokens have expiration
   - Access tokens: Short-lived
   - Refresh tokens: Long-lived
   - Automatic refresh implemented

## Testing

### Development

1. Use Google Cloud Console test users
2. Set redirect URI to `http://localhost:5173/auth/callback`
3. Test with different tenant selections
4. Test error scenarios

### Production

1. Use production OAuth credentials
2. Set redirect URI to production domain
3. Verify HTTPS is enabled
4. Test with real Google accounts

## Troubleshooting

### Common Issues

1. **Redirect URI Mismatch**
   - Ensure redirect URI matches Google Cloud Console configuration
   - Check for trailing slashes
   - Verify protocol (http vs https)

2. **Invalid Client ID**
   - Verify client ID is correct
   - Check if OAuth consent screen is configured
   - Ensure application is published (for production)

3. **State Parameter Issues**
   - Verify state is properly encoded/decoded
   - Check tenant ID is included in state
   - Ensure state is verified on callback

4. **Token Exchange Failure**
   - Verify client secret is correct
   - Check authorization code hasn't expired
   - Ensure code is only used once

## Related Documentation

- [Authentication System](./build-plan.md#authentication-system)
- [API Integration](./api-integration.md)
- [Multi-Tenant Architecture](./multi-tenant.md)

---

**Last Updated**: December 4, 2025



