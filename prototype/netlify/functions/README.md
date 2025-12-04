# Netlify Functions for BitNexus Prototype

This directory contains Netlify Functions (serverless functions) that integrate with n8n workflows to enable automated content generation, contact syncing, email composition, and other workflow automations.

## Overview

Netlify Functions allow us to execute server-side code that can:
- Trigger n8n workflows from frontend button clicks
- Handle secure API calls to external services
- Process data before sending to n8n
- Return results to the frontend

## Functions

### `generate-social-content.ts`
Generates social media content (tweets, Instagram posts, TikTok videos) via n8n workflow.

**Trigger**: Frontend button click (e.g., "Generate Content" button)

**Request**:
```json
{
  "productId": "prod_123",
  "contentType": "tweet",
  "platform": "twitter",
  "tone": "professional"
}
```

**Response**:
```json
{
  "success": true,
  "content": "Generated content text...",
  "metadata": { ... }
}
```

### `sync-contacts.ts`
Syncs contacts from multiple sources (social media, email, CRM) via n8n workflow.

### `compose-email.ts`
Composes marketing emails with video embedding via n8n workflow.

### `generate-affiliate-link.ts`
**CRITICAL**: Generates affiliate links between products and users via n8n workflow.

### `send-outreach.ts`
Sends automated outreach and follow-up emails via n8n workflow.

### `trigger-event.ts`
Creates and manages events, sends invitations via n8n workflow.

## Directory Structure

```
netlify/functions/
├── __tests__/              # Test files
│   ├── helpers.ts          # Test utilities
│   ├── setup.ts            # Test setup
│   └── *.test.ts           # Function tests
├── utils/                  # Shared utilities
│   ├── auth.ts             # Authentication helpers
│   ├── activity.ts         # Activity tracking
│   ├── errors.ts           # Error handling
│   └── n8n.ts              # n8n integration helpers
├── generate-social-content.ts
├── sync-contacts.ts
├── compose-email.ts
├── generate-affiliate-link.ts
├── send-outreach.ts
├── trigger-event.ts
├── package.json            # Function dependencies
├── jest.config.js          # Jest configuration
└── README.md               # This file
```

## Setup

### 1. Environment Variables

#### Production (Netlify Dashboard)

Configure in Netlify dashboard: **Site settings → Environment variables**

Required variables:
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
JWT_SECRET=your-jwt-secret-key-change-in-production
```

#### Local Development

Create `.env` file in project root (copy from `.env.example`):

```bash
# Local n8n instance URLs
N8N_SOCIAL_CONTENT_WEBHOOK_URL=http://localhost:5678/webhook/social-content
N8N_CONTACT_SYNC_WEBHOOK_URL=http://localhost:5678/webhook/contact-sync
N8N_EMAIL_COMPOSE_WEBHOOK_URL=http://localhost:5678/webhook/email-compose
N8N_AFFILIATE_LINK_WEBHOOK_URL=http://localhost:5678/webhook/affiliate-link
N8N_OUTREACH_WEBHOOK_URL=http://localhost:5678/webhook/outreach
N8N_EVENT_WEBHOOK_URL=http://localhost:5678/webhook/event

# Local n8n API key
N8N_API_KEY=your-local-n8n-api-key

# JWT Secret for local testing
JWT_SECRET=local-dev-secret-key
```

### 2. Local Development

#### Prerequisites

1. **Install Netlify CLI** (globally or as dev dependency):
   ```bash
   npm install -g netlify-cli
   # OR
   npm install --save-dev netlify-cli
   ```

2. **Install function dependencies**:
   ```bash
   cd netlify/functions
   npm install
   ```

#### Running Functions Locally

From project root:
```bash
npm run functions:dev
# OR
netlify dev
```

This will:
- Start local development server on `http://localhost:8888`
- Load environment variables from `.env` file
- Make functions available at `/.netlify/functions/[function-name]`
- Hot-reload on function changes

#### Function URLs (Local)

- `http://localhost:8888/.netlify/functions/generate-social-content`
- `http://localhost:8888/.netlify/functions/sync-contacts`
- `http://localhost:8888/.netlify/functions/compose-email`
- `http://localhost:8888/.netlify/functions/generate-affiliate-link`
- `http://localhost:8888/.netlify/functions/send-outreach`
- `http://localhost:8888/.netlify/functions/trigger-event`

#### Testing Functions Locally

**Using curl**:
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

**Using JavaScript/TypeScript**:
```typescript
const response = await fetch('http://localhost:8888/.netlify/functions/generate-social-content', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
  },
  body: JSON.stringify({
    productId: 'prod_123',
    contentType: 'tweet',
    platform: 'twitter',
  }),
});

const data = await response.json();
```

### 3. Function Testing Framework

#### Running Tests

From project root:
```bash
npm run functions:test
# OR
cd netlify/functions && npm test
```

Watch mode:
```bash
npm run functions:test:watch
```

Coverage:
```bash
cd netlify/functions && npm run test:coverage
```

#### Writing Tests

Tests are located in `netlify/functions/__tests__/`:

```typescript
import { describe, it, expect } from '@jest/globals';
import { handler } from '../generate-social-content';
import { createAuthenticatedEvent, createMockContext } from './helpers';

describe('generate-social-content', () => {
  it('should handle valid requests', async () => {
    const event = createAuthenticatedEvent('POST', {
      productId: 'prod_123',
      contentType: 'tweet',
      platform: 'twitter',
    });
    const context = createMockContext();
    
    const response = await handler(event, context);
    expect(response.statusCode).toBe(200);
  });
});
```

