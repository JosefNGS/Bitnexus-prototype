import type { HandlerEvent, HandlerContext } from '@netlify/functions';
import { withSecurity, SecurityContext, validateMethod, validateBody } from './middleware/security';
import { callN8nWebhook, getN8nWebhookUrl } from './utils/n8n';
import { createSuccessResponse, handleFunctionError } from './utils/errors';
import { trackActivity } from './utils/activity';

/**
 * Netlify Function to sync contacts from multiple sources via n8n workflow
 * 
 * Syncs contacts from social media, email providers, and CRM systems.
 * 
 * Example usage:
 * POST /.netlify/functions/sync-contacts
 * {
 *   "sources": ["google", "outlook", "twitter"],
 *   "mergeDuplicates": true
 * }
 */
async function syncContactsHandler(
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
    const bodyCheck = validateBody(body, ['sources']);
    if (!bodyCheck.valid) {
      return bodyCheck.error!;
    }

    const { sources, mergeDuplicates = true } = body;

    // Validate sources is an array
    if (!Array.isArray(sources) || sources.length === 0) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          success: false,
          error: 'sources must be a non-empty array',
        }),
      };
    }

    // Get n8n webhook URL
    const n8nWebhookUrl = getN8nWebhookUrl('N8N_CONTACT_SYNC_WEBHOOK_URL');

    // Call n8n webhook with user context
    const workflowResult = await callN8nWebhook(
      {
        url: n8nWebhookUrl,
        timeout: 60000, // 60 seconds for contact syncing
        verifySignature: process.env.N8N_WEBHOOK_SECRET ? true : false,
      },
      {
        sources,
        mergeDuplicates,
      },
      security.user
    );

    // Track activity
    await trackActivity(
      'sync-contacts',
      security.user,
      'contacts_synced',
      {
        sources,
        syncedCount: (workflowResult as { syncedCount?: number }).syncedCount,
        duplicateCount: (workflowResult as { duplicateCount?: number }).duplicateCount,
      },
      true
    );

    // Return success response
    return createSuccessResponse({
      contacts: (workflowResult as { contacts?: unknown[] }).contacts,
      syncedCount: (workflowResult as { syncedCount?: number }).syncedCount,
      duplicateCount: (workflowResult as { duplicateCount?: number }).duplicateCount,
    });
  } catch (error) {
    // Track failed activity
    await trackActivity(
      'sync-contacts',
      security.user,
      'contact_sync_failed',
      { error: error instanceof Error ? error.message : 'Unknown error' },
      false,
      error instanceof Error ? error.message : 'Unknown error'
    );

    return handleFunctionError(error);
  }
}

// Export handler with security middleware
export const handler = withSecurity(syncContactsHandler, 'sync-contacts');

