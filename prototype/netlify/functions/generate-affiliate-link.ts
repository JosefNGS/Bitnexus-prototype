import type { Handler, HandlerEvent, HandlerContext } from '@netlify/functions';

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
export const handler: Handler = async (
  event: HandlerEvent,
  context: HandlerContext
) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    // 1. Authenticate request
    const authHeader = event.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return {
        statusCode: 401,
        body: JSON.stringify({ error: 'Unauthorized' }),
      };
    }

    const token = authHeader.replace('Bearer ', '');
    // TODO: Verify JWT token and extract user/tenant context
    // const { userId, tenantId } = await verifyToken(token);

    // 2. Parse request body
    const body = JSON.parse(event.body || '{}');
    const { productId, customSlug, utmParams, generateQR = false } = body;

    if (!productId) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing required field: productId' }),
      };
    }

    // 3. Get n8n webhook URL
    const n8nWebhookUrl = process.env.N8N_AFFILIATE_LINK_WEBHOOK_URL;
    if (!n8nWebhookUrl) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'n8n webhook URL not configured' }),
      };
    }

    // 4. Call n8n webhook to generate affiliate link
    const n8nResponse = await fetch(n8nWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.N8N_API_KEY || ''}`,
      },
      body: JSON.stringify({
        productId,
        customSlug,
        utmParams: utmParams || {},
        generateQR,
        // TODO: Include userId and tenantId from token verification
        // userId,
        // tenantId,
      }),
    });

    if (!n8nResponse.ok) {
      const errorText = await n8nResponse.text();
      return {
        statusCode: 500,
        body: JSON.stringify({ 
          error: 'n8n workflow failed',
          details: errorText 
        }),
      };
    }

    const workflowResult = await n8nResponse.json();

    // 5. TODO: Track activity in user activity log
    // await trackActivity('affiliate_link_generated', userId, tenantId, {
    //   productId,
    //   linkId: workflowResult.linkId,
    //   shortCode: workflowResult.shortCode,
    // });

    // 6. Return success response
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        success: true,
        linkId: workflowResult.linkId,
        shortCode: workflowResult.shortCode,
        fullUrl: workflowResult.fullUrl,
        qrCodeUrl: workflowResult.qrCodeUrl,
        trackingUrl: workflowResult.trackingUrl,
      }),
    };
  } catch (error) {
    console.error('Error generating affiliate link:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      }),
    };
  }
};

