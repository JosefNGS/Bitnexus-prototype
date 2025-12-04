# API Integration Guide

## Overview

The BitNexus prototype communicates with the Elixir/Phoenix backend exclusively through REST APIs and WebSockets. This guide covers API integration patterns, authentication, and best practices.

## Architecture

### Communication Flow

```
React Prototype (Frontend)
    ↓ HTTP/WebSocket
REST API / Phoenix Channels (Backend)
    ↓
Elixir/Phoenix Application
```

### Separation Principle

- **No Direct Code Dependencies**: Prototype never imports Elixir code
- **API Contracts**: Communication via well-defined API contracts
- **Independent Deployment**: Frontend and backend deploy separately

## API Client Setup

### Enhanced Base API Client

The BitNexus prototype uses an enhanced API client with comprehensive features including error handling middleware, request/response interceptors, automatic retry logic, and request caching.

```typescript
// src/react-app/services/api.ts

import { apiClient } from '@/react-app/services/api';
import { ApiRequestConfig } from '@/react-app/types';

// Basic usage
const response = await apiClient.get<Product[]>('/products');

// With configuration options
const response = await apiClient.get<Product[]>('/products', {
  page: 1,
  limit: 20
}, {
  cacheTTL: 10 * 60 * 1000, // Cache for 10 minutes
  timeout: 15000, // 15 second timeout
  retryAttempts: 3
});
```

### Key Features

The enhanced API client includes:

1. **Error Handling Middleware** - Automatic error handling with custom interceptors
2. **Request/Response Interceptors** - Transform requests and responses
3. **Retry Logic** - Automatic retry with exponential backoff
4. **Request Caching** - In-memory caching for GET requests
5. **Timeout Support** - Configurable request timeouts
6. **Multi-Tenant Support** - Automatic tenant header injection
7. **Authentication** - Automatic token management and refresh

## Authentication

### Token Management

```typescript
// src/react-app/services/auth.tsx

// Store token after login
const storeToken = (token: string) => {
  localStorage.setItem('bitnexus_token', token);
};

// Retrieve token
const getToken = (): string | null => {
  return localStorage.getItem('bitnexus_token');
};

// Remove token on logout
const removeToken = () => {
  localStorage.removeItem('bitnexus_token');
};
```

### Authentication Flow

1. **Login**:
   ```typescript
   const login = async (email: string, password: string) => {
     const response = await apiClient.post('/auth/login', {
       email,
       password,
     });

     if (response.data && response.data.token) {
       storeToken(response.data.token);
       return response.data;
     }
     throw new Error(response.error || 'Login failed');
   };
   ```

2. **OAuth Callback**:
   ```typescript
   const exchangeCodeForToken = async (code: string, state: string) => {
     const response = await apiClient.post('/auth/callback', {
       code,
       state,
     });

     if (response.data && response.data.token) {
       storeToken(response.data.token);
       return response.data;
     }
     throw new Error(response.error || 'Token exchange failed');
   };
   ```

3. **Token Refresh**:
   ```typescript
   const refreshToken = async () => {
     const response = await apiClient.post('/auth/refresh', {});

     if (response.data && response.data.token) {
       storeToken(response.data.token);
       return response.data.token;
     }
     throw new Error(response.error || 'Token refresh failed');
   };
   ```

## API Service Patterns

### Domain-Specific Services

Create service modules for each domain:

```typescript
// src/react-app/services/products.ts

import { apiClient } from './api';

export interface Product {
  id: string;
  name: string;
  grade: 'S' | 'A+' | 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D' | 'F';
  commissionRate: number;
  roi: number;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  page: number;
  perPage: number;
}

export const productsService = {
  async getAll(filters?: {
    grade?: string;
    category?: string;
    page?: number;
  }): Promise<ProductsResponse> {
    const queryParams = new URLSearchParams();
    if (filters?.grade) queryParams.append('grade', filters.grade);
    if (filters?.category) queryParams.append('category', filters.category);
    if (filters?.page) queryParams.append('page', filters.page.toString());

    const endpoint = `/products${queryParams.toString() ? `?${queryParams}` : ''}`;
    const response = await apiClient.get<ProductsResponse>(endpoint);
    
    if (response.error) {
      throw new Error(response.error);
    }
    
    return response.data!;
  },

  async getById(id: string): Promise<Product> {
    const response = await apiClient.get<Product>(`/products/${id}`);
    
    if (response.error) {
      throw new Error(response.error);
    }
    
    return response.data!;
  },

  async getAffiliateLink(productId: string, customParams?: {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_term?: string;
    utm_content?: string;
  }): Promise<AffiliateLink> {
    // Creates a user affiliate link derived from product's base affiliate link
    const response = await apiClient.post<AffiliateLink>(
      `/api/v1/affiliate/links`,
      {
        productId,
        customParams: customParams || {},
      }
    );
    
    if (response.error) {
      throw new Error(response.error);
    }
    
    return response.data!;
  },
};
```

