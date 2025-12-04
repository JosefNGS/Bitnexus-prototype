import type { Handler, HandlerEvent, HandlerContext } from '@netlify/functions';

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
 *   "recipients": ["email1@example.com"]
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
    const authHeader = event.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return {
        statusCode: 401,
        body: JSON.stringify({ error: 'Unauthorized' }),
      };
    }

    const token = authHeader.replace('Bearer ', '');
    const body = JSON.parse(event.body || '{}');
    const { eventType, title, scheduledAt, recipients, description, duration } = body;

    if (!eventType || !title || !scheduledAt) {
      return {
        statusCode: 400,
        body: JSON.stringify({ 
          error: 'Missing required fields: eventType, title, scheduledAt' 
        }),
      };
    }

    const n8nWebhookUrl = process.env.N8N_EVENT_WEBHOOK_URL;
    if (!n8nWebhookUrl) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'n8n webhook URL not configured' }),
      };
    }

    const n8nResponse = await fetch(n8nWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.N8N_API_KEY || ''}`,
      },
      body: JSON.stringify({
        eventType,
        title,
        scheduledAt,
        recipients: recipients || [],
        description,
        duration: duration || 60,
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

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        success: true,
        eventId: workflowResult.eventId,
        joinUrl: workflowResult.joinUrl,
        calendarUrl: workflowResult.calendarUrl,
        invitedCount: workflowResult.invitedCount,
      }),
    };
  } catch (error) {
    console.error('Error triggering event:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      }),
    };
  }
};

