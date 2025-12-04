import type { Handler, HandlerEvent, HandlerContext } from '@netlify/functions';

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
    // TODO: Verify JWT token

    // 2. Parse request body
    const body = JSON.parse(event.body || '{}');
    const { recipients, subject, videoUrl, ctas, templateId } = body;

    if (!recipients || !Array.isArray(recipients) || recipients.length === 0) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing required field: recipients (array)' }),
      };
    }

    if (!subject) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing required field: subject' }),
      };
    }

    // 3. Get n8n webhook URL
    const n8nWebhookUrl = process.env.N8N_EMAIL_COMPOSE_WEBHOOK_URL;
    if (!n8nWebhookUrl) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'n8n webhook URL not configured' }),
      };
    }

    // 4. Call n8n webhook
    const n8nResponse = await fetch(n8nWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.N8N_API_KEY || ''}`,
      },
      body: JSON.stringify({
        recipients,
        subject,
        videoUrl,
        ctas: ctas || [],
        templateId,
        // TODO: Include userId and tenantId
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

    // 5. TODO: Track activity

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        success: true,
        emailId: workflowResult.emailId,
        sentCount: workflowResult.sentCount,
        failedCount: workflowResult.failedCount,
      }),
    };
  } catch (error) {
    console.error('Error composing email:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      }),
    };
  }
};

