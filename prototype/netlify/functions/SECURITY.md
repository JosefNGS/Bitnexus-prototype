# Security Guide for Netlify Functions

This document covers security features implemented in Netlify Functions, including authentication, rate limiting, API key management, and webhook signature verification.

## Security Features

### 1. JWT Verification

All functions verify JWT tokens from incoming requests to authenticate users.

**Implementation:**
- Uses `authenticateRequest()` from `utils/auth.ts`
- Verifies token signature using `JWT_SECRET`
- Extracts user context (userId, tenantId, email, role)
- Handles token expiration and invalid tokens

**Usage:**
```typescript
import { authenticateRequest } from './utils/auth';

const user = authenticateRequest(event.headers.authorization);
// Returns: { userId, tenantId, email, role }
```

**Error Responses:**
- `401 Unauthorized` - Missing or invalid token
- `401 Unauthorized` - Token expired

### 2. Rate Limiting

Functions implement rate limiting to prevent abuse and ensure fair usage.

**Configuration:**
Each function has configurable rate limits:
- `generate-social-content`: 50 requests/minute
- `sync-contacts`: 10 requests/minute
- `compose-email`: 20 requests/minute
- `generate-affiliate-link`: 100 requests/minute
- `send-outreach`: 30 requests/minute
- `trigger-event`: 20 requests/minute

**Rate Limit Headers:**
Responses include rate limit information:
- `X-RateLimit-Limit`: Maximum requests allowed
- `X-RateLimit-Remaining`: Remaining requests in window
- `X-RateLimit-Reset`: When the limit resets (ISO timestamp)

**Error Response:**
```json
{
  "success": false,
  "error": "Rate limit exceeded",
  "retryAfter": 45
}
```
Status: `429 Too Many Requests`

**Implementation:**
- In-memory store for serverless functions
- Per-user, per-function rate limiting
- Automatic cleanup of expired entries
- For production, consider Redis-based rate limiting

### 3. API Key Management

Secure API key management for n8n and external services.

**Features:**
- Environment variable-based storage
- Fallback key support for rotation
- Key format validation
- Masked logging (never log full keys)

**Usage:**
```typescript
import { getN8nApiKeyWithFallback } from './utils/apiKeys';

const apiKey = getN8nApiKeyWithFallback();
// Uses primary key, falls back to N8N_API_KEY_FALLBACK if needed
```

**Environment Variables:**
- `N8N_API_KEY` - Primary n8n API key
- `N8N_API_KEY_FALLBACK` - Fallback key (for rotation)
- `N8N_WEBHOOK_SECRET` - Secret for webhook signature verification

**Key Rotation:**
1. Add new key to `N8N_API_KEY_FALLBACK`
2. Verify new key works
3. Update `N8N_API_KEY` with new key
4. Remove old key after verification period

### 4. Webhook Signature Verification

Verify webhook responses from n8n to ensure authenticity.

**Implementation:**
- HMAC-SHA256 signature verification
- Constant-time comparison (prevents timing attacks)
- Configurable via `N8N_WEBHOOK_SECRET`

**Usage:**
```typescript
import { verifyN8nWebhookSignature } from './utils/webhook';

const isValid = verifyN8nWebhookSignature(responseBody, responseHeaders);
```

**Configuration:**
Set `N8N_WEBHOOK_SECRET` in environment variables. If not set, signature verification is skipped (not recommended for production).

**Supported Headers:**
- `x-n8n-signature`
- `x-signature`
- `x-hub-signature-256`
- `signature`

## Security Middleware

The `withSecurity()` middleware wraps functions to provide:
- Automatic JWT verification
- Rate limiting
- Security context injection
- Standardized error handling

**Usage:**
```typescript
import { withSecurity, SecurityContext } from './middleware/security';

async function handler(
  event: HandlerEvent,
  context: HandlerContext,
  security: SecurityContext
) {
  // security.user contains authenticated user
  // security.rateLimitResult contains rate limit info
  // ... function logic
}

export const handler = withSecurity(handler, 'function-name');
```

## Request Validation

### Method Validation
```typescript
import { validateMethod } from './middleware/security';

const methodCheck = validateMethod(event, ['POST']);
if (!methodCheck.valid) {
  return methodCheck.error!;
}
```

### Body Validation
```typescript
import { validateBody } from './middleware/security';

const bodyCheck = validateBody(body, ['productId', 'contentType', 'platform']);
if (!bodyCheck.valid) {
  return bodyCheck.error!;
}
```

## Best Practices

### 1. Always Use Security Middleware
Wrap all functions with `withSecurity()` to ensure authentication and rate limiting.

### 2. Validate All Inputs
- Validate HTTP methods
- Validate required fields in request body
- Sanitize user input
- Check data types and formats

### 3. Never Log Sensitive Data
- Never log API keys, tokens, or passwords
- Use `maskApiKey()` for logging API keys
- Sanitize logs before output

### 4. Use Environment Variables
- Store all secrets in environment variables
- Never hardcode API keys or secrets
- Use different keys for development and production

### 5. Enable Webhook Signature Verification
- Always set `N8N_WEBHOOK_SECRET` in production
- Enable signature verification for critical webhooks
- Verify signatures before processing webhook data

### 6. Monitor Rate Limits
- Track rate limit violations
- Adjust limits based on usage patterns
- Alert on suspicious activity

### 7. Rotate Keys Regularly
- Rotate API keys periodically
- Use fallback keys during rotation
- Remove old keys after verification

## Error Handling

All security errors return standardized responses:

**401 Unauthorized:**
```json
{
  "success": false,
  "error": "Unauthorized",
  "message": "Token expired"
}
```

**429 Too Many Requests:**
```json
{
  "success": false,
  "error": "Rate limit exceeded",
  "retryAfter": 45
}
```

**400 Bad Request:**
```json
{
  "success": false,
  "error": "Missing required fields",
  "missingFields": ["productId", "contentType"]
}
```

## Environment Variables

Required security-related environment variables:

```bash
# JWT Authentication
JWT_SECRET=your-jwt-secret-key

# n8n API Keys
N8N_API_KEY=primary-api-key
N8N_API_KEY_FALLBACK=fallback-api-key

# Webhook Security
N8N_WEBHOOK_SECRET=webhook-signature-secret
```

## Testing Security Features

### Test JWT Verification
```typescript
import { createAuthenticatedEvent } from './__tests__/helpers';

const event = createAuthenticatedEvent('POST', { productId: '123' });
// Event includes valid JWT token
```

### Test Rate Limiting
```typescript
// Make multiple requests rapidly
for (let i = 0; i < 60; i++) {
  const response = await handler(event, context);
  // Should return 429 after limit exceeded
}
```

### Test Webhook Signatures
```typescript
import { generateWebhookSignature, verifyWebhookSignature } from './utils/webhook';

const payload = JSON.stringify({ data: 'test' });
const secret = 'test-secret';
const signature = generateWebhookSignature(payload, secret);
const isValid = verifyWebhookSignature(payload, signature, secret);
// Should be true
```

## Production Checklist

- [ ] `JWT_SECRET` set and secure
- [ ] `N8N_API_KEY` configured
- [ ] `N8N_WEBHOOK_SECRET` set (for signature verification)
- [ ] Rate limits configured appropriately
- [ ] Webhook signature verification enabled
- [ ] All functions use security middleware
- [ ] Input validation on all endpoints
- [ ] No sensitive data in logs
- [ ] API keys rotated regularly
- [ ] Monitoring for security events

---

**Last Updated**: December 4, 2025