### Using Services in Components

```typescript
// src/react-app/pages/Marketplace.tsx

import { useState, useEffect } from 'react';
import { productsService, Product } from '@/react-app/services/products';

export default function MarketplacePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await productsService.getAll({ page: 1 });
        setProducts(response.products);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {products.map(product => (
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  );
}
```

## WebSocket Integration

### Phoenix Channels Client

```typescript
// src/react-app/services/websocket.ts

import { Socket } from 'phoenix';

const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:4000/socket';

class WebSocketService {
  private socket: Socket | null = null;
  private channels: Map<string, any> = new Map();

  connect(token: string) {
    this.socket = new Socket(WS_URL, {
      params: { token },
    });

    this.socket.connect();
  }

  joinChannel(channelName: string, topic: string, callbacks: {
    onMessage?: (payload: unknown) => void;
    onError?: (error: unknown) => void;
  }) {
    if (!this.socket) {
      throw new Error('Socket not connected');
    }

    const channel = this.socket.channel(topic, {});

    channel.on('message', (payload) => {
      callbacks.onMessage?.(payload);
    });

    channel.onError((error) => {
      callbacks.onError?.(error);
    });

    channel.join()
      .receive('ok', () => {
        console.log(`Joined ${topic}`);
      })
      .receive('error', (error) => {
        console.error(`Failed to join ${topic}:`, error);
      });

    this.channels.set(channelName, channel);
    return channel;
  }

  leaveChannel(channelName: string) {
    const channel = this.channels.get(channelName);
    if (channel) {
      channel.leave();
      this.channels.delete(channelName);
    }
  }

  disconnect() {
    this.channels.forEach((channel) => channel.leave());
    this.channels.clear();
    this.socket?.disconnect();
    this.socket = null;
  }
}

export const wsService = new WebSocketService();
```

### Using WebSockets in Components

```typescript
// src/react-app/pages/GlobalArena.tsx

import { useEffect } from 'react';
import { wsService } from '@/react-app/services/websocket';
import { useAuth } from '@/react-app/services/auth';

export default function GlobalArenaPage() {
  const { user } = useAuth();
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    if (!user) return;

    const token = localStorage.getItem('bitnexus_token');
    if (!token) return;

    wsService.connect(token);

    wsService.joinChannel(
      'arena',
      'arena:global',
      {
        onMessage: (payload) => {
          if (payload.type === 'leaderboard_update') {
            setLeaderboard(payload.data);
          }
        },
        onError: (error) => {
          console.error('Arena channel error:', error);
        },
      }
    );

    return () => {
      wsService.leaveChannel('arena');
      wsService.disconnect();
    };
  }, [user]);

  return (
    <div>
      {/* Leaderboard display */}
    </div>
  );
}
```

## Enhanced API Client Features

### 1. Error Handling Middleware

The API client includes built-in error handling middleware that automatically handles common HTTP errors:

- **401 Unauthorized**: Automatically clears tokens and redirects to login
- **403 Forbidden**: Returns permission error message
- **404 Not Found**: Returns not found error message
- **500+ Server Errors**: Returns server error message

You can add custom error interceptors for additional error handling:

```typescript
import { apiClient } from '@/react-app/services/api';

// Add custom error interceptor
apiClient.addErrorInterceptor(async (error, config) => {
  // Log error to analytics
  console.error('API Error:', error.message, config);
  
  // Custom error handling logic
  if (error.message.includes('rate limit')) {
    // Handle rate limiting
    return new Error('Too many requests. Please try again later.');
  }
  
  return error;
});
```

### 2. Request/Response Interceptors

Interceptors allow you to modify requests before they're sent and transform responses before they're returned:

```typescript
// Add request interceptor (runs before each request)
apiClient.addRequestInterceptor((config) => {
  // Add custom headers
  config.headers = {
    ...config.headers,
    'X-Custom-Header': 'value',
  };
  
  // Modify request body
  if (config.body) {
    const body = JSON.parse(config.body as string);
    body.timestamp = Date.now();
    config.body = JSON.stringify(body);
  }
  
  return config;
});

// Add response interceptor (runs after each response)
apiClient.addResponseInterceptor(async (response, data) => {
  // Transform response data
  if (Array.isArray(data)) {
    return data.map(item => ({
      ...item,
      processedAt: new Date().toISOString(),
    }));
  }
  
  return data;
});
```

