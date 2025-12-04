// Enhanced Base API Client for BitNexus Prototype
// Includes: Error handling middleware, Request/response interceptors, Retry logic, Request caching

import { ApiResponse, ApiRequestConfig, ApiInterceptorConfig, CacheEntry, RetryConfig } from '@/react-app/types';
import { STORAGE_KEYS, ERROR_MESSAGES } from '@/react-app/constants';

const API_URL = (import.meta.env?.VITE_API_URL as string) || 'http://localhost:4000';
const API_VERSION = 'v1';

// Default retry configuration
const DEFAULT_RETRY_CONFIG: RetryConfig = {
  maxAttempts: 3,
  delay: 1000, // 1 second
  backoffMultiplier: 2,
  retryableStatuses: [408, 429, 500, 502, 503, 504],
  retryableErrors: ['NetworkError', 'TimeoutError'],
};

// Cache configuration
const DEFAULT_CACHE_TTL = 5 * 60 * 1000; // 5 minutes
const MAX_CACHE_SIZE = 100; // Maximum number of cached entries

class ApiClient {
  private baseUrl: string;
  private requestInterceptors: Array<NonNullable<ApiInterceptorConfig['onRequest']>> = [];
  private responseInterceptors: Array<NonNullable<ApiInterceptorConfig['onResponse']>> = [];
  private errorInterceptors: Array<NonNullable<ApiInterceptorConfig['onError']>> = [];
  private cache: Map<string, CacheEntry<unknown>> = new Map();

  constructor() {
    this.baseUrl = `${API_URL}/api/${API_VERSION}`;
    
    // Add default error handler
    this.addErrorInterceptor(this.defaultErrorHandler.bind(this));
  }

  /**
   * Add request interceptor
   */
  addRequestInterceptor(interceptor: NonNullable<ApiInterceptorConfig['onRequest']>): void {
    this.requestInterceptors.push(interceptor);
  }

  /**
   * Add response interceptor
   */
  addResponseInterceptor(interceptor: NonNullable<ApiInterceptorConfig['onResponse']>): void {
    this.responseInterceptors.push(interceptor);
  }

  /**
   * Add error interceptor
   */
  addErrorInterceptor(interceptor: NonNullable<ApiInterceptorConfig['onError']>): void {
    this.errorInterceptors.push(interceptor);
  }

  /**
   * Clear all interceptors
   */
  clearInterceptors(): void {
    this.requestInterceptors = [];
    this.responseInterceptors = [];
    this.errorInterceptors = [];
  }

