// Webhook signature verification utilities

import * as crypto from 'crypto';

/**
 * Verify webhook signature from n8n
 * n8n can sign webhook responses with a secret
 */
export function verifyWebhookSignature(
  payload: string | Buffer,
  signature: string | undefined,
  secret: string
): boolean {
  if (!signature) {
    return false; // No signature provided
  }

  if (!secret) {
    throw new Error('Webhook secret not configured');
  }

  // n8n typically uses HMAC-SHA256
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');

  // Use constant-time comparison to prevent timing attacks
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );
}

/**
 * Extract signature from headers
 * n8n may send signature in different header formats
 */
export function extractSignature(headers: Record<string, string | undefined>): string | undefined {
  // Check common signature header names
  return (
    headers['x-n8n-signature'] ||
    headers['x-signature'] ||
    headers['x-hub-signature-256'] ||
    headers['signature']
  );
}

/**
 * Verify n8n webhook response signature
 */
export function verifyN8nWebhookSignature(
  body: string | Buffer,
  headers: Record<string, string | undefined>
): boolean {
  const secret = process.env.N8N_WEBHOOK_SECRET;
  if (!secret) {
    // If no secret configured, skip verification (not recommended for production)
    console.warn('N8N_WEBHOOK_SECRET not configured, skipping signature verification');
    return true;
  }

  const signature = extractSignature(headers);
  return verifyWebhookSignature(body, signature, secret);
}

/**
 * Generate webhook signature (for testing or outgoing webhooks)
 */
export function generateWebhookSignature(
  payload: string | Buffer,
  secret: string
): string {
  return crypto.createHmac('sha256', secret).update(payload).digest('hex');
}



