import type { HandlerEvent, HandlerContext } from '@netlify/functions';
import { withSecurity, SecurityContext, validateMethod, validateBody } from './middleware/security';
import { callN8nWebhook, getN8nWebhookUrl } from './utils/n8n';
import { createSuccessResponse, handleFunctionError } from './utils/errors';
import { trackActivity } from './utils/activity';

/**
 * CRITICAL Netlify Function to generate affiliate links between products and users via n8n workflow
 * 
 * This is a CRITICAL feature - generates unique, trackable affiliate links.
 * 
 * Example usage:
 * POST /.netlify/functions/generate-affiliate-link
 * {
 *   "productId": "prod_123",
 *   "customSlug": "my-custom-link",
 *   "utmParams": {
 *     "source": "twitter",
 *     "medium": "social",
 *     "campaign": "summer2024"
 *   }
 * }
 */
async function generateAffiliateLinkHandler(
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
    const bodyCheck = validateBody(body, ['productId']);
    if (!bodyCheck.valid) {
      return bodyCheck.error!;
    }

    const { productId, customSlug, utmParams, generateQR = false } = body;

    // Get n8n webhook URL
    const n8nWebhookUrl = getN8nWebhookUrl('N8N_AFFILIATE_LINK_WEBHOOK_URL');

    // Call n8n webhook with user context
    const workflowResult = await callN8nWebhook(
      {
        url: n8nWebhookUrl,
        timeout: 30000,
        verifySignature: process.env.N8N_WEBHOOK_SECRET ? true : false,
      },
      {
        productId,
        customSlug,
        utmParams: utmParams || {},
        generateQR,
      },
      security.user
    );

    // Track activity
    await trackActivity(
      'generate-affiliate-link',
      security.user,
      'affiliate_link_generated',
      {
        productId,
        linkId: (workflowResult as { linkId?: string }).linkId,
        shortCode: (workflowResult as { shortCode?: string }).shortCode,
        hasQRCode: generateQR,
      },
      true
    );

    // Return success response
    return createSuccessResponse({
      linkId: (workflowResult as { linkId?: string }).linkId,
      shortCode: (workflowResult as { shortCode?: string }).shortCode,
      fullUrl: (workflowResult as { fullUrl?: string }).fullUrl,
      qrCodeUrl: (workflowResult as { qrCodeUrl?: string }).qrCodeUrl,
      trackingUrl: (workflowResult as { trackingUrl?: string }).trackingUrl,
    });
  } catch (error) {
    // Track failed activity
    await trackActivity(
      'generate-affiliate-link',
      security.user,
      'affiliate_link_generation_failed',
      { error: error instanceof Error ? error.message : 'Unknown error' },
      false,
      error instanceof Error ? error.message : 'Unknown error'
    );

    return handleFunctionError(error);
  }
}

// Export handler with security middleware
export const handler = withSecurity(generateAffiliateLinkHandler, 'generate-affiliate-link');

