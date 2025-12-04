import type { HandlerEvent, HandlerContext } from '@netlify/functions';
import { withSecurity, SecurityContext, validateMethod, validateBody } from './middleware/security';
import { callN8nWebhook, getN8nWebhookUrl } from './utils/n8n';
import { createSuccessResponse, handleFunctionError } from './utils/errors';
import { trackActivity } from './utils/activity';

/**
 * Netlify Function to trigger event creation and management via n8n workflow
 * 
 * Creates events, sends invitations, and manages event lifecycle.
 * 
 * Example usage:
 * POST /.netlify/functions/trigger-event
 * {
 *   "eventType": "webinar" | "meeting" | "training",
 *   "title": "Product Training Session",
 *   "scheduledAt": "2025-01-15T14:00:00Z",
 *   "recipients": ["email1@example.com"],
 *   "description": "Learn about our new product",
 *   "duration": 60
 * }
 */
async function triggerEventHandler(
  event: HandlerEvent,
  context: HandlerContext,
  security: SecurityContext
) {
  // Validate HTTP method
  const methodCheck = validateMethod(event, ['POST']);
  if (!methodCheck.valid) {
    return methodCheck.error!;
  }

  try {
    // Parse and validate request body
    const body = JSON.parse(event.body || '{}');
    const bodyCheck = validateBody(body, ['eventType', 'title', 'scheduledAt']);
    if (!bodyCheck.valid) {
      return bodyCheck.error!;
    }

    const { eventType, title, scheduledAt, recipients, description, duration = 60 } = body;

    // Get n8n webhook URL
    const n8nWebhookUrl = getN8nWebhookUrl('N8N_EVENT_WEBHOOK_URL');

    // Call n8n webhook with user context
    const workflowResult = await callN8nWebhook(
      {
        url: n8nWebhookUrl,
        timeout: 30000,
        verifySignature: process.env.N8N_WEBHOOK_SECRET ? true : false,
      },
      {
        eventType,
        title,
        scheduledAt,
        recipients: recipients || [],
        description,
        duration,
      },
      security.user
    );

    // Track activity
    await trackActivity(
      'trigger-event',
      security.user,
      'event_created',
      {
        eventType,
        title,
        scheduledAt,
        eventId: (workflowResult as { eventId?: string }).eventId,
        invitedCount: (workflowResult as { invitedCount?: number }).invitedCount,
      },
      true
    );

    // Return success response
    return createSuccessResponse({
      eventId: (workflowResult as { eventId?: string }).eventId,
      joinUrl: (workflowResult as { joinUrl?: string }).joinUrl,
      calendarUrl: (workflowResult as { calendarUrl?: string }).calendarUrl,
      invitedCount: (workflowResult as { invitedCount?: number }).invitedCount,
    });
  } catch (error) {
    // Track failed activity
    await trackActivity(
      'trigger-event',
      security.user,
      'event_creation_failed',
      { error: error instanceof Error ? error.message : 'Unknown error' },
      false,
      error instanceof Error ? error.message : 'Unknown error'
    );

    return handleFunctionError(error);
  }
}

// Export handler with security middleware
export const handler = withSecurity(triggerEventHandler, 'trigger-event');

