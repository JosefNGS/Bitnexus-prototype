# External API Integrations Guide

## Overview

The BitNexus prototype integrates with multiple external APIs to provide comprehensive functionality including multi-product metrics aggregation, social media platform connections, contact management, calendar integration, and more. This guide covers all external API integrations, connection management, and best practices.

## Architecture

### Integration Flow

```text
Frontend (React)
    ↓
BitNexus Backend API
    ↓
External API Services
    ├── Product APIs (XMEV, etc.)
    ├── Social Media APIs (Twitter, Instagram, TikTok, etc.)
    ├── Contact APIs (Google Contacts, Outlook, CRM)
    ├── Calendar APIs (Google Calendar, Outlook)
    ├── Email APIs (SendGrid, Mailgun)
    └── Analytics APIs (Google Analytics, etc.)
```

### Integration Types

1. **Direct API Integration**: Frontend → External API (via backend proxy)
2. **OAuth Integration**: User authorizes access to their accounts
3. **API Key Integration**: System-level API keys for service access
4. **Webhook Integration**: External services notify BitNexus of events

## Multi-Product API Integration

### Purpose

Aggregate metrics and data from multiple affiliate products into a unified dashboard.

### Supported Product APIs

- **XMEV Trading Bot**: Trading bot metrics, ROI, user counts
- **Crypto Bots**: Various crypto trading bot APIs
- **Affiliate Products**: Product-specific affiliate APIs
- **Custom Products**: User-submitted product APIs

### Integration Pattern

```typescript
// Product API Service
import { apiClient } from '@/react-app/services/api';

export interface ProductMetrics {
  productId: string;
  productName: string;
  totalSales: number;
  activeUsers: number;
  conversionRate: number;
  averageCommission: number;
  roi: number;
  lastUpdated: string;
}

export async function getProductMetrics(productId: string): Promise<ProductMetrics> {
  const { data } = await apiClient.get<ProductMetrics>(
    `/products/${productId}/metrics`
  );
  return data;
}

export async function getAllProductMetrics(): Promise<ProductMetrics[]> {
  const { data } = await apiClient.get<ProductMetrics[]>(
    '/products/metrics/aggregated'
  );
  return data;
}
```

### Metrics Aggregation

The system aggregates metrics from all connected products:

- **Total Sales**: Sum of sales across all products
- **Total Commissions**: Sum of commissions earned
- **Average Conversion Rate**: Weighted average across products
- **Active Products**: Number of products with recent activity
- **Top Performers**: Products with highest performance

### API Connection Management

**Add Product API Connection**:

```typescript
interface ProductApiConnection {
  productId: string;
  apiKey: string;
  apiSecret?: string;
  baseUrl: string;
  connectionStatus: 'connected' | 'disconnected' | 'error';
  lastSyncAt?: string;
}

export async function addProductConnection(
  connection: ProductApiConnection
): Promise<void> {
  await apiClient.post('/api-connections/products', connection);
}
```

## Multi-Platform API Integration

### Platform Integration Overview

Connect to multiple platforms (social media, email, calendar) to aggregate metrics and enable automation.

### Supported Platforms

#### Social Media Platforms

- **Twitter/X API v2**
  - OAuth 2.0 authentication
  - Post tweets, schedule posts
  - Retrieve analytics (impressions, engagements)
  - Manage followers

- **Instagram Graph API**
  - OAuth authentication
  - Post images/videos, stories
  - Retrieve insights (reach, impressions, saves)
  - Manage comments

- **TikTok API**
  - OAuth authentication
  - Upload videos
  - Retrieve analytics (views, likes, shares)
  - Manage content

- **Facebook Graph API**
  - OAuth authentication
  - Post to pages/groups
  - Retrieve insights
  - Manage ads

- **LinkedIn API**
  - OAuth authentication
  - Post updates, articles
  - Retrieve analytics
  - Manage connections

- **YouTube Data API**
  - OAuth authentication
  - Upload videos
  - Manage channel
  - Retrieve analytics

#### Contact Management Platforms