### 3. Retry Logic

The API client automatically retries failed requests with exponential backoff. You can configure retry behavior per request:

```typescript
// Default retry configuration
const response = await apiClient.get('/products'); // Retries up to 3 times

// Custom retry configuration
const response = await apiClient.post('/products', productData, {
  retryAttempts: 5, // Retry up to 5 times
  retryDelay: 2000, // Initial delay of 2 seconds
  skipRetry: false, // Set to true to disable retry for this request
});

// Retry is automatically triggered for:
// - Network errors
// - HTTP 408 (Timeout)
// - HTTP 429 (Rate Limit)
// - HTTP 500, 502, 503, 504 (Server Errors)
```

### 4. Request Caching

GET requests are automatically cached to improve performance. Cache management is built-in:

```typescript
// Automatic caching (default 5 minutes)
const response1 = await apiClient.get('/products'); // Fetches from API
const response2 = await apiClient.get('/products'); // Returns from cache

// Custom cache TTL
const response = await apiClient.get('/products', {}, {
  cacheTTL: 10 * 60 * 1000, // Cache for 10 minutes
});

// Skip caching
const response = await apiClient.get('/products', {}, {
  skipCache: true, // Always fetch fresh data
});

// Custom cache key
const response = await apiClient.get('/products', {}, {
  cacheKey: 'products-list-v2', // Use custom cache key
});

// Clear cache
apiClient.clearCache(); // Clear all cache
apiClient.clearCache('/products'); // Clear cache matching pattern
```

### 5. Request Configuration Options

All request methods support configuration options:

```typescript
interface ApiRequestConfig {
  skipAuth?: boolean;          // Skip authentication header
  skipTenant?: boolean;        // Skip tenant header
  skipCache?: boolean;         // Skip caching
  skipRetry?: boolean;         // Skip retry logic
  cacheKey?: string;           // Custom cache key
  cacheTTL?: number;           // Cache time-to-live in milliseconds
  retryAttempts?: number;      // Number of retry attempts
  retryDelay?: number;         // Initial retry delay in milliseconds
  timeout?: number;            // Request timeout in milliseconds
  headers?: Record<string, string>; // Additional headers
}
```

### 6. Advanced Usage Examples

```typescript
// Example: Cached GET request with custom timeout
const products = await apiClient.get<Product[]>('/products', {
  page: 1,
  category: 'crypto'
}, {
  cacheTTL: 5 * 60 * 1000,
  timeout: 10000,
});

// Example: POST request with retry and custom headers
const newProduct = await apiClient.post<Product>('/products', productData, {
  retryAttempts: 5,
  headers: {
    'X-Request-ID': generateRequestId(),
  },
});

// Example: Request with all features disabled
const response = await apiClient.delete('/products/123', {
  skipCache: true,
  skipRetry: true,
  timeout: 5000,
});
```

### Error Boundaries

```typescript
// src/react-app/components/ErrorBoundary.tsx

import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: unknown) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>Something went wrong</h2>
          <p>{this.state.error?.message}</p>
        </div>
      );
    }

    return this.props.children;
  }
}
```

## Mock Data for Development

### Mock Service Pattern

```typescript
// src/react-app/services/products.mock.ts

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'XMEV Bot',
    grade: 'S',
    commissionRate: 0.15,
    roi: 1.2,
  },
  // ... more mock data
];

export const mockProductsService = {
  async getAll() {
    return new Promise<ProductsResponse>((resolve) => {
      setTimeout(() => {
        resolve({
          products: mockProducts,
          total: mockProducts.length,
          page: 1,
          perPage: 10,
        });
      }, 500);
    });
  },
};
```

### Switching Between Mock and Real API

```typescript
// src/react-app/services/products.ts

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

import { mockProductsService } from './products.mock';
import { realProductsService } from './products.api';

export const productsService = USE_MOCK 
  ? mockProductsService 
  : realProductsService;
```

## API Contract Documentation

### Expected API Endpoints

Document expected endpoints in a separate file:

