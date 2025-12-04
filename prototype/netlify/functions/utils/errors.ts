// Error handling utilities for Netlify Functions

export interface ErrorResponse {
  statusCode: number;
  body: string;
  headers?: Record<string, string>;
}

/**
 * Create standardized error response
 */
export function createErrorResponse(
  statusCode: number,
  error: string,
  details?: Record<string, unknown>
): ErrorResponse {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      success: false,
      error,
      ...details,
    }),
  };
}

/**
 * Create success response
 */
export function createSuccessResponse(
  data: Record<string, unknown>,
  statusCode: number = 200
): ErrorResponse {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      success: true,
      ...data,
    }),
  };
}

/**
 * Handle function errors consistently
 */
export function handleFunctionError(error: unknown): ErrorResponse {
  console.error('[Function Error]', error);

  if (error instanceof Error) {
    // Known error types
    if (error.message.includes('Unauthorized') || error.message.includes('token')) {
      return createErrorResponse(401, 'Unauthorized', { message: error.message });
    }
    if (error.message.includes('not configured') || error.message.includes('missing')) {
      return createErrorResponse(500, 'Configuration error', { message: error.message });
    }
    return createErrorResponse(500, 'Internal server error', { message: error.message });
  }

  return createErrorResponse(500, 'Unknown error occurred');
}