- **Google Contacts API**
  - OAuth authentication
  - Sync contacts
  - Create/update contacts
  - Group management

- **Outlook Contacts API**
  - OAuth authentication
  - Sync contacts
  - Contact management

- **CRM APIs** (Salesforce, HubSpot, etc.)
  - API key or OAuth
  - Sync contacts
  - Retrieve customer data

#### Calendar Platforms

- **Google Calendar API**
  - OAuth authentication
  - Create events
  - Send invitations
  - Manage calendars

- **Outlook Calendar API**
  - OAuth authentication
  - Event management
  - Calendar sync

#### Email Platforms

- **SendGrid API**
  - API key authentication
  - Send emails
  - Track email metrics
  - Manage templates

- **Mailgun API**
  - API key authentication
  - Email sending
  - Analytics

## OAuth Integration

### OAuth Flow

```text
1. User clicks "Connect [Platform]"
   ↓
2. Frontend redirects to OAuth authorization URL
   ↓
3. User authorizes on platform
   ↓
4. Platform redirects back with authorization code
   ↓
5. Backend exchanges code for access token
   ↓
6. Backend stores token securely
   ↓
7. Frontend shows connection status
```

### OAuth Implementation

```typescript
// OAuth Service
export interface OAuthConnection {
  platform: string;
  status: 'connected' | 'disconnected' | 'expired';
  connectedAt?: string;
  expiresAt?: string;
  scopes: string[];
}

export async function initiateOAuth(platform: string): Promise<string> {
  const { data } = await apiClient.post<{ authUrl: string }>(
    '/oauth/initiate',
    { platform }
  );
  return data.authUrl;
}

export async function getOAuthConnections(): Promise<OAuthConnection[]> {
  const { data } = await apiClient.get<OAuthConnection[]>('/oauth/connections');
  return data;
}

export async function disconnectPlatform(platform: string): Promise<void> {
  await apiClient.post('/oauth/disconnect', { platform });
}
```

### Supported OAuth Scopes

**Twitter**:

- `tweet.read`, `tweet.write`
- `users.read`, `offline.access`

**Instagram**:

- `instagram_basic`, `instagram_content_publish`
- `pages_read_engagement`, `pages_manage_posts`

**LinkedIn**:

- `r_liteprofile`, `r_emailaddress`
- `w_member_social`, `rw_organization_admin`

**Google**:

- `https://www.googleapis.com/auth/contacts.readonly`
- `https://www.googleapis.com/auth/calendar`
- `https://www.googleapis.com/auth/gmail.send`

## API Key Management

### Secure Storage

API keys are stored securely:

- **Backend Storage**: API keys stored in encrypted database
- **Environment Variables**: System-level API keys in environment variables
- **Never in Frontend**: API keys never exposed to frontend code
- **Rotation Support**: Ability to rotate API keys

### API Key Types

1. **User API Keys**: User-provided API keys for their accounts
2. **System API Keys**: System-level API keys for service access
3. **OAuth Tokens**: OAuth access/refresh tokens

### Management Interface

```typescript
export interface ApiKey {
  id: string;
  platform: string;
  keyName: string;
  keyType: 'user' | 'system';
  maskedKey: string; // Last 4 characters only
  createdAt: string;
  lastUsedAt?: string;
  status: 'active' | 'expired' | 'revoked';
}

export async function getApiKeys(): Promise<ApiKey[]> {
  const { data } = await apiClient.get<ApiKey[]>('/api-keys');
  return data;
}

export async function addApiKey(
  platform: string,
  apiKey: string,
  apiSecret?: string
): Promise<void> {
  await apiClient.post('/api-keys', {
    platform,
    apiKey,
    apiSecret,
  });
}

export async function revokeApiKey(keyId: string): Promise<void> {
  await apiClient.delete(`/api-keys/${keyId}`);
}
```

## Unified Metrics Dashboard

### Unified Metrics Aggregation

The system aggregates metrics from all connected APIs:

