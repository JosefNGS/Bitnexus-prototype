// Test helpers for Netlify Functions

import type { HandlerEvent, HandlerContext } from '@netlify/functions';
import * as jwt from 'jsonwebtoken';

/**
 * Create a mock HandlerEvent for testing
 */
export function createMockEvent(
  method: string = 'POST',
  body?: Record<string, unknown>,
  headers: Record<string, string> = {}
): HandlerEvent {
  return {
    httpMethod: method,
    path: '/.netlify/functions/test',
    queryStringParameters: {},
    multiValueQueryStringParameters: {},
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    multiValueHeaders: {},
    body: body ? JSON.stringify(body) : null,
    isBase64Encoded: false,
    rawUrl: '/.netlify/functions/test',
    rawQuery: '',
    route: '/.netlify/functions/test',
  } as HandlerEvent;
}

/**
 * Create a mock HandlerContext for testing
 */
export function createMockContext(): HandlerContext {
  return {
    awsRequestId: 'test-request-id',
    requestId: 'test-request-id',
    invokedFunctionArn: 'arn:aws:lambda:us-east-1:123456789012:function:test',
    functionName: 'test-function',
    functionVersion: '$LATEST',
    memoryLimitInMB: '1024',
    getRemainingTimeInMillis: () => 30000,
    logGroupName: '/aws/lambda/test',
    logStreamName: '2024/01/01/[$LATEST]test',
    callbackWaitsForEmptyEventLoop: false,
    succeed: () => {},
    fail: () => {},
    done: () => {},
  } as HandlerContext;
}

/**
 * Create a test JWT token
 */
export function createTestToken(payload: Record<string, unknown> = {}): string {
  const secret = process.env.JWT_SECRET || 'test-secret';
  const defaultPayload = {
    userId: 'test-user-id',
    tenantId: 'test-tenant-id',
    email: 'test@example.com',
    role: 'affiliate_marketer',
    ...payload,
  };
  return jwt.sign(defaultPayload, secret, { expiresIn: '1h' });
}

/**
 * Create an authenticated mock event
 */
export function createAuthenticatedEvent(
  method: string = 'POST',
  body?: Record<string, unknown>,
  tokenPayload?: Record<string, unknown>
): HandlerEvent {
  const token = createTestToken(tokenPayload);
  return createMockEvent(method, body, {
    Authorization: `Bearer ${token}`,
  });
}

/**
 * Mock environment variables for testing
 */
export function setMockEnv(env: Record<string, string>): void {
  Object.entries(env).forEach(([key, value]) => {
    process.env[key] = value;
  });
}

/**
 * Clear mock environment variables
 */
export function clearMockEnv(keys: string[]): void {
  keys.forEach((key) => {
    delete process.env[key];
  });
}