```typescript
// src/react-app/services/api.contracts.ts

/**
 * API Contracts
 * 
 * This file documents the expected API endpoints and their contracts.
 * Update this when backend API changes.
 */

export const API_ENDPOINTS = {
  // Authentication
  AUTH_LOGIN: '/auth/login',
  AUTH_LOGOUT: '/auth/logout',
  AUTH_CALLBACK: '/auth/callback',
  AUTH_REFRESH: '/auth/refresh',
  
  // Products
  PRODUCTS_LIST: '/api/v1/products',
  PRODUCT_DETAIL: '/api/v1/products/:id',
  PRODUCT_AFFILIATE_LINK: '/api/v1/products/:id/affiliate-link', // Legacy endpoint
  // Base Affiliate Links (Super Admin/Team Leader)
  BASE_AFFILIATE_LINKS: '/api/v1/products/:id/base-links',
  BASE_AFFILIATE_LINK_DETAIL: '/api/v1/base-links/:id',
  BASE_AFFILIATE_LINK_CREATE: '/api/v1/products/:id/base-links',
  BASE_AFFILIATE_LINK_UPDATE: '/api/v1/base-links/:id',
  BASE_AFFILIATE_LINK_DELETE: '/api/v1/base-links/:id',
  BASE_AFFILIATE_LINK_ROTATE: '/api/v1/base-links/:id/rotate',
  
  // Dashboard
  DASHBOARD_DATA: '/dashboard',
  
  // Alliance
  ALLIANCE_DATA: '/alliance',
  ALLIANCE_MEMBERS: '/alliance/members',
  
  // ... more endpoints
} as const;
```

## Best Practices

1. **Centralize API Calls**: Use service modules, not direct fetch calls
2. **Type Safety**: Define TypeScript interfaces for all API responses
3. **Error Handling**: Always handle errors gracefully - the API client includes built-in error handling middleware
4. **Loading States**: Show loading indicators during API calls
5. **Token Management**: Tokens are automatically managed by the API client
6. **Caching**: Use request caching for GET requests that don't change frequently:
   - Set appropriate `cacheTTL` values based on data freshness requirements
   - Use `skipCache: true` for requests that must always be fresh
   - Clear cache when data is updated (e.g., after POST/PUT/DELETE operations)
7. **Retry Logic**: Retry logic is automatic - configure per request when needed:
   - Use default retry for transient failures (network errors, 5xx errors)
   - Increase `retryAttempts` for critical requests
   - Disable retry with `skipRetry: true` for non-idempotent operations
8. **Timeouts**: Set appropriate timeouts for different request types:
   - Quick reads: 5-10 seconds
   - Standard operations: 15-30 seconds
   - Long-running operations: 60+ seconds
9. **Interceptors**: Use interceptors for cross-cutting concerns:
   - Logging all API requests/responses
   - Adding analytics tracking
   - Transforming data formats
   - Handling common error scenarios
10. **Cache Management**: Clear cache strategically:
    - Clear specific endpoints after mutations
    - Clear all cache on logout
    - Use cache patterns for bulk clearing

## Base Affiliate Link Integration

**CRITICAL**: Products have system-level base affiliate links that user links are derived from. When creating affiliate links, the system automatically:

1. Finds an active base link for the product
2. If rotation is enabled, selects the base link with lowest usage
3. Creates user link with `baseLinkId` reference
4. User link inherits base URL and invite code from base link

**Example**:
```typescript
// Create user affiliate link (automatically uses base link)
const userLink = await affiliateService.createLink('product-1', {
  utm_source: 'instagram',
  utm_campaign: 'summer2025',
});

// User link will have:
// - baseLinkId: reference to base link
// - inviteCode: inherited from base link (if applicable)
// - url: base link URL + UTM parameters
```

**Base Link Management** (Super Admin/Team Leader):
```typescript
// Get base links for a product
const baseLinks = await baseAffiliateLinkService.getBaseLinks('product-1');

// Create new base link
const newBaseLink = await baseAffiliateLinkService.createBaseLink('product-1', {
  inviteCode: 'ABC123XY',
  baseUrl: 'https://www.xmev.io/ai',
  rotationEnabled: true,
  maxUses: 100,
  rotationThreshold: 80,
});

// Manually trigger rotation
const rotationResult = await baseAffiliateLinkService.rotateBaseLink('base-link-id');
```

---

**Last Updated**: December 4, 2025

**API Integration Layer Status**: ✅ Complete

All API Integration Layer components from the build plan have been implemented:
- ✅ Enhanced Base API client with middleware support
- ✅ Error handling middleware with custom interceptors
- ✅ Request/response interceptors for request/response transformation
- ✅ Automatic retry logic with exponential backoff
- ✅ Request caching with configurable TTL and cache management

**Related Documentation**:
- [Architecture](./architecture.md)
- [State Management](./state-management.md)
- [Development Guide](./development-guide.md)
- [Affiliate Link Management](./affiliate-links.md) - Complete affiliate link system documentation
- [Build Plan](./build-plan.md) - See Phase 1, Section 5 for API Integration Layer requirements

