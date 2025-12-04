// n8n integration utilities for Netlify Functions

import { TokenPayload } from './auth';

export interface N8nWebhookConfig {
  url: string;
  apiKey?: string;
  timeout?: number;
}

/**
 * Call n8n webhook with proper error handling
 */
export async function callN8nWebhook(
  config: N8nWebhookConfig,
  payload: Record<string, unknown>,
  userContext?: TokenPayload
): Promise<unknown> {
  const { url, apiKey, timeout = 30000 } = config;

  if (!url) {
    throw new Error('n8n webhook URL not configured');
  }

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  if (apiKey) {
    headers['Authorization'] = `Bearer ${apiKey}`;
  }

  // Include user context in payload if provided
  const requestPayload = userContext
    ? {
        ...payload,
        userId: userContext.userId,
        tenantId: userContext.tenantId,
        userEmail: userContext.email,
        userRole: userContext.role,
      }
    : payload;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(requestPayload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`n8n workflow failed: ${response.status} ${errorText}`);
    }

    const contentType = response.headers.get('content-type');
    if (contentType?.includes('application/json')) {
      return await response.json();
    }

    return await response.text();
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('n8n webhook request timeout');
    }
    throw error;
  }
}

/**
 * Get n8n webhook URL from environment variable
 */
export function getN8nWebhookUrl(envVarName: string): string {
  const url = process.env[envVarName];
  if (!url) {
    throw new Error(`${envVarName} not configured`);
  }
  return url;
}

/**
 * Get n8n API key from environment
 */
export function getN8nApiKey(): string | undefined {
  return process.env.N8N_API_KEY;
}

