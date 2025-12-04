# n8n Workflow Setup Guide

This guide provides detailed instructions for setting up all n8n workflows that integrate with BitNexus Netlify Functions.

## Overview

Each Netlify Function triggers a corresponding n8n workflow via webhook. This document describes how to configure each workflow in n8n.

## Prerequisites

1. **n8n Instance**: Self-hosted or n8n Cloud account
2. **API Credentials**: 
   - OpenAI/Anthropic API keys (for content generation)
   - Social media platform API keys (Twitter, Instagram, TikTok, etc.)
   - Email service API keys (SendGrid, Mailgun, etc.)
   - Calendar API credentials (Google Calendar, Outlook)
3. **Webhook URLs**: Each workflow needs a unique webhook URL

## Workflow Setup

### 1. Social Content Generation Workflow

**Purpose**: Generate social media content (tweets, Instagram posts, TikTok videos) using AI.

**Webhook Path**: `/webhook/social-content`  
**Webhook Method**: `POST`

#### Workflow Steps

1. **Webhook Node** (Trigger)
   - **Path**: `/webhook/social-content`
   - **Method**: `POST`
   - **Response Mode**: `Last Node`
   - **Authentication**: API Key (optional but recommended)

2. **Set Node** - Extract Input Data
   - Extract from webhook body:
     - `productId`
     - `contentType` (tweet, instagram_post, tiktok_video)
     - `platform` (twitter, instagram, tiktok)
     - `tone` (professional, casual, energetic)
     - `userId`
     - `tenantId`

3. **HTTP Request Node** - Get Product Information
   - **Method**: `GET`
   - **URL**: `{{$env.BITNEXUS_API_URL}}/api/v1/products/{{$json.productId}}`
   - **Headers**: 
     - `Authorization: Bearer {{$env.BITNEXUS_API_KEY}}`
     - `X-Tenant-ID: {{$json.tenantId}}`
   - Extract: `name`, `description`, `grade`, `commissionRate`

4. **Function Node** - Format AI Prompt
   ```javascript
   const product = $input.item.json;
   const contentType = $('Set Node').item.json.contentType;
   const platform = $('Set Node').item.json.platform;
   const tone = $('Set Node').item.json.tone;
   
   const prompt = `Generate a ${contentType} for ${platform} about this product:
   
   Product: ${product.name}
   Description: ${product.description}
   Commission Rate: ${product.commissionRate}%
   
   Tone: ${tone}
   Platform: ${platform}
   Content Type: ${contentType}
   
   Requirements:
   - Engaging and authentic
   - Include relevant hashtags
   - Include call-to-action
   - Platform-specific formatting
   `;
   
   return { prompt, product, contentType, platform, tone };
   ```

5. **HTTP Request Node** - Call OpenAI API
   - **Method**: `POST`
   - **URL**: `https://api.openai.com/v1/chat/completions`
   - **Headers**:
     - `Authorization: Bearer {{$env.OPENAI_API_KEY}}`
     - `Content-Type: application/json`
   - **Body**:
     ```json
     {
       "model": "gpt-4",
       "messages": [
         {
           "role": "system",
           "content": "You are a social media content creator specializing in affiliate marketing."
         },
         {
           "role": "user",
           "content": "{{$json.prompt}}"
         }
       ],
       "temperature": 0.7,
       "max_tokens": 500
     }
     ```

6. **Function Node** - Format Response
   ```javascript
   const aiResponse = $input.item.json;
   const content = aiResponse.choices[0].message.content;
   const metadata = {
     tokensUsed: aiResponse.usage.total_tokens,
     model: aiResponse.model,
     generatedAt: new Date().toISOString(),
     workflowId: $workflow.id
   };
   
   return {
     success: true,
     content: content,
     metadata: metadata
   };
   ```

7. **Respond to Webhook Node**
   - Return formatted response

#### Expected Input
```json
{
  "productId": "prod_123",
  "contentType": "tweet",
  "platform": "twitter",
  "tone": "professional",
  "userId": "user_456",
  "tenantId": "tenant_1"
}
```

#### Expected Output
```json
{
  "success": true,
  "content": "Check out this amazing product! 🚀 #AffiliateMarketing",
  "metadata": {
    "tokensUsed": 150,
    "model": "gpt-4",
    "generatedAt": "2025-12-04T10:30:00Z",
    "workflowId": "workflow_123"
  }
}
```

---

### 2. Contact Sync Workflow

