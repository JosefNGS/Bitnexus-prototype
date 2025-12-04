import type { Handler, HandlerEvent, HandlerContext } from '@netlify/functions';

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

    // 2. Parse request body
    const body = JSON.parse(event.body || '{}');
    const { sources, mergeDuplicates = true } = body;

    if (!sources || !Array.isArray(sources) || sources.length === 0) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing required field: sources (array)' }),
      };
    }

    // 3. Get n8n webhook URL
    const n8nWebhookUrl = process.env.N8N_CONTACT_SYNC_WEBHOOK_URL;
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
        sources,
        mergeDuplicates,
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
        contacts: workflowResult.contacts,
        syncedCount: workflowResult.syncedCount,
        duplicateCount: workflowResult.duplicateCount,
      }),
    };
  } catch (error) {
    console.error('Error syncing contacts:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error'
      }),
    };
  }
};

