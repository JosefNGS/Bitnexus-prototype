// Activity tracking utilities for Netlify Functions

import { TokenPayload } from './auth';

export interface ActivityLog {
  userId: string;
  tenantId: string;
  action: string;
  details: Record<string, unknown>;
  timestamp: string;
  functionName: string;
  success: boolean;
  error?: string;
}

/**
 * Track function execution activity
 * 
 * In production, this would send to your activity tracking service/API
 * For now, it logs to console and can be extended to send to external service
 */
export async function trackActivity(
  functionName: string,
  user: TokenPayload,
  action: string,
  details: Record<string, unknown>,
  success: boolean = true,
  error?: string
): Promise<void> {
  const activity: ActivityLog = {
    userId: user.userId,
    tenantId: user.tenantId,
    action,
    details,
    timestamp: new Date().toISOString(),
    functionName,
    success,
    error,
  };

  // Log to console (in production, send to activity tracking API)
  console.log('[Activity]', JSON.stringify(activity, null, 2));

  // TODO: Send to activity tracking API
  // await fetch(`${process.env.API_URL}/api/v1/activity`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(activity),
  // });
}