```typescript
export interface UnifiedMetrics {
  // Product Metrics
  totalProductSales: number;
  totalProductCommissions: number;
  activeProducts: number;
  
  // Social Media Metrics
  totalSocialEngagements: number;
  totalSocialReach: number;
  socialPlatforms: {
    platform: string;
    followers: number;
    engagements: number;
    reach: number;
  }[];
  
  // Email Metrics
  emailsSent: number;
  emailOpenRate: number;
  emailClickRate: number;
  
  // Overall Performance
  totalRevenue: number;
  conversionRate: number;
  roi: number;
}

export async function getUnifiedMetrics(
  dateRange?: { start: string; end: string }
): Promise<UnifiedMetrics> {
  const params = dateRange ? { start: dateRange.start, end: dateRange.end } : {};
  const { data } = await apiClient.get<UnifiedMetrics>(
    '/metrics/unified',
    params
  );
  return data;
}
```

### Real-Time Updates

Metrics are updated in real-time or near-real-time:

- **WebSocket Updates**: Real-time metric updates via Phoenix Channels
- **Polling**: Periodic polling for APIs that don't support webhooks
- **Webhook Callbacks**: External services notify BitNexus of events
- **Caching**: Cache metrics to reduce API calls

## Rate Limiting & Error Handling

### Rate Limiting

Respect API rate limits for all external APIs:

```typescript
interface RateLimit {
  platform: string;
  requestsPerMinute: number;
  requestsPerHour: number;
  requestsPerDay: number;
  currentUsage: number;
  resetAt: string;
}

export async function checkRateLimit(platform: string): Promise<RateLimit> {
  const { data } = await apiClient.get<RateLimit>(
    `/api-connections/${platform}/rate-limit`
  );
  return data;
}
```

### Error Handling

Comprehensive error handling for API failures:

```typescript
interface ApiError {
  code: string;
  message: string;
  platform: string;
  retryable: boolean;
  retryAfter?: number; // seconds
}

export async function handleApiError(error: ApiError): Promise<void> {
  if (error.retryable && error.retryAfter) {
    // Queue for retry
    await queueRetry(error.platform, error.retryAfter);
  } else {
    // Log error and notify user
    await logError(error);
    await notifyUser(error);
  }
}
```

### Retry Logic

Automatic retry for transient failures:

```typescript
async function callApiWithRetry<T>(
  apiCall: () => Promise<T>,
  maxRetries: number = 3
): Promise<T> {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await apiCall();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      
      const retryAfter = getRetryAfter(error);
      await sleep(retryAfter * 1000);
    }
  }
  throw new Error('Max retries exceeded');
}
```

## Connection Management

### Connection Status

Track connection status for all APIs:

```typescript
export interface ApiConnection {
  id: string;
  platform: string;
  type: 'oauth' | 'api_key' | 'webhook';
  status: 'connected' | 'disconnected' | 'error' | 'expired';
  connectedAt: string;
  lastSyncAt?: string;
  errorMessage?: string;
  healthCheck: {
    lastCheck: string;
    status: 'healthy' | 'unhealthy';
    responseTime: number;
  };
}

export async function getConnections(): Promise<ApiConnection[]> {
  const { data } = await apiClient.get<ApiConnection[]>('/api-connections');
  return data;
}

export async function testConnection(connectionId: string): Promise<boolean> {
  const { data } = await apiClient.post<{ success: boolean }>(
    `/api-connections/${connectionId}/test`
  );
  return data.success;
}
```

### Reconnection

Handle connection failures and automatic reconnection:

```typescript
export async function reconnect(connectionId: string): Promise<void> {
  await apiClient.post(`/api-connections/${connectionId}/reconnect`);
}

// Automatic reconnection for expired OAuth tokens
export async function refreshOAuthToken(platform: string): Promise<void> {
  await apiClient.post('/oauth/refresh', { platform });
}
```

## Webhook Integration

### Incoming Webhooks

Receive webhooks from external services:

```typescript
// Webhook endpoint (handled by backend)
POST /webhooks/:platform/:event

// Example: Twitter webhook for new mentions
POST /webhooks/twitter/mention
{
  "tweet_id": "1234567890",
  "user_id": "twitter_user_123",
  "text": "@bitnexus check this out!",
  "timestamp": "2025-12-04T10:30:00Z"
}
```

