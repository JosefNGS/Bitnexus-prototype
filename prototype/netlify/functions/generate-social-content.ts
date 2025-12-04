import type { HandlerEvent, HandlerContext } from '@netlify/functions';
import { withSecurity, SecurityContext, validateMethod, validateBody } from './middleware/security';
import { callN8nWebhook, getN8nWebhookUrl } from './utils/n8n';
import { createSuccessResponse, handleFunctionError } from './utils/errors';
import { trackActivity } from './utils/activity';

/**
 * Netlify Function to generate social media content via n8n workflow
 * 
 * This function is triggered from frontend buttons (e.g., "Generate Content" button)
 * and calls n8n webhook to execute content generation workflow.
 * 
 * Example usage:
 * POST /.netlify/functions/generate-social-content
 * {
 *   "productId": "prod_123",
 *   "contentType": "tweet" | "instagram_post" | "tiktok_video",
 *   "platform": "twitter" | "instagram" | "tiktok",
 *   "tone": "professional" | "casual" | "energetic"
 * }
 */
async function generateSocialContentHandler(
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
    const bodyCheck = validateBody(body, ['productId', 'contentType', 'platform']);
    if (!bodyCheck.valid) {
      return bodyCheck.error!;
    }

    const { productId, contentType, platform, tone } = body;

    // Get n8n webhook URL
    const n8nWebhookUrl = getN8nWebhookUrl('N8N_SOCIAL_CONTENT_WEBHOOK_URL');

    // Call n8n webhook with user context
    const workflowResult = await callN8nWebhook(
      {
        url: n8nWebhookUrl,
        timeout: 30000,
        verifySignature: process.env.N8N_WEBHOOK_SECRET ? true : false,
      },
      {
        productId,
        contentType,
        platform,
        tone: tone || 'professional',
      },
      security.user
    );

    // Track activity
    await trackActivity(
      'generate-social-content',
      security.user,
      'social_content_generated',
      {
        productId,
        contentType,
        platform,
        workflowId: (workflowResult as { workflowId?: string }).workflowId,
      },
      true
    );

    // Return success response
    return createSuccessResponse({
      content: (workflowResult as { content?: string }).content,
      metadata: (workflowResult as { metadata?: unknown }).metadata,
    });
  } catch (error) {
    // Track failed activity
    await trackActivity(
      'generate-social-content',
      security.user,
      'social_content_generation_failed',
      { error: error instanceof Error ? error.message : 'Unknown error' },
      false,
      error instanceof Error ? error.message : 'Unknown error'
    );

    return handleFunctionError(error);
  }
}

// Export handler with security middleware
export const handler = withSecurity(generateSocialContentHandler, 'generate-social-content');

