# n8n Integrations Guide

## Overview

The BitNexus prototype integrates with **n8n** (a workflow automation platform) to enable powerful automation capabilities. n8n workflows are triggered from the frontend via Netlify Functions, allowing users to automate content generation, contact syncing, email composition, affiliate link generation, outreach campaigns, and event management.

## Architecture

### Communication Flow

```
Frontend (React) 
    ↓
Netlify Function (Serverless)
    ↓
n8n Webhook (HTTP POST)
    ↓
n8n Workflow Execution
    ↓
External APIs (OpenAI, Social Media, Email, etc.)
    ↓
n8n Workflow Response
    ↓
Netlify Function
    ↓
Frontend (React)
```

### Integration Points

1. **Netlify Functions** (`netlify/functions/`)
   - Serverless functions that act as a bridge between frontend and n8n
   - Handle authentication, request validation, and response formatting
   - Located in `prototype/netlify/functions/`

2. **n8n Workflows**
   - Executed on n8n instance (self-hosted or cloud)
   - Receive webhook triggers from Netlify Functions
   - Process data and call external APIs
   - Return results to Netlify Functions

3. **Environment Variables**
   - n8n webhook URLs stored in Netlify environment variables
   - API keys for n8n authentication
   - Secure configuration management

## Netlify Functions

All n8n integrations are implemented as Netlify Functions. Each function:

- Authenticates requests using JWT tokens
- Validates request payloads
- Calls n8n webhook endpoints
- Handles errors gracefully
- Returns formatted responses

### Available Functions

#### 1. Generate Social Content

**File**: `netlify/functions/generate-social-content.ts`  
**Endpoint**: `/.netlify/functions/generate-social-content`  
**Method**: `POST`

Generates social media content (tweets, Instagram posts, TikTok videos) using AI via n8n workflow.

**Request**:
```json
{
  "productId": "prod_123",
  "contentType": "tweet" | "instagram_post" | "tiktok_video",
  "platform": "twitter" | "instagram" | "tiktok",
  "tone": "professional" | "casual" | "energetic"
}
```

**Response**:
```json
{
  "success": true,
  "content": "Generated content text...",
  "metadata": {
    "tokensUsed": 150,
    "model": "gpt-4",
    "generatedAt": "2025-12-04T10:30:00Z"
  }
}
```

**n8n Workflow**: Calls AI APIs (OpenAI, Anthropic) to generate platform-specific content.

---

#### 2. Sync Contacts

**File**: `netlify/functions/sync-contacts.ts`  
**Endpoint**: `/.netlify/functions/sync-contacts`  
**Method**: `POST`

Syncs contacts from multiple sources (social media, email, CRM systems) via n8n workflow.

**Request**:
```json
{
  "sources": ["twitter", "linkedin", "gmail", "crm"],
  "userId": "user_123",
  "autoSelect": true
}
```

**Response**:
```json
{
  "success": true,
  "contactsSynced": 245,
  "contacts": [
    {
      "id": "contact_1",
      "name": "John Doe",
      "email": "john@example.com",
      "source": "linkedin",
      "tags": ["prospect", "tech"]
    }
  ]
}
```

**n8n Workflow**: Connects to multiple APIs (Twitter, LinkedIn, Gmail, CRM) and syncs contacts.

---

#### 3. Compose Email

**File**: `netlify/functions/compose-email.ts`  
**Endpoint**: `/.netlify/functions/compose-email`  
**Method**: `POST`

Composes marketing emails with video embedding and CTAs via n8n workflow.

**Request**:
```json
{
  "recipients": ["contact_1", "contact_2"],
  "subject": "Check out this amazing product!",
  "body": "Email content...",
  "videoUrl": "https://example.com/video.mp4",
  "ctas": [
    {
      "type": "meeting",
      "url": "https://calendly.com/meeting",
      "text": "Schedule a Call"
    },
    {
      "type": "product",
      "url": "https://example.com/product",
      "text": "View Product"
    }
  ]
}
```

**Response**:
```json
{
  "success": true,
  "emailId": "email_123",
  "sentTo": 2,
  "previewUrl": "https://example.com/preview/email_123"
}
```

**n8n Workflow**: Composes email with rich content, embeds video, adds CTAs, and prepares for sending.

---

#### 4. Generate Affiliate Link (CRITICAL)

**File**: `netlify/functions/generate-affiliate-link.ts`  
**Endpoint**: `/.netlify/functions/generate-affiliate-link`  
**Method**: `POST`