**Purpose**: Sync contacts from multiple sources (Google, Outlook, Twitter, CRM systems).

**Webhook Path**: `/webhook/contact-sync`  
**Webhook Method**: `POST`

#### Workflow Steps

1. **Webhook Node** (Trigger)
   - **Path**: `/webhook/contact-sync`
   - **Method**: `POST`

2. **Set Node** - Extract Input
   - Extract: `sources` (array), `mergeDuplicates`, `userId`, `tenantId`

3. **Split In Batches Node**
   - Split `sources` array into individual items

4. **Switch Node** - Route by Source Type
   - Routes: `google`, `outlook`, `twitter`, `linkedin`, `crm`

5. **Google Contacts Path**
   - **HTTP Request Node** - Google People API
     - **Method**: `GET`
     - **URL**: `https://people.googleapis.com/v1/people/me/connections`
     - **Headers**: `Authorization: Bearer {{$env.GOOGLE_ACCESS_TOKEN}}`
   - **Function Node** - Format Google Contacts
     ```javascript
     const connections = $input.item.json.connections || [];
     return connections.map(conn => ({
       source: 'google',
       name: conn.names?.[0]?.displayName,
       email: conn.emailAddresses?.[0]?.value,
       phone: conn.phoneNumbers?.[0]?.value,
       company: conn.organizations?.[0]?.name
     }));
     ```

6. **Outlook Contacts Path**
   - **HTTP Request Node** - Microsoft Graph API
     - **Method**: `GET`
     - **URL**: `https://graph.microsoft.com/v1.0/me/contacts`
     - **Headers**: `Authorization: Bearer {{$env.OUTLOOK_ACCESS_TOKEN}}`
   - **Function Node** - Format Outlook Contacts

7. **Twitter Contacts Path**
   - **HTTP Request Node** - Twitter API
     - **Method**: `GET`
     - **URL**: `https://api.twitter.com/2/users/me/following`
     - **Headers**: `Authorization: Bearer {{$env.TWITTER_BEARER_TOKEN}}`
   - **Function Node** - Format Twitter Contacts

8. **Merge Node** - Combine All Contacts
   - Merge results from all source paths

9. **Function Node** - Deduplicate Contacts
   ```javascript
   const contacts = $input.all();
   const seen = new Set();
   const unique = [];
   
   for (const contact of contacts) {
     const key = `${contact.email || contact.phone || contact.name}`;
     if (!seen.has(key)) {
       seen.add(key);
       unique.push(contact);
     }
   }
   
   return unique;
   ```

10. **HTTP Request Node** - Save to BitNexus API
    - **Method**: `POST`
    - **URL**: `{{$env.BITNEXUS_API_URL}}/api/v1/contacts/sync`
    - **Body**: `{{$json}}`

11. **Respond to Webhook Node**
    - Return sync results

#### Expected Input
```json
{
  "sources": ["google", "outlook", "twitter"],
  "mergeDuplicates": true,
  "userId": "user_456",
  "tenantId": "tenant_1"
}
```

#### Expected Output
```json
{
  "success": true,
  "contacts": [...],
  "syncedCount": 150,
  "duplicateCount": 25
}
```

---

### 3. Email Composition Workflow

**Purpose**: Compose marketing emails with video embedding and CTAs.

**Webhook Path**: `/webhook/email-compose`  
**Webhook Method**: `POST`

#### Workflow Steps

1. **Webhook Node** (Trigger)
   - **Path**: `/webhook/email-compose`

2. **Set Node** - Extract Input
   - Extract: `recipients`, `subject`, `videoUrl`, `ctas`, `templateId`, `userId`, `tenantId`

3. **HTTP Request Node** - Get Email Template (if templateId provided)
   - **Method**: `GET`
   - **URL**: `{{$env.BITNEXUS_API_URL}}/api/v1/email-templates/{{$json.templateId}}`

4. **Function Node** - Build Email HTML
   ```javascript
   const template = $('HTTP Request').item.json || {};
   const videoUrl = $('Set Node').item.json.videoUrl;
   const ctas = $('Set Node').item.json.ctas || [];
   
   let html = template.html || `
     <html>
       <body>
         <h1>${$('Set Node').item.json.subject}</h1>
   `;
   
   if (videoUrl) {
     html += `<video src="${videoUrl}" controls width="600"></video>`;
   }
   
   ctas.forEach(cta => {
     html += `<a href="${cta.url}" style="...">${cta.text || cta.type}</a>`;
   });
   
   html += `</body></html>`;
   return { html, subject: $('Set Node').item.json.subject };
   ```

