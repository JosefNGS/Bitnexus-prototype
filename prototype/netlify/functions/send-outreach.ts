import type { Handler, HandlerEvent, HandlerContext } from '@netlify/functions';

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
 *   "templateId": "template_456"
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
    const { sequenceId, recipients, templateId, delayHours } = body;

    if (!recipients || !Array.isArray(recipients) || recipients.length === 0) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing required field: recipients (array)' }),
      };
    }

    const n8nWebhookUrl = process.env.N8N_OUTREACH_WEBHOOK_URL;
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
        sequenceId,
        recipients,
        templateId,
        delayHours: delayHours || 24,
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
        outreachId: workflowResult.outreachId,
        scheduledCount: workflowResult.scheduledCount,
      }),
    };
  } catch (error) {
    console.error('Error sending outreach:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      }),
    };
  }
};