**CRITICAL**: Generates unique, trackable affiliate links between products and users via n8n workflow.

**Request**:
```json
{
  "productId": "prod_123",
  "customSlug": "my-custom-link",
  "utmParams": {
    "source": "twitter",
    "medium": "social",
    "campaign": "summer2024"
  },
  "generateQR": true
}
```

**Response**:
```json
{
  "success": true,
  "linkId": "link_456",
  "shortCode": "abc123",
  "fullUrl": "https://example.com/product?ref=abc123",
  "qrCodeUrl": "https://example.com/qr/abc123",
  "trackingUrl": "https://bitnexus.com/r/abc123"
}
```

**n8n Workflow**: Generates unique affiliate links, creates short URLs, generates QR codes, and sets up tracking.

---

#### 5. Send Outreach

**File**: `netlify/functions/send-outreach.ts`  
**Endpoint**: `/.netlify/functions/send-outreach`  
**Method**: `POST`

Sends automated outreach and follow-up emails via n8n workflow.

**Request**:
```json
{
  "contactIds": ["contact_1", "contact_2"],
  "sequenceId": "seq_123",
  "templateId": "template_456",
  "scheduleFollowUps": true,
  "followUpDays": [3, 7, 14]
}
```

**Response**:
```json
{
  "success": true,
  "emailsSent": 2,
  "followUpsScheduled": 6,
  "sequenceId": "seq_123"
}
```

**n8n Workflow**: Sends initial emails and schedules automated follow-ups based on sequence configuration.

---

#### 6. Trigger Event

**File**: `netlify/functions/trigger-event.ts`  
**Endpoint**: `/.netlify/functions/trigger-event`  
**Method**: `POST`

Creates and manages events, sends invitations via n8n workflow.

**Request**:
```json
{
  "eventName": "Product Launch Webinar",
  "eventDate": "2025-12-15T14:00:00Z",
  "duration": 60,
  "invitees": ["contact_1", "contact_2"],
  "calendarIntegration": "google",
  "sendInvitations": true
}
```

**Response**:
```json
{
  "success": true,
  "eventId": "event_789",
  "calendarEventId": "cal_abc123",
  "invitationsSent": 2,
  "eventUrl": "https://zoom.us/j/123456789"
}
```

**n8n Workflow**: Creates calendar events, sends invitations, and manages RSVPs.

---

## Setup & Configuration

### 1. Environment Variables

Configure in Netlify dashboard: **Site settings → Environment variables**

**Required Variables**:
```bash
# n8n Webhook URLs
N8N_SOCIAL_CONTENT_WEBHOOK_URL=https://your-n8n-instance.com/webhook/social-content
N8N_CONTACT_SYNC_WEBHOOK_URL=https://your-n8n-instance.com/webhook/contact-sync
N8N_EMAIL_COMPOSE_WEBHOOK_URL=https://your-n8n-instance.com/webhook/email-compose
N8N_AFFILIATE_LINK_WEBHOOK_URL=https://your-n8n-instance.com/webhook/affiliate-link
N8N_OUTREACH_WEBHOOK_URL=https://your-n8n-instance.com/webhook/outreach
N8N_EVENT_WEBHOOK_URL=https://your-n8n-instance.com/webhook/event

# n8n Authentication
N8N_API_KEY=your-n8n-api-key

# JWT Secret (for token verification)
JWT_SECRET=your-jwt-secret
```

### 2. Local Development

**Install Netlify CLI**:
```bash
npm install -g netlify-cli
```

**Create `.env` file** (for local development):
```bash
# Copy from .env.example
cp .env.example .env

# Add n8n webhook URLs
N8N_SOCIAL_CONTENT_WEBHOOK_URL=http://localhost:5678/webhook/social-content
N8N_CONTACT_SYNC_WEBHOOK_URL=http://localhost:5678/webhook/contact-sync
# ... etc
```

**Run local development server**:
```bash
netlify dev
```

Functions will be available at:
- `http://localhost:8888/.netlify/functions/generate-social-content`
- `http://localhost:8888/.netlify/functions/sync-contacts`
- etc.

### 3. Testing Functions

**Test locally**:
```bash
curl -X POST http://localhost:8888/.netlify/functions/generate-social-content \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "productId": "prod_123",
    "contentType": "tweet",
    "platform": "twitter",
    "tone": "professional"
  }'
```

