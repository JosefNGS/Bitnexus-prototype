// Rate limiting utilities for Netlify Functions

import { TokenPayload } from './auth';

export interface RateLimitConfig {
  maxRequests: number;
  windowMs: number; // Time window in milliseconds
  keyPrefix: string;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetTime: number;
  limit: number;
}

/**
 * In-memory rate limit store (for serverless functions)
 * In production, use Redis or similar distributed cache
 */
class RateLimitStore {
  private store: Map<string, { count: number; resetTime: number }> = new Map();

  get(key: string): { count: number; resetTime: number } | undefined {
    const entry = this.store.get(key);
    if (entry && Date.now() > entry.resetTime) {
      // Expired entry
      this.store.delete(key);
      return undefined;
    }
    return entry;
  }

  set(key: string, count: number, resetTime: number): void {
    this.store.set(key, { count, resetTime });
  }

  increment(key: string, windowMs: number): number {
    const entry = this.get(key);
    const now = Date.now();
    const resetTime = now + windowMs;

    if (!entry) {
      this.set(key, 1, resetTime);
      return 1;
    }

    const newCount = entry.count + 1;
    this.set(key, newCount, entry.resetTime);
    return newCount;
  }

  clear(key: string): void {
    this.store.delete(key);
  }

  // Clean up expired entries periodically
  cleanup(): void {
    const now = Date.now();
    for (const [key, entry] of this.store.entries()) {
      if (now > entry.resetTime) {
        this.store.delete(key);
      }
    }
  }
}

// Global store instance
const rateLimitStore = new RateLimitStore();

// Cleanup expired entries every 5 minutes
if (typeof setInterval !== 'undefined') {
  setInterval(() => rateLimitStore.cleanup(), 5 * 60 * 1000);
}

/**
 * Check rate limit for a user/function combination
 */
export function checkRateLimit(
  user: TokenPayload,
  functionName: string,
  config: RateLimitConfig
): RateLimitResult {
  const key = `${config.keyPrefix}:${user.userId}:${functionName}`;
  const count = rateLimitStore.increment(key, config.windowMs);
  const entry = rateLimitStore.get(key);
  const resetTime = entry?.resetTime || Date.now() + config.windowMs;

  const allowed = count <= config.maxRequests;
  const remaining = Math.max(0, config.maxRequests - count);

  return {
    allowed,
    remaining,
    resetTime,
    limit: config.maxRequests,
  };
}

/**
 * Get rate limit key for a user and function
 */
export function getRateLimitKey(
  user: TokenPayload,
  functionName: string,
  prefix: string = 'ratelimit'
): string {
  return `${prefix}:${user.userId}:${functionName}`;
}

/**
 * Default rate limit configurations per function
 */
export const RATE_LIMITS: Record<string, RateLimitConfig> = {
  'generate-social-content': {
    maxRequests: 50,
    windowMs: 60 * 1000, // 1 minute
    keyPrefix: 'ratelimit',
  },
  'sync-contacts': {
    maxRequests: 10,
    windowMs: 60 * 1000, // 1 minute
    keyPrefix: 'ratelimit',
  },
  'compose-email': {
    maxRequests: 20,
    windowMs: 60 * 1000, // 1 minute
    keyPrefix: 'ratelimit',
  },
  'generate-affiliate-link': {
    maxRequests: 100,
    windowMs: 60 * 1000, // 1 minute
    keyPrefix: 'ratelimit',
  },
  'send-outreach': {
    maxRequests: 30,
    windowMs: 60 * 1000, // 1 minute
    keyPrefix: 'ratelimit',
  },
  'trigger-event': {
    maxRequests: 20,
    windowMs: 60 * 1000, // 1 minute
    keyPrefix: 'ratelimit',
  },
};

/**
 * Get rate limit config for a function
 */
export function getRateLimitConfig(functionName: string): RateLimitConfig {
  return (
    RATE_LIMITS[functionName] || {
      maxRequests: 30,
      windowMs: 60 * 1000,
      keyPrefix: 'ratelimit',
    }
  );
}