### Outgoing Webhooks

Send webhooks to external services (via n8n):

- Product updates
- Commission notifications
- Event triggers

## Best Practices

### 1. Security

- **Never expose API keys in frontend code**
- **Use OAuth when available**
- **Encrypt stored credentials**
- **Rotate API keys regularly**
- **Implement proper authentication**

### 2. Performance

- **Cache API responses when appropriate**
- **Batch API calls when possible**
- **Use pagination for large datasets**
- **Implement request queuing**
- **Monitor API response times**

### 3. Reliability

- **Implement retry logic for transient failures**
- **Use fallback data when APIs are unavailable**
- **Monitor API health**
- **Set appropriate timeouts**
- **Handle rate limits gracefully**

### 4. Error Handling

- **Log all API errors**
- **Provide user-friendly error messages**
- **Implement circuit breakers for failing APIs**
- **Notify users of connection issues**
- **Track error rates**

### 5. Monitoring

- **Track API usage and costs**
- **Monitor response times**
- **Alert on high error rates**
- **Track rate limit usage**
- **Monitor connection health**

## API Integration Services

### Service Structure

```typescript
// src/react-app/services/api-integrations.ts

export class ApiIntegrationService {
  // Product APIs
  async getProductMetrics(productId: string): Promise<ProductMetrics> { }
  async syncProductData(productId: string): Promise<void> { }
  
  // Social Media APIs
  async postToSocial(platform: string, content: SocialContent): Promise<void> { }
  async getSocialMetrics(platform: string): Promise<SocialMetrics> { }
  
  // Contact APIs
  async syncContacts(source: string): Promise<Contact[]> { }
  async createContact(contact: Contact): Promise<Contact> { }
  
  // Calendar APIs
  async createEvent(platform: string, event: CalendarEvent): Promise<void> { }
  async getEvents(platform: string, dateRange: DateRange): Promise<CalendarEvent[]> { }
  
  // Email APIs
  async sendEmail(email: Email): Promise<EmailResult> { }
  async getEmailMetrics(): Promise<EmailMetrics> { }
}
```

## Environment Variables

### Required Variables

```bash
# Product APIs
XMEV_API_KEY=your-xmev-api-key
XMEV_API_URL=https://api.xmev.io

# Social Media APIs (OAuth handled by backend)
TWITTER_CLIENT_ID=your-twitter-client-id
INSTAGRAM_CLIENT_ID=your-instagram-client-id

# Email APIs
SENDGRID_API_KEY=your-sendgrid-api-key
MAILGUN_API_KEY=your-mailgun-api-key

# Calendar APIs
GOOGLE_CALENDAR_CLIENT_ID=your-google-client-id
OUTLOOK_CLIENT_ID=your-outlook-client-id
```

## Testing

### Mock APIs

For development, use mock APIs:

```typescript
// Development mode: Use mock data
if (import.meta.env.DEV) {
  return mockProductMetrics(productId);
}

// Production: Use real API
return await realApiCall(productId);
```

### API Testing

```typescript
// Test API connection
describe('Product API Integration', () => {
  it('should fetch product metrics', async () => {
    const metrics = await getProductMetrics('product-1');
    expect(metrics).toHaveProperty('totalSales');
    expect(metrics).toHaveProperty('conversionRate');
  });
  
  it('should handle API errors gracefully', async () => {
    await expect(getProductMetrics('invalid-id'))
      .rejects.toThrow('Product not found');
  });
});
```

## Related Documentation

- [API Integration](./api-integration.md) - Backend API communication patterns
- [n8n Integrations](./n8n-integrations.md) - n8n workflow automation
- [Social Platform Integration](../RULES.md#26-social-platform-integration) - Social media integration rules
- [Multi-Product Integration](../RULES.md#25-multi-product--multi-platform-api-integration) - Multi-product API rules

---

**Last Updated**: December 4, 2025