  /**
   * Get headers with authentication and tenant context
   */
  private getHeaders(config: ApiRequestConfig = {}): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...((config.headers as Record<string, string>) || {}),
    };

    if (!config.skipAuth) {
      const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }

    if (!config.skipTenant) {
      const tenantId = localStorage.getItem(STORAGE_KEYS.TENANT_ID);
      if (tenantId) {
        headers['X-Tenant-ID'] = tenantId;
      }
    }

    return headers;
  }

  /**
   * Default error handler middleware
   */
  private async defaultErrorHandler(error: Error, _config: ApiRequestConfig): Promise<Error> {
    // Handle authentication errors
    if (error.message.includes('401') || error.message.includes('Unauthorized')) {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
      window.location.href = '/login';
      return new Error(ERROR_MESSAGES.UNAUTHORIZED);
    }

    // Handle permission errors
    if (error.message.includes('403') || error.message.includes('Forbidden')) {
      return new Error(ERROR_MESSAGES.FORBIDDEN);
    }

    // Handle not found errors
    if (error.message.includes('404') || error.message.includes('Not Found')) {
      return new Error(ERROR_MESSAGES.NOT_FOUND);
    }

    // Handle server errors
    if (error.message.includes('500') || error.message.includes('Server Error')) {
      return new Error(ERROR_MESSAGES.SERVER_ERROR);
    }

    return error;
  }

  /**
   * Generate cache key from request config
   */
  private generateCacheKey(endpoint: string, config: ApiRequestConfig): string {
    const cacheKey = config.cacheKey || `${config.method || 'GET'}:${endpoint}`;
    if (config.body) {
      return `${cacheKey}:${JSON.stringify(config.body)}`;
    }
    return cacheKey;
  }

  /**
   * Get cached response if available and valid
   */
  private getCached<T>(cacheKey: string): T | null {
    const entry = this.cache.get(cacheKey) as CacheEntry<T> | undefined;
    if (!entry) {
      return null;
    }

    const now = Date.now();
    if (now - entry.timestamp > entry.ttl) {
      // Cache expired
      this.cache.delete(cacheKey);
      return null;
    }

    return entry.data;
  }

  /**
   * Set cache entry
   */
  private setCache<T>(cacheKey: string, data: T, ttl: number): void {
    // Check cache size and evict oldest entries if needed
    if (this.cache.size >= MAX_CACHE_SIZE) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey) {
        this.cache.delete(firstKey);
      }
    }

    this.cache.set(cacheKey, {
      data,
      timestamp: Date.now(),
      ttl,
      key: cacheKey,
    });
  }

  /**
   * Clear cache
   */
  clearCache(pattern?: string): void {
    if (!pattern) {
      this.cache.clear();
      return;
    }

    // Clear cache entries matching pattern
    for (const key of this.cache.keys()) {
      if (key.includes(pattern)) {
        this.cache.delete(key);
      }
    }
  }

  /**
   * Check if error is retryable
   */
  private isRetryableError(error: Error, status: number | null, retryConfig: RetryConfig): boolean {
    if (retryConfig.retryableErrors.some(errType => error.name === errType || error.message.includes(errType))) {
      return true;
    }

    if (status && retryConfig.retryableStatuses.includes(status)) {
      return true;
    }

    return false;
  }

  /**
   * Calculate retry delay with exponential backoff
   */
  private calculateRetryDelay(attempt: number, retryConfig: RetryConfig): number {
    return retryConfig.delay * Math.pow(retryConfig.backoffMultiplier, attempt - 1);
  }

  /**
   * Retry logic with exponential backoff
   */
  private async retryRequest<T>(
    requestFn: () => Promise<ApiResponse<T>>,
    _config: ApiRequestConfig,
    retryConfig: RetryConfig = DEFAULT_RETRY_CONFIG
  ): Promise<ApiResponse<T>> {
    let lastError: Error | null = null;
    let lastStatus: number | null = null;

    for (let attempt = 1; attempt <= retryConfig.maxAttempts; attempt++) {
      try {
        const response = await requestFn();
        return response;
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
        
        // Extract status code from error if available
        if (lastError.message.match(/\d{3}/)) {
          const match = lastError.message.match(/(\d{3})/);
          if (match) {
            lastStatus = parseInt(match[1], 10);
          }
        }

        // Check if we should retry
        if (attempt < retryConfig.maxAttempts && this.isRetryableError(lastError, lastStatus, retryConfig)) {
          const delay = this.calculateRetryDelay(attempt, retryConfig);
          await new Promise(resolve => setTimeout(resolve, delay));
          continue;
        }

        // Don't retry or max attempts reached
        throw lastError;
      }
    }

    throw lastError || new Error(ERROR_MESSAGES.UNKNOWN_ERROR);
  }

  /**
   * Execute request with timeout
   */
  private async executeRequestWithTimeout(
    url: string,
    config: ApiRequestConfig,
    timeout: number
  ): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, {
        ...config,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      return response;
    } catch (error) {
      clearTimeout(timeoutId);
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error('Request timeout');
      }
      throw error;
    }
  }

  /**
   * Apply request interceptors
   */
  private async applyRequestInterceptors(config: ApiRequestConfig): Promise<ApiRequestConfig> {
    let processedConfig = { ...config };

    for (const interceptor of this.requestInterceptors) {
      processedConfig = await interceptor(processedConfig);
    }

    return processedConfig;
  }

  /**
   * Apply response interceptors
   */
  private async applyResponseInterceptors<T>(response: Response, data: T): Promise<T> {
    let processedData = data;

    for (const interceptor of this.responseInterceptors) {
      processedData = await interceptor(response, processedData);
    }

    return processedData;
  }

  /**
   * Apply error interceptors
   */
  private async applyErrorInterceptors(error: Error, config: ApiRequestConfig): Promise<Error> {
    let processedError = error;

    for (const interceptor of this.errorInterceptors) {
      processedError = await interceptor(processedError, config);
    }

    return processedError;
  }

  /**
   * Handle API response
   */
  private async handleResponse<T>(response: Response, config: ApiRequestConfig): Promise<ApiResponse<T>> {
    // Handle error responses
    if (!response.ok) {
      let errorMessage: string = ERROR_MESSAGES.UNKNOWN_ERROR;

      // Try to parse error message from response
      try {
        const errorData = await response.json();
        errorMessage = (errorData.message || errorData.error || ERROR_MESSAGES.UNKNOWN_ERROR) as string;
      } catch {
        // Response might not be JSON
        errorMessage = (response.statusText || ERROR_MESSAGES.UNKNOWN_ERROR) as string;
      }

      const error = new Error(`${response.status}: ${errorMessage}`);
      
      // Apply error interceptors
      const processedError = await this.applyErrorInterceptors(error, config);
      throw processedError;
    }

    // Parse successful response
    let data: T;
    try {
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        // Handle non-JSON responses
        const text = await response.text();
        data = text as unknown as T;
      }
    } catch (error) {
      throw new Error(ERROR_MESSAGES.UNKNOWN_ERROR);
    }

    // Apply response interceptors
    const processedData = await this.applyResponseInterceptors(response, data);

    return { data: processedData };
  }

  /**
   * Core request method with all middleware applied
   */
  private async request<T>(
    endpoint: string,
    options: ApiRequestConfig = {}
  ): Promise<ApiResponse<T>> {
    // Apply request interceptors
    const config = await this.applyRequestInterceptors(options);

    // Generate cache key
    const cacheKey = this.generateCacheKey(endpoint, config);
    
    // Check cache for GET requests
    if (!config.skipCache && config.method === 'GET' && !config.body) {
      const cached = this.getCached<T>(cacheKey);
      if (cached !== null) {
        return { data: cached };
      }
    }

    // Build full URL
    const url = endpoint.startsWith('http') 
      ? endpoint 
      : `${this.baseUrl}${endpoint}`;

    // Get headers
    const headers = this.getHeaders(config);

    // Set timeout
    const timeout = config.timeout || 30000; // Default 30 seconds

    // Create request function
    const requestFn = async (): Promise<ApiResponse<T>> => {
      try {
        const response = await this.executeRequestWithTimeout(url, {
          ...config,
          headers,
        }, timeout);

        const result = await this.handleResponse<T>(response, config);

        // Cache successful GET responses
        if (!config.skipCache && config.method === 'GET' && !config.body && response.ok) {
          const ttl = config.cacheTTL || DEFAULT_CACHE_TTL;
          this.setCache(cacheKey, result.data, ttl);
        }

        return result;
      } catch (error) {
        if (error instanceof Error) {
          const processedError = await this.applyErrorInterceptors(error, config);
          throw processedError;
        }
        throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
      }
    };

    // Apply retry logic if not skipped
    if (config.skipRetry) {
      return await requestFn();
    }

    const retryConfig: RetryConfig = {
      ...DEFAULT_RETRY_CONFIG,
      maxAttempts: config.retryAttempts || DEFAULT_RETRY_CONFIG.maxAttempts,
      delay: config.retryDelay || DEFAULT_RETRY_CONFIG.delay,
    };

    return await this.retryRequest(requestFn, config, retryConfig);
  }

  /**
   * GET request
   */
  async get<T>(endpoint: string, params?: Record<string, unknown>, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    let url = endpoint;
    
    if (params) {
      const queryParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, String(value));
        }
      });
      const queryString = queryParams.toString();
      if (queryString) {
        url += `?${queryString}`;
      }
    }

    return this.request<T>(url, { ...config, method: 'GET' });
  }

  /**
   * POST request
   */
  async post<T>(endpoint: string, body?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  /**
   * PUT request
   */
  async put<T>(endpoint: string, body?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  /**
   * PATCH request
   */
  async patch<T>(endpoint: string, body?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  /**
   * DELETE request
   */
  async delete<T>(endpoint: string, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { ...config, method: 'DELETE' });
  }

  /**
   * Replace URL parameters
   */
  replaceParams(endpoint: string, params: Record<string, string>): string {
    let url = endpoint;
    Object.entries(params).forEach(([key, value]) => {
      url = url.replace(`:${key}`, value);
    });
    return url;
  }
}

// Export singleton instance
export const apiClient = new ApiClient();

// Export class for custom instances if needed
export { ApiClient };