5. **HTTP Request Node** - Send via SendGrid
   - **Method**: `POST`
   - **URL**: `https://api.sendgrid.com/v3/mail/send`
   - **Headers**:
     - `Authorization: Bearer {{$env.SENDGRID_API_KEY}}`
     - `Content-Type: application/json`
   - **Body**:
     ```json
     {
       "personalizations": [{
         "to": {{$('Set Node').item.json.recipients}}
       }],
       "from": {"email": "noreply@bitnexus.com"},
       "subject": "{{$json.subject}}",
       "content": [{
         "type": "text/html",
         "value": "{{$json.html}}"
       }]
     }
     ```

6. **Function Node** - Format Response
   ```javascript
   const sendgridResponse = $input.item.json;
   return {
     success: true,
     emailId: sendgridResponse.id || `email_${Date.now()}`,
     sentCount: $('Set Node').item.json.recipients.length,
     failedCount: 0
   };
   ```

7. **Respond to Webhook Node**

#### Expected Input
```json
{
  "recipients": ["email1@example.com", "email2@example.com"],
  "subject": "Check out this amazing product!",
  "videoUrl": "https://example.com/video.mp4",
  "ctas": [
    {"type": "calendar", "url": "https://calendly.com/meeting"},
    {"type": "webinar", "url": "https://webinar.link"}
  ]
}
```

#### Expected Output
```json
{
  "success": true,
  "emailId": "email_123",
  "sentCount": 2,
  "failedCount": 0
}
```

---

### 4. Affiliate Link Generation Workflow

**Purpose**: Generate unique, trackable affiliate links for products.

**Webhook Path**: `/webhook/affiliate-link`  
**Webhook Method**: `POST`

#### Workflow Steps

1. **Webhook Node** (Trigger)
   - **Path**: `/webhook/affiliate-link`

2. **Set Node** - Extract Input
   - Extract: `productId`, `customSlug`, `utmParams`, `generateQR`, `userId`, `tenantId`

3. **HTTP Request Node** - Get Product Base Link
   - **Method**: `GET`
   - **URL**: `{{$env.BITNEXUS_API_URL}}/api/v1/products/{{$json.productId}}/base-links`
   - Select active base link with lowest usage

4. **Function Node** - Generate Short Code
   ```javascript
   const userId = $('Set Node').item.json.userId;
   const productId = $('Set Node').item.json.productId;
   const customSlug = $('Set Node').item.json.customSlug;
   
   // Generate unique short code
   const shortCode = customSlug || 
     `${productId.substring(0, 4)}${userId.substring(0, 4)}${Date.now().toString(36)}`;
   
   return { shortCode };
   ```

5. **Function Node** - Build Full URL with UTM Parameters
   ```javascript
   const baseLink = $('HTTP Request').item.json.baseUrl;
   const shortCode = $('Function Node').item.json.shortCode;
   const utmParams = $('Set Node').item.json.utmParams || {};
   
   const url = new URL(baseLink);
   url.searchParams.set('ref', shortCode);
   Object.entries(utmParams).forEach(([key, value]) => {
     url.searchParams.set(key, value);
   });
   
   return { fullUrl: url.toString(), shortCode };
   ```

6. **HTTP Request Node** - Create Tracking Link in BitNexus
   - **Method**: `POST`
   - **URL**: `{{$env.BITNEXUS_API_URL}}/api/v1/affiliate/links`
   - **Body**:
     ```json
     {
       "productId": "{{$('Set Node').item.json.productId}}",
       "shortCode": "{{$json.shortCode}}",
       "fullUrl": "{{$json.fullUrl}}",
       "userId": "{{$('Set Node').item.json.userId}}",
       "tenantId": "{{$('Set Node').item.json.tenantId}}"
     }
     ```

7. **IF Node** - Check if QR Code Needed
   - Condition: `{{$('Set Node').item.json.generateQR}} === true`

8. **HTTP Request Node** - Generate QR Code (if needed)
   - **Method**: `GET`
   - **URL**: `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data={{$('Function Node').item.json.fullUrl}}`
   - Or use QR code API service

