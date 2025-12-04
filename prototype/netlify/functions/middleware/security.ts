// Security middleware for Netlify Functions

import type { HandlerEvent, HandlerContext } from '@netlify/functions';
import { authenticateRequest, TokenPayload } from '../utils/auth';
import { checkRateLimit, getRateLimitConfig } from '../utils/rateLimit';
import { createErrorResponse } from '../utils/errors';

export interface SecurityContext {
  user: TokenPayload;
  functionName: string;
  rateLimitResult?: {
    allowed: boolean;
    remaining: number;
    resetTime: number;
    limit: number;
  };
}

/**
 * Security middleware wrapper for Netlify Functions
 * Handles authentication, rate limiting, and security checks
 */
export function withSecurity(
  handler: (
    event: HandlerEvent,
    context: HandlerContext,
    security: SecurityContext
  ) => Promise<{ statusCode: number; body: string; headers?: Record<string, string> }>,
  functionName: string
) {
  return async (
    event: HandlerEvent,
    context: HandlerContext
  ): Promise<{ statusCode: number; body: string; headers?: Record<string, string> }> => {
    try {
      // 1. Authenticate request
      let user: TokenPayload;
      try {
        user = authenticateRequest(event.headers.authorization);
      } catch (error) {
        return createErrorResponse(
          401,
          'Unauthorized',
          { message: error instanceof Error ? error.message : 'Authentication failed' }
        );
      }

      // 2. Check rate limit
      const rateLimitConfig = getRateLimitConfig(functionName);
      const rateLimitResult = checkRateLimit(user, functionName, rateLimitConfig);

      if (!rateLimitResult.allowed) {
        return {
          statusCode: 429,
          headers: {
            'Content-Type': 'application/json',
            'X-RateLimit-Limit': rateLimitResult.limit.toString(),
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': new Date(rateLimitResult.resetTime).toISOString(),
            'Retry-After': Math.ceil((rateLimitResult.resetTime - Date.now()) / 1000).toString(),
          },
          body: JSON.stringify({
            success: false,
            error: 'Rate limit exceeded',
            retryAfter: Math.ceil((rateLimitResult.resetTime - Date.now()) / 1000),
          }),
        };
      }

      // 3. Create security context
      const securityContext: SecurityContext = {
        user,
        functionName,
        rateLimitResult,
      };

      // 4. Call handler with security context
      const response = await handler(event, context, securityContext);

      // 5. Add rate limit headers to response
      const headers = {
        ...response.headers,
        'X-RateLimit-Limit': rateLimitResult.limit.toString(),
        'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
        'X-RateLimit-Reset': new Date(rateLimitResult.resetTime).toISOString(),
      };

      return {
        ...response,
        headers,
      };
    } catch (error) {
      console.error('[Security Middleware Error]', error);
      return createErrorResponse(
        500,
        'Internal server error',
        { message: error instanceof Error ? error.message : 'Unknown error' }
      );
    }
  };
}

/**
 * Validate request method
 */
export function validateMethod(
  event: HandlerEvent,
  allowedMethods: string[]
): { valid: boolean; error?: { statusCode: number; body: string } } {
  if (!allowedMethods.includes(event.httpMethod)) {
    return {
      valid: false,
      error: {
        statusCode: 405,
        body: JSON.stringify({
          success: false,
          error: 'Method not allowed',
          allowedMethods,
        }),
      },
    };
  }
  return { valid: true };
}

/**
 * Validate request body schema
 */
export function validateBody(
  body: Record<string, unknown>,
  requiredFields: string[]
): { valid: boolean; error?: { statusCode: number; body: string } } {
  const missingFields = requiredFields.filter((field) => !(field in body));
  if (missingFields.length > 0) {
    return {
      valid: false,
      error: {
        statusCode: 400,
        body: JSON.stringify({
          success: false,
          error: 'Missing required fields',
          missingFields,
        }),
      },
    };
  }
  return { valid: true };
}



