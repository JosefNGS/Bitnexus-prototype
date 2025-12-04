# Local Development Guide for Netlify Functions

This guide covers setting up and running Netlify Functions locally for development and testing.

## Prerequisites

1. **Node.js 18+** installed
2. **Netlify CLI** installed:
   ```bash
   npm install -g netlify-cli
   # OR
   npm install --save-dev netlify-cli
   ```

## Quick Start

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install function-specific dependencies
cd netlify/functions
npm install
cd ../..
```

### 2. Configure Environment Variables

Create `.env` file in project root:

```bash
# Copy from example (if exists)
cp .env.example .env

# Or create manually
touch .env
```

Add required variables to `.env`:

```env
# API Configuration
VITE_API_URL=http://localhost:4000

# n8n Webhook URLs (local development)
N8N_SOCIAL_CONTENT_WEBHOOK_URL=http://localhost:5678/webhook/social-content
N8N_CONTACT_SYNC_WEBHOOK_URL=http://localhost:5678/webhook/contact-sync
N8N_EMAIL_COMPOSE_WEBHOOK_URL=http://localhost:5678/webhook/email-compose
N8N_AFFILIATE_LINK_WEBHOOK_URL=http://localhost:5678/webhook/affiliate-link
N8N_OUTREACH_WEBHOOK_URL=http://localhost:5678/webhook/outreach
N8N_EVENT_WEBHOOK_URL=http://localhost:5678/webhook/event

# n8n Authentication
N8N_API_KEY=your-local-n8n-api-key

# JWT Secret (for local testing)
JWT_SECRET=local-dev-secret-key-change-in-production
```

### 3. Start Local Development Server

From project root:

```bash
npm run functions:dev
# OR
netlify dev
```

This will:
- Start local server on `http://localhost:8888`
- Load environment variables from `.env`
- Serve React app and Functions together
- Enable hot-reload for both

### 4. Test Functions

Functions are available at:
- `http://localhost:8888/.netlify/functions/generate-social-content`
- `http://localhost:8888/.netlify/functions/sync-contacts`
- etc.

**Test with curl**:
```bash
curl -X POST http://localhost:8888/.netlify/functions/generate-social-content \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"productId": "prod_123", "contentType": "tweet", "platform": "twitter"}'
```

## Development Workflow

### 1. Start n8n (Optional)

If testing with real n8n workflows:

```bash
# Using Docker
docker run -it --rm \
  --name n8n \
  -p 5678:5678 \
  -v ~/.n8n:/home/node/.n8n \
  n8nio/n8n

# Or using npm
npx n8n
```

n8n will be available at `http://localhost:5678`

### 2. Start Netlify Dev Server

```bash
npm run functions:dev
```

### 3. Start React App (Separate Terminal)

```bash
npm run dev
```

React app runs on `http://localhost:5173` (Vite default)

### 4. Make Changes

- Edit function files in `netlify/functions/`
- Functions auto-reload on save
- React app hot-reloads on save

## Testing

### Run Tests

```bash
# From project root
npm run functions:test

# Or from functions directory
cd netlify/functions
npm test
```

### Watch Mode

```bash
npm run functions:test:watch
```

### Coverage

```bash
cd netlify/functions
npm run test:coverage
```

## Debugging

### Function Logs

Logs appear in the terminal where `netlify dev` is running:

```typescript
console.log('Debug info:', data);
console.error('Error:', error);
```

### Network Requests

Use browser DevTools Network tab to inspect:
- Function requests
- Request/response headers
- Response bodies
- Timing information

### Environment Variables

Check loaded environment variables:

```typescript
console.log('N8N Webhook URL:', process.env.N8N_SOCIAL_CONTENT_WEBHOOK_URL);
```

## Common Issues

### Functions Not Found

**Problem**: 404 when calling functions

**Solutions**:
- Ensure `netlify.toml` has `functions = "netlify/functions"`
- Check function files export `handler` function
- Restart `netlify dev`

### Environment Variables Not Loading

**Problem**: `process.env.VARIABLE` is undefined

**Solutions**:
- Ensure `.env` file exists in project root
- Restart `netlify dev` after changing `.env`
- Check variable names match exactly (case-sensitive)
- Verify `.env` is not in `.gitignore` (it should be)

### n8n Connection Errors

**Problem**: Functions can't reach n8n webhooks

**Solutions**:
- Verify n8n is running (`http://localhost:5678`)
- Check webhook URLs in `.env` are correct
- Ensure n8n workflows are active
- Check n8n API key is valid

### Authentication Errors

**Problem**: 401 Unauthorized responses

**Solutions**:
- Verify JWT token is valid and not expired
- Check `JWT_SECRET` matches between frontend and functions
- Ensure Authorization header format: `Bearer <token>`
- Test token with `jwt.verify()` manually

## Production Deployment

### Environment Variables in Netlify

1. Go to Netlify Dashboard
2. Select your site
3. Navigate to **Site settings → Environment variables**
4. Add all required variables (see README.md)

### Deploy Functions

Functions deploy automatically when you push to Git:
1. Push changes to repository
2. Netlify detects changes
3. Runs build (`npm run build`)
4. Deploys functions from `netlify/functions/`

### Verify Deployment

After deployment, test functions:

```bash
curl -X POST https://your-site.netlify.app/.netlify/functions/generate-social-content \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"productId": "prod_123", "contentType": "tweet", "platform": "twitter"}'
```

---

**Last Updated**: December 4, 2025