9. **Function Node** - Format Response
   ```javascript
   const linkData = $('HTTP Request').item.json;
   const qrCodeUrl = $('IF Node').item.json?.qrCodeUrl || null;
   
   return {
     success: true,
     linkId: linkData.id,
     shortCode: linkData.shortCode,
     fullUrl: linkData.fullUrl,
     qrCodeUrl: qrCodeUrl,
     trackingUrl: `${$env.BITNEXUS_TRACKING_URL}/${linkData.shortCode}`
   };
   ```

10. **Respond to Webhook Node**

#### Expected Input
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

#### Expected Output
```json
{
  "success": true,
  "linkId": "link_456",
  "shortCode": "my-custom-link",
  "fullUrl": "https://product.com/?ref=my-custom-link&source=twitter&medium=social",
  "qrCodeUrl": "https://api.qrserver.com/v1/...",
  "trackingUrl": "https://track.bitnexus.com/my-custom-link"
}
```

---

### 5. Outreach Automation Workflow

**Purpose**: Send automated outreach emails and follow-up sequences.

**Webhook Path**: `/webhook/outreach`  
**Webhook Method**: `POST`

#### Workflow Steps

1. **Webhook Node** (Trigger)
   - **Path**: `/webhook/outreach`

2. **Set Node** - Extract Input
   - Extract: `sequenceId`, `recipients`, `templateId`, `delayHours`, `userId`, `tenantId`

3. **HTTP Request Node** - Get Sequence Template
   - **Method**: `GET`
   - **URL**: `{{$env.BITNEXUS_API_URL}}/api/v1/outreach-sequences/{{$json.sequenceId}}`

4. **Split In Batches Node** - Process Recipients
   - Split `recipients` array

5. **HTTP Request Node** - Get Email Template
   - **Method**: `GET`
   - **URL**: `{{$env.BITNEXUS_API_URL}}/api/v1/email-templates/{{$('Set Node').item.json.templateId}}`

6. **Function Node** - Personalize Email
   ```javascript
   const recipient = $input.item.json;
   const template = $('HTTP Request').item.json;
   const sequence = $('HTTP Request').item.json;
   
   // Personalize email content
   let content = template.content;
   content = content.replace('{{name}}', recipient.name || 'there');
   content = content.replace('{{company}}', recipient.company || '');
   
   return {
     recipient: recipient.email,
     subject: template.subject,
     content: content,
     delayHours: $('Set Node').item.json.delayHours
   };
   ```

7. **Schedule Node** - Schedule Email
   - Calculate send time based on `delayHours`
   - Or use delay node for immediate sending

8. **HTTP Request Node** - Send via Email Service
   - **Method**: `POST`
   - **URL**: `https://api.sendgrid.com/v3/mail/send`
   - Send personalized email

9. **Aggregate Node** - Collect Results
   - Count successful sends

10. **Function Node** - Format Response
    ```javascript
    const results = $input.all();
    const successful = results.filter(r => r.success);
    
    return {
      success: true,
      outreachId: `outreach_${Date.now()}`,
      scheduledCount: successful.length,
      failedCount: results.length - successful.length
    };
    ```

11. **Respond to Webhook Node**

#### Expected Input
```json
{
  "sequenceId": "seq_123",
  "recipients": ["email1@example.com", "email2@example.com"],
  "templateId": "template_456",
  "delayHours": 24
}
```

#### Expected Output
```json
{
  "success": true,
  "outreachId": "outreach_789",
  "scheduledCount": 2
}
```

---

### 6. Event Management Workflow

**Purpose**: Create events, send invitations, and manage event lifecycle.

**Webhook Path**: `/webhook/event`  
**Webhook Method**: `POST`

#### Workflow Steps

1. **Webhook Node** (Trigger)
   - **Path**: `/webhook/event`

2. **Set Node** - Extract Input
   - Extract: `eventType`, `title`, `scheduledAt`, `recipients`, `description`, `duration`, `userId`, `tenantId`

3. **Switch Node** - Route by Event Type
   - Routes: `webinar`, `meeting`, `training`

4. **Webinar Path**
   - **HTTP Request Node** - Create Zoom Meeting
     - **Method**: `POST`
     - **URL**: `https://api.zoom.us/v2/users/me/meetings`
     - **Headers**: `Authorization: Bearer {{$env.ZOOM_ACCESS_TOKEN}}`
     - **Body**: Meeting details
   - Extract: `joinUrl`, `meetingId`

