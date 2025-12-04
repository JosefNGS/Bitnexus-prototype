import type { Handler, HandlerEvent, HandlerContext } from '@netlify/functions';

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
export const handler: Handler = async (
  event: HandlerEvent,
  context: HandlerContext
) => {
  // Only allow POST requests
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
    const { productId, contentType, platform, tone } = body;

    if (!productId || !contentType || !platform) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing required fields: productId, contentType, platform' }),
      };
    }

    // 3. Get n8n webhook URL from environment variables
    const n8nWebhookUrl = process.env.N8N_SOCIAL_CONTENT_WEBHOOK_URL;
    if (!n8nWebhookUrl) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'n8n webhook URL not configured' }),
      };
    }

    // 4. Call n8n webhook to trigger workflow
    const n8nResponse = await fetch(n8nWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.N8N_API_KEY || ''}`,
      },
      body: JSON.stringify({
        productId,
        contentType,
        platform,
        tone: tone || 'professional',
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
    // await trackActivity('social_content_generated', userId, tenantId, {
    //   productId,
    //   contentType,
    //   platform,
    //   workflowId: workflowResult.workflowId,
    // });

    // 6. Return success response
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        success: true,
        content: workflowResult.content,
        metadata: workflowResult.metadata,
        // Include any additional data from n8n workflow
      }),
    };
  } catch (error) {
    console.error('Error generating social content:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      }),
    };
  }
};

