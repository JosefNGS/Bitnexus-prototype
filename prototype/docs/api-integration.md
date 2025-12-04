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

### Base API Configuration

Create a base API client service:

```typescript
// src/react-app/services/api.ts

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';
const API_VERSION = 'v1';

interface ApiResponse<T> {
  data: T;
  error?: string;
  message?: string;
}

class ApiClient {
  private baseUrl: string;

  constructor() {
    this.baseUrl = `${API_URL}/api/${API_VERSION}`;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const token = localStorage.getItem('bitnexus_token');
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers,
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }

      const data = await response.json();
      return { data };
    } catch (error) {
      return {
        data: null as T,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, body: unknown): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  async put<T>(endpoint: string, body: unknown): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body),
    });
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

export const apiClient = new ApiClient();
```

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

## Error Handling

### Global Error Handler

```typescript
// src/react-app/services/api.ts

const handleApiError = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'string') {
    return error;
  }
  return 'An unknown error occurred';
};

// Use in API client
try {
  const response = await fetch(/* ... */);
  // ...
} catch (error) {
  const errorMessage = handleApiError(error);
  // Handle error
}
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
3. **Error Handling**: Always handle errors gracefully
4. **Loading States**: Show loading indicators during API calls
5. **Token Management**: Store tokens securely, refresh when needed
6. **Caching**: Cache API responses when appropriate
7. **Retry Logic**: Implement retry for failed requests when appropriate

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

**Related Documentation**:
- [Architecture](./architecture.md)
- [State Management](./state-management.md)
- [Development Guide](./development-guide.md)
- [Affiliate Link Management](./affiliate-links.md) - Complete affiliate link system documentation

