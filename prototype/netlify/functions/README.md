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

## Setup

### 1. Environment Variables

Configure in Netlify dashboard: Site settings → Environment variables

Required variables:
```
N8N_SOCIAL_CONTENT_WEBHOOK_URL=https://your-n8n-instance.com/webhook/social-content
N8N_CONTACT_SYNC_WEBHOOK_URL=https://your-n8n-instance.com/webhook/contact-sync
N8N_EMAIL_COMPOSE_WEBHOOK_URL=https://your-n8n-instance.com/webhook/email-compose
N8N_AFFILIATE_LINK_WEBHOOK_URL=https://your-n8n-instance.com/webhook/affiliate-link
N8N_OUTREACH_WEBHOOK_URL=https://your-n8n-instance.com/webhook/outreach
N8N_EVENT_WEBHOOK_URL=https://your-n8n-instance.com/webhook/event
N8N_API_KEY=your-n8n-api-key
JWT_SECRET=your-jwt-secret
```

### 2. Local Development

Install Netlify CLI:
```bash
npm install -g netlify-cli
```

Run local development server:
```bash
netlify dev
```

Functions will be available at:
- `http://localhost:8888/.netlify/functions/generate-social-content`
- `http://localhost:8888/.netlify/functions/sync-contacts`
- etc.

### 3. Testing Functions

Test functions locally:
```bash
curl -X POST http://localhost:8888/.netlify/functions/generate-social-content \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "productId": "prod_123",
    "contentType": "tweet",
    "platform": "twitter"
  }'
```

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

---

**Last Updated**: December 4, 2025

For detailed Netlify Functions documentation, see [../docs/deployment-guide.md](../docs/deployment-guide.md) and [../RULES.md](../RULES.md).