#### Test Helpers

Useful test utilities in `__tests__/helpers.ts`:
- `createMockEvent()` - Create mock HandlerEvent
- `createMockContext()` - Create mock HandlerContext
- `createTestToken()` - Generate test JWT tokens
- `createAuthenticatedEvent()` - Create authenticated request event
- `setMockEnv()` / `clearMockEnv()` - Manage environment variables

## Frontend Integration

Call functions from React components:

```typescript
const handleGenerateContent = async () => {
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
    // Handle generated content
    setGeneratedContent(data.content);
  }
};
```

## n8n Workflow Setup

Each function triggers a corresponding n8n workflow:

1. **Social Content Generation**: n8n workflow that calls AI APIs (OpenAI, Anthropic) to generate content
2. **Contact Syncing**: n8n workflow that syncs contacts from multiple sources
3. **Email Composition**: n8n workflow that composes emails with video embedding
4. **Affiliate Link Generation**: n8n workflow that generates affiliate links
5. **Outreach**: n8n workflow that sends automated outreach emails
6. **Event Management**: n8n workflow that manages events and sends invitations

## Security

- All functions verify JWT tokens from requests
- API keys stored in Netlify environment variables (never in code)
- n8n webhook URLs and API keys secured via environment variables
- All function executions logged for audit

## Error Handling

All functions include comprehensive error handling:
- Invalid requests return 400 status
- Authentication failures return 401 status
- n8n workflow failures return 500 status with error details
- All errors logged for debugging

## Activity Tracking

All function executions should be tracked in user activity logs:
- Function name
- User ID and tenant ID
- Request parameters
- Success/failure status
- Timestamp

## Deployment Configuration

### netlify.toml

Functions are configured in `netlify.toml`:

```toml
[build]
  functions = "netlify/functions"

[functions]
  node_version = "18"
  timeout = 30
  memory = 1024
  directory = "netlify/functions"
```

### Function Deployment

Functions are automatically deployed when you push to your connected Git repository:
1. Netlify detects changes
2. Runs build command (`npm run build`)
3. Deploys functions from `netlify/functions/`
4. Functions are available at `/.netlify/functions/[name]`

## Utilities

### Authentication (`utils/auth.ts`)

```typescript
import { authenticateRequest } from './utils/auth';

const user = authenticateRequest(event.headers.authorization);
// Returns: { userId, tenantId, email, role }
```

### Error Handling (`utils/errors.ts`)

```typescript
import { createErrorResponse, handleFunctionError } from './utils/errors';

// Create standardized error
return createErrorResponse(400, 'Invalid request');

// Handle errors consistently
try {
  // ... function logic
} catch (error) {
  return handleFunctionError(error);
}
```

### n8n Integration (`utils/n8n.ts`)

```typescript
import { callN8nWebhook, getN8nWebhookUrl } from './utils/n8n';

const webhookUrl = getN8nWebhookUrl('N8N_SOCIAL_CONTENT_WEBHOOK_URL');
const result = await callN8nWebhook(
  { url: webhookUrl, apiKey: process.env.N8N_API_KEY },
  { productId, contentType, platform },
  userContext
);
```

### Activity Tracking (`utils/activity.ts`)

```typescript
import { trackActivity } from './utils/activity';

await trackActivity(
  'generate-social-content',
  user,
  'social_content_generated',
  { productId, contentType, platform },
  true
);
```

## Best Practices

1. **Always authenticate requests** - Use `authenticateRequest()` from utils
2. **Handle errors consistently** - Use `handleFunctionError()` for all errors
3. **Track activities** - Log all function executions for audit
4. **Validate input** - Check required fields before processing
5. **Use environment variables** - Never hardcode secrets or URLs
6. **Test locally** - Use `netlify dev` before deploying
7. **Write tests** - Test all function logic and error cases
8. **Include user context** - Pass userId and tenantId to n8n workflows

## Troubleshooting

### Functions not found
- Ensure `netlify.toml` has correct `functions` directory path
- Check that functions are in `netlify/functions/` directory
- Verify function files export `handler` function

### Environment variables not working
- Check `.env` file exists for local development
- Verify variables are set in Netlify dashboard for production
- Restart `netlify dev` after changing `.env` file

### n8n webhook failures
- Verify webhook URLs are correct
- Check n8n instance is running and accessible
- Ensure API key is valid
- Check n8n workflow is active

### Authentication errors
- Verify JWT_SECRET matches between frontend and functions
- Check token is included in Authorization header
- Ensure token hasn't expired

## Security

All functions implement comprehensive security features:
- **JWT Verification**: All requests authenticated via JWT tokens
- **Rate Limiting**: Per-user, per-function rate limits
- **API Key Management**: Secure API key handling with rotation support
- **Webhook Signature Verification**: Verify n8n webhook responses

See [SECURITY.md](./SECURITY.md) for detailed security documentation.

---

**Last Updated**: December 4, 2025

For detailed Netlify Functions documentation, see:
- [Security Guide](./SECURITY.md) - Security features and best practices
- [Local Development Guide](./LOCAL_DEVELOPMENT.md) - Local setup and testing
- [Deployment Guide](../docs/deployment-guide.md) - Production deployment
- [n8n Integrations](../docs/n8n-integrations.md) - n8n workflow integration
- [Development Guide](../docs/development-guide.md) - Development practices
- [RULES.md](../RULES.md) - Project rules and conventions