## Frontend Integration

### React Component Example

```typescript
import { useState } from 'react';

function SocialContentGenerator() {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerateContent = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/.netlify/functions/generate-social-content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: selectedProduct.id,
          contentType: 'tweet',
          platform: 'twitter',
          tone: 'professional',
        }),
      });

      const data = await response.json();
      if (data.success) {
        setContent(data.content);
      } else {
        console.error('Failed to generate content:', data.error);
      }
    } catch (error) {
      console.error('Error generating content:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button onClick={handleGenerateContent} disabled={loading}>
        {loading ? 'Generating...' : 'Generate Content'}
      </button>
      {content && <div>{content}</div>}
    </div>
  );
}
```

## n8n Workflow Setup

### Workflow Structure

Each n8n workflow should follow this structure:

1. **Webhook Trigger** - Receives POST request from Netlify Function
2. **Data Validation** - Validates incoming payload
3. **Processing Nodes** - Execute workflow logic
4. **External API Calls** - Call third-party services
5. **Response Formatting** - Format response for Netlify Function
6. **Error Handling** - Handle errors gracefully

### Example: Social Content Generation Workflow

```
1. Webhook (POST) - Receive request
   ↓
2. Set Node - Extract productId, contentType, platform, tone
   ↓
3. HTTP Request - Get product information from BitNexus API
   ↓
4. Function Node - Format prompt for AI
   ↓
5. HTTP Request - Call OpenAI API (or Anthropic)
   ↓
6. Function Node - Format content for platform
   ↓
7. Response Node - Return formatted content
```

**For complete workflow setup instructions**, including detailed node configurations, code examples, and testing procedures, see [n8n Workflow Setup Guide](./n8n-workflow-setup.md).

### Workflow Configuration

**Webhook Settings**:
- Method: `POST`
- Path: `/webhook/social-content` (or appropriate path)
- Authentication: API Key (optional, but recommended)
- Response Mode: `Last Node`

**Response Format**:
All workflows should return JSON in this format:
```json
{
  "success": true,
  "data": {
    // Workflow-specific data
  },
  "metadata": {
    "workflowId": "workflow_123",
    "executionTime": 2.5,
    "timestamp": "2025-12-04T10:30:00Z"
  }
}
```

## Security

### Authentication

1. **JWT Token Verification**
   - All Netlify Functions verify JWT tokens from requests
   - Tokens contain `userId` and `tenantId` for multi-tenant isolation
   - Invalid tokens return `401 Unauthorized`

2. **n8n API Key**
   - n8n webhook URLs can be protected with API keys
   - API key sent in `Authorization: Bearer <key>` header
   - Stored in Netlify environment variables (never in code)

3. **Webhook Security**
   - Use HTTPS for all webhook URLs
   - Consider IP whitelisting for n8n instance
   - Implement webhook signature verification (optional)

### Data Protection

- **Sensitive Data**: Never log sensitive data (API keys, tokens, passwords)
- **Environment Variables**: All secrets stored in Netlify environment variables
- **HTTPS Only**: All communications over HTTPS
- **Rate Limiting**: Implement rate limiting in n8n workflows

## Error Handling

### Netlify Function Error Responses

**400 Bad Request**:
```json
{
  "error": "Missing required fields: productId, contentType, platform"
}
```

**401 Unauthorized**:
```json
{
  "error": "Unauthorized"
}
```

**500 Internal Server Error**:
```json
{
  "error": "n8n workflow failed",
  "details": "Error message from n8n"
}
```

### n8n Workflow Error Handling

1. **Try-Catch Nodes**: Wrap critical operations in try-catch
2. **Error Workflows**: Create dedicated error handling workflows
3. **Retry Logic**: Implement retry for transient failures
4. **Logging**: Log all errors for debugging
5. **Notifications**: Send alerts for critical failures

## Activity Tracking

All function executions should be tracked in user activity logs:

- **Function Name**: Which Netlify Function was called
- **User ID**: Who triggered the function
- **Tenant ID**: Which tenant the user belongs to
- **Request Parameters**: What data was sent
- **Success/Failure Status**: Whether the operation succeeded
- **Timestamp**: When the operation occurred
- **n8n Workflow ID**: Which n8n workflow was executed (if available)

