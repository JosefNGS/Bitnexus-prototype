// API key management utilities for n8n and external services

/**
 * Get n8n API key from environment
 * Supports multiple keys for rotation
 */
export function getN8nApiKey(): string {
  const apiKey = process.env.N8N_API_KEY;
  if (!apiKey) {
    throw new Error('N8N_API_KEY not configured');
  }
  return apiKey;
}

/**
 * Get n8n API key with fallback (for key rotation)
 */
export function getN8nApiKeyWithFallback(): string {
  // Primary key
  const primaryKey = process.env.N8N_API_KEY;
  if (primaryKey) {
    return primaryKey;
  }

  // Fallback key (for rotation)
  const fallbackKey = process.env.N8N_API_KEY_FALLBACK;
  if (fallbackKey) {
    console.warn('Using fallback N8N API key');
    return fallbackKey;
  }

  throw new Error('No N8N API key configured');
}

/**
 * Validate API key format
 */
export function validateApiKeyFormat(apiKey: string): boolean {
  // Basic validation - adjust based on your API key format
  return apiKey.length >= 16 && /^[A-Za-z0-9_-]+$/.test(apiKey);
}

/**
 * Rotate API key (for future implementation with key management service)
 */
export async function rotateApiKey(
  service: 'n8n' | 'external',
  newKey: string
): Promise<void> {
  // In production, this would:
  // 1. Store new key in secure key management service
  // 2. Update environment variables
  // 3. Verify new key works
  // 4. Remove old key after verification period

  if (!validateApiKeyFormat(newKey)) {
    throw new Error('Invalid API key format');
  }

  // TODO: Implement key rotation logic
  console.log(`[Key Rotation] Rotating ${service} API key`);
}

/**
 * Mask API key for logging (show only first/last 4 chars)
 */
export function maskApiKey(apiKey: string): string {
  if (apiKey.length <= 8) {
    return '****';
  }
  return `${apiKey.substring(0, 4)}...${apiKey.substring(apiKey.length - 4)}`;
}

/**
 * Get API key for external service
 */
export function getExternalApiKey(serviceName: string): string {
  const envVarName = `${serviceName.toUpperCase().replace(/-/g, '_')}_API_KEY`;
  const apiKey = process.env[envVarName];
  if (!apiKey) {
    throw new Error(`${envVarName} not configured`);
  }
  return apiKey;
}



