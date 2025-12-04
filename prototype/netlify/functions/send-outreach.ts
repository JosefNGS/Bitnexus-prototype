import type { HandlerEvent, HandlerContext } from '@netlify/functions';
import { withSecurity, SecurityContext, validateMethod, validateBody } from './middleware/security';
import { callN8nWebhook, getN8nWebhookUrl } from './utils/n8n';
import { createSuccessResponse, handleFunctionError } from './utils/errors';
import { trackActivity } from './utils/activity';

/**
 * Netlify Function to send automated outreach and follow-ups via n8n workflow
 * 
 * Sends automated follow-up emails and outreach sequences.
 * 
 * Example usage:
 * POST /.netlify/functions/send-outreach
 * {
 *   "sequenceId": "seq_123",
 *   "recipients": ["email1@example.com"],
 *   "templateId": "template_456",
 *   "delayHours": 24
 * }
 */
async function sendOutreachHandler(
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
    const bodyCheck = validateBody(body, ['recipients']);
    if (!bodyCheck.valid) {
      return bodyCheck.error!;
    }

    const { sequenceId, recipients, templateId, delayHours = 24 } = body;

    // Validate recipients is an array
    if (!Array.isArray(recipients) || recipients.length === 0) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          success: false,
          error: 'recipients must be a non-empty array',
        }),
      };
    }

    // Get n8n webhook URL
    const n8nWebhookUrl = getN8nWebhookUrl('N8N_OUTREACH_WEBHOOK_URL');

    // Call n8n webhook with user context
    const workflowResult = await callN8nWebhook(
      {
        url: n8nWebhookUrl,
        timeout: 30000,
        verifySignature: process.env.N8N_WEBHOOK_SECRET ? true : false,
      },
      {
        sequenceId,
        recipients,
        templateId,
        delayHours,
      },
      security.user
    );

    // Track activity
    await trackActivity(
      'send-outreach',
      security.user,
      'outreach_sent',
      {
        sequenceId,
        recipientCount: recipients.length,
        delayHours,
        outreachId: (workflowResult as { outreachId?: string }).outreachId,
      },
      true
    );

    // Return success response
    return createSuccessResponse({
      outreachId: (workflowResult as { outreachId?: string }).outreachId,
      scheduledCount: (workflowResult as { scheduledCount?: number }).scheduledCount,
    });
  } catch (error) {
    // Track failed activity
    await trackActivity(
      'send-outreach',
      security.user,
      'outreach_failed',
      { error: error instanceof Error ? error.message : 'Unknown error' },
      false,
      error instanceof Error ? error.message : 'Unknown error'
    );

    return handleFunctionError(error);
  }
}

// Export handler with security middleware
export const handler = withSecurity(sendOutreachHandler, 'send-outreach');