**Example Activity Log Entry**:
```json
{
  "action": "social_content_generated",
  "userId": "user_123",
  "tenantId": "tenant_1",
  "details": {
    "productId": "prod_123",
    "contentType": "tweet",
    "platform": "twitter",
    "workflowId": "workflow_456"
  },
  "timestamp": "2025-12-04T10:30:00Z",
  "status": "success"
}
```

## Best Practices

### 1. Request Validation

Always validate request payloads in Netlify Functions:
```typescript
if (!productId || !contentType || !platform) {
  return {
    statusCode: 400,
    body: JSON.stringify({ error: 'Missing required fields' }),
  };
}
```

### 2. Timeout Handling

Set appropriate timeouts for n8n workflow calls:
```typescript
const controller = new AbortController();
const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 seconds

const response = await fetch(n8nWebhookUrl, {
  signal: controller.signal,
  // ... other options
});

clearTimeout(timeoutId);
```

### 3. Retry Logic

Implement retry logic for transient failures:
```typescript
async function callN8nWithRetry(url, payload, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch(url, { /* ... */ });
      if (response.ok) return await response.json();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await sleep(1000 * (i + 1)); // Exponential backoff
    }
  }
}
```

### 4. Response Caching

Cache n8n workflow responses when appropriate:
```typescript
// Cache product information for 5 minutes
const cacheKey = `product_${productId}`;
const cached = await cache.get(cacheKey);
if (cached) return cached;

const result = await callN8nWorkflow(/* ... */);
await cache.set(cacheKey, result, 300); // 5 minutes
return result;
```

## Monitoring & Debugging

### Logging

All Netlify Functions should log:
- Request received (with sanitized data)
- n8n workflow call initiated
- n8n workflow response received
- Errors and exceptions
- Execution time

### Metrics to Track

- **Function Invocations**: Number of times each function is called
- **Success Rate**: Percentage of successful executions
- **Average Execution Time**: How long workflows take
- **Error Rate**: Frequency of errors
- **n8n Workflow Performance**: Response times from n8n

### Debugging Tips

1. **Check Netlify Function Logs**: View logs in Netlify dashboard
2. **Check n8n Execution Logs**: View workflow executions in n8n UI
3. **Test Webhooks Locally**: Use tools like ngrok to test locally
4. **Validate Payloads**: Use JSON validators to check payload structure
5. **Monitor Environment Variables**: Ensure all variables are set correctly

## Production Deployment

### Checklist

- [ ] All environment variables configured in Netlify
- [ ] n8n instance accessible from Netlify Functions
- [ ] HTTPS enabled for all webhook URLs
- [ ] API keys rotated and secured
- [ ] Error handling tested
- [ ] Activity tracking implemented
- [ ] Monitoring and alerts configured
- [ ] Rate limiting implemented
- [ ] Documentation updated

### Performance Optimization

1. **Async Processing**: Use async/await for all n8n calls
2. **Connection Pooling**: Reuse HTTP connections when possible
3. **Payload Optimization**: Minimize payload size
4. **Caching**: Cache frequently accessed data
5. **Batch Operations**: Batch multiple operations when possible

## Related Documentation

- **[n8n Workflow Setup Guide](./n8n-workflow-setup.md)** - **NEW**: Detailed step-by-step workflow configuration instructions
- [Netlify Functions README](../netlify/functions/README.md) - Detailed function documentation
- [Deployment Guide](./deployment-guide.md) - Netlify deployment instructions
- [API Integration](./api-integration.md) - API integration patterns
- [RULES.md](../RULES.md) - Section 22: Netlify Functions & n8n Integration
- [Technical Stack Part 3](../../docs/bitnexus-tech-stack-part3.md) - n8n workflow specifications

## Future Enhancements

1. **Webhook Callbacks**: n8n workflows call back to BitNexus API
2. **Real-time Updates**: WebSocket notifications for workflow completion
3. **Workflow Templates**: Pre-built workflow templates for common tasks
4. **Workflow Marketplace**: Share and reuse workflows
5. **Advanced Scheduling**: Complex scheduling and conditional workflows
6. **Multi-tenant Workflows**: Tenant-specific workflow configurations
7. **Workflow Analytics**: Track workflow performance and usage

---

**Related Documentation**:
- [n8n Workflow Setup Guide](./n8n-workflow-setup.md) - Detailed workflow configuration instructions
- [Netlify Functions README](../netlify/functions/README.md) - Function implementation details
- [Security Guide](../netlify/functions/SECURITY.md) - Security features and best practices

---

**Last Updated**: December 4, 2025