5. **Meeting Path**
   - **HTTP Request Node** - Create Google Calendar Event
     - **Method**: `POST`
     - **URL**: `https://www.googleapis.com/calendar/v3/calendars/primary/events`
     - **Headers**: `Authorization: Bearer {{$env.GOOGLE_CALENDAR_TOKEN}}`
   - Extract: `calendarUrl`, `eventId`

6. **Training Path**
   - Similar to webinar but with different configuration

7. **Function Node** - Format Event Data
   ```javascript
   const eventData = $input.item.json;
   return {
     eventId: eventData.id || `event_${Date.now()}`,
     joinUrl: eventData.join_url || eventData.htmlLink,
     calendarUrl: eventData.htmlLink,
     meetingId: eventData.id
   };
   ```

8. **Split In Batches Node** - Process Recipients
   - Split `recipients` array

9. **HTTP Request Node** - Send Invitation Email
   - **Method**: `POST`
   - **URL**: `https://api.sendgrid.com/v3/mail/send`
   - Include event details and join/calendar links

10. **Aggregate Node** - Count Invitations
    - Count successful invitations

11. **Function Node** - Format Response
    ```javascript
    const eventInfo = $('Function Node').item.json;
    const invitationCount = $input.item.json.count;
    
    return {
      success: true,
      eventId: eventInfo.eventId,
      joinUrl: eventInfo.joinUrl,
      calendarUrl: eventInfo.calendarUrl,
      invitedCount: invitationCount
    };
    ```

12. **Respond to Webhook Node**

#### Expected Input
```json
{
  "eventType": "webinar",
  "title": "Product Training Session",
  "scheduledAt": "2025-01-15T14:00:00Z",
  "recipients": ["email1@example.com"],
  "description": "Learn about our new product",
  "duration": 60
}
```

#### Expected Output
```json
{
  "success": true,
  "eventId": "event_123",
  "joinUrl": "https://zoom.us/j/123456789",
  "calendarUrl": "https://calendar.google.com/event?eid=...",
  "invitedCount": 1
}
```

---

## Environment Variables

Configure these in your n8n instance:

```bash
# BitNexus API
BITNEXUS_API_URL=https://api.bitnexus.com
BITNEXUS_API_KEY=your-api-key
BITNEXUS_TRACKING_URL=https://track.bitnexus.com

# AI Services
OPENAI_API_KEY=your-openai-key
ANTHROPIC_API_KEY=your-anthropic-key

# Email Services
SENDGRID_API_KEY=your-sendgrid-key
MAILGUN_API_KEY=your-mailgun-key

# Social Media
TWITTER_BEARER_TOKEN=your-twitter-token
INSTAGRAM_ACCESS_TOKEN=your-instagram-token

# Calendar Services
GOOGLE_CALENDAR_TOKEN=your-google-token
ZOOM_ACCESS_TOKEN=your-zoom-token

# Contact Services
GOOGLE_ACCESS_TOKEN=your-google-token
OUTLOOK_ACCESS_TOKEN=your-outlook-token
```

## Testing Workflows

### Test Webhook Locally

1. Use n8n's webhook testing feature
2. Or use curl:
   ```bash
   curl -X POST http://localhost:5678/webhook/social-content \
     -H "Content-Type: application/json" \
     -d '{
       "productId": "prod_123",
       "contentType": "tweet",
       "platform": "twitter",
       "tone": "professional"
     }'
   ```

### Test from Netlify Function

1. Deploy Netlify Function
2. Call function from frontend
3. Check n8n execution logs
4. Verify workflow completes successfully

## Error Handling

All workflows should include:

1. **Error Node** - Catch errors
2. **Function Node** - Format error response
3. **Respond to Webhook Node** - Return error details

Error response format:
```json
{
  "success": false,
  "error": "Error message",
  "details": "Detailed error information"
}
```

## Best Practices

1. **Always validate input** - Check required fields
2. **Handle errors gracefully** - Return meaningful error messages
3. **Log executions** - Track workflow runs for debugging
4. **Use environment variables** - Never hardcode API keys
5. **Test thoroughly** - Test each workflow path
6. **Monitor performance** - Track execution times
7. **Set timeouts** - Prevent long-running workflows
8. **Use retry logic** - Retry transient failures

---

**Last Updated**: December 4, 2025

**Related Documentation**:
- [n8n Integrations Guide](./n8n-integrations.md)
- [Netlify Functions README](../netlify/functions/README.md)
- [Security Guide](../netlify/functions/SECURITY.md)



