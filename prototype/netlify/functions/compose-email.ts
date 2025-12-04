import type { HandlerEvent, HandlerContext } from '@netlify/functions';
import { withSecurity, SecurityContext, validateMethod, validateBody } from './middleware/security';
import { callN8nWebhook, getN8nWebhookUrl } from './utils/n8n';
import { createSuccessResponse, handleFunctionError } from './utils/errors';
import { trackActivity } from './utils/activity';

/**
 * Netlify Function to compose marketing emails with video embedding via n8n workflow
 * 
 * Composes emails with embedded video snippets and CTAs.
 * 
 * Example usage:
 * POST /.netlify/functions/compose-email
 * {
 *   "recipients": ["email1@example.com", "email2@example.com"],
 *   "subject": "Check out this amazing product!",
 *   "videoUrl": "https://example.com/video.mp4",
 *   "ctas": [
 *     { "type": "calendar", "url": "https://calendly.com/meeting" },
 *     { "type": "webinar", "url": "https://webinar.link" }
 *   ]
 * }
 */
async function composeEmailHandler(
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
    const bodyCheck = validateBody(body, ['recipients', 'subject']);
    if (!bodyCheck.valid) {
      return bodyCheck.error!;
    }

    const { recipients, subject, videoUrl, ctas, templateId } = body;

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
    const n8nWebhookUrl = getN8nWebhookUrl('N8N_EMAIL_COMPOSE_WEBHOOK_URL');

    // Call n8n webhook with user context
    const workflowResult = await callN8nWebhook(
      {
        url: n8nWebhookUrl,
        timeout: 30000,
        verifySignature: process.env.N8N_WEBHOOK_SECRET ? true : false,
      },
      {
        recipients,
        subject,
        videoUrl,
        ctas: ctas || [],
        templateId,
      },
      security.user
    );

    // Track activity
    await trackActivity(
      'compose-email',
      security.user,
      'email_composed',
      {
        recipientCount: recipients.length,
        subject,
        emailId: (workflowResult as { emailId?: string }).emailId,
        sentCount: (workflowResult as { sentCount?: number }).sentCount,
      },
      true
    );

    // Return success response
    return createSuccessResponse({
      emailId: (workflowResult as { emailId?: string }).emailId,
      sentCount: (workflowResult as { sentCount?: number }).sentCount,
      failedCount: (workflowResult as { failedCount?: number }).failedCount,
    });
  } catch (error) {
    // Track failed activity
    await trackActivity(
      'compose-email',
      security.user,
      'email_composition_failed',
      { error: error instanceof Error ? error.message : 'Unknown error' },
      false,
      error instanceof Error ? error.message : 'Unknown error'
    );

    return handleFunctionError(error);
  }
}

// Export handler with security middleware
export const handler = withSecurity(composeEmailHandler, 'compose-email');

