// Example test file for Netlify Functions
// This demonstrates the testing framework structure

import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';
import { handler } from '../generate-social-content';
import {
  createAuthenticatedEvent,
  createMockContext,
  setMockEnv,
  clearMockEnv,
} from './helpers';

// Mock fetch globally
global.fetch = jest.fn();

describe('generate-social-content function', () => {
  const mockEnv = {
    JWT_SECRET: 'test-secret',
    N8N_SOCIAL_CONTENT_WEBHOOK_URL: 'https://n8n.example.com/webhook/social-content',
    N8N_API_KEY: 'test-api-key',
  };

  beforeEach(() => {
    setMockEnv(mockEnv);
    jest.clearAllMocks();
  });

  afterEach(() => {
    clearMockEnv(Object.keys(mockEnv));
  });

  it('should return 405 for non-POST requests', async () => {
    const event = createAuthenticatedEvent('GET');
    const context = createMockContext();

    const response = await handler(event, context);
    const body = JSON.parse(response.body || '{}');

    expect(response.statusCode).toBe(405);
    expect(body.error).toBe('Method not allowed');
  });

  it('should return 401 for missing authorization', async () => {
    const event = createAuthenticatedEvent('POST', {
      productId: 'prod_123',
      contentType: 'tweet',
      platform: 'twitter',
    });
    delete event.headers.Authorization;

    const context = createMockContext();
    const response = await handler(event, context);
    const body = JSON.parse(response.body || '{}');

    expect(response.statusCode).toBe(401);
    expect(body.error).toBe('Unauthorized');
  });

  it('should return 400 for missing required fields', async () => {
    const event = createAuthenticatedEvent('POST', {
      productId: 'prod_123',
      // Missing contentType and platform
    });
    const context = createMockContext();

    const response = await handler(event, context);
    const body = JSON.parse(response.body || '{}');

    expect(response.statusCode).toBe(400);
    expect(body.error).toContain('Missing required fields');
  });

  it('should successfully call n8n webhook', async () => {
    const mockN8nResponse = {
      content: 'Generated tweet content',
      metadata: { platform: 'twitter', length: 280 },
    };

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockN8nResponse,
    });

    const event = createAuthenticatedEvent('POST', {
      productId: 'prod_123',
      contentType: 'tweet',
      platform: 'twitter',
      tone: 'professional',
    });
    const context = createMockContext();

    const response = await handler(event, context);
    const body = JSON.parse(response.body || '{}');

    expect(response.statusCode).toBe(200);
    expect(body.success).toBe(true);
    expect(body.content).toBe(mockN8nResponse.content);
    expect(global.fetch).toHaveBeenCalledWith(
      mockEnv.N8N_SOCIAL_CONTENT_WEBHOOK_URL,
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          'Content-Type': 'application/json',
        }),
      })
    );
  });
});



