# State Management Guide

## Overview

The BitNexus prototype uses React's built-in state management (useState, Context API) for state management. This guide covers patterns, best practices, and when to use different approaches.

## State Management Strategy

### Current Approach

- **Local State**: `useState` for component-specific state
- **Global State**: React Context API for shared state (auth, theme)
- **Server State**: Fetch on mount, or use service layer

### When to Use What

| State Type | Solution | Example |
|------------|----------|---------|
| Component-specific | `useState` | Form inputs, modal open/close |
| Shared across components | Context API | User authentication, theme |
| Server data | Fetch + useState | API responses, dashboard data |
| Derived state | `useMemo` | Computed values from props/state |

## Local State (useState)

### Basic Pattern

```typescript
import { useState } from 'react';

export default function Component() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? 'Close' : 'Open'}
      </button>
    </div>
  );
}
```

### Complex State

```typescript
interface FormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export default function LoginForm() {
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
    rememberMe: false,
  });

  const updateField = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <form>
      <input
        value={formData.email}
        onChange={(e) => updateField('email', e.target.value)}
      />
      <input
        type="password"
        value={formData.password}
        onChange={(e) => updateField('password', e.target.value)}
      />
      <input
        type="checkbox"
        checked={formData.rememberMe}
        onChange={(e) => updateField('rememberMe', e.target.checked)}
      />
    </form>
  );
}
```

## Context API (Global State)

### Authentication Context

Current implementation in `src/react-app/services/auth.tsx`:

```typescript
interface AuthContextType {
  user: User | null;
  isPending: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isPending, setIsPending] = useState(true);

  // Auth logic...

  return (
    <AuthContext.Provider value={{ user, isPending, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
```

### Using Context

```typescript
import { useAuth } from '@/react-app/services/auth';

export default function DashboardPage() {
  const { user, logout } = useAuth();

  if (!user) {
    return <div>Please log in</div>;
  }

  return (
    <div>
      <h1>Welcome, {user.name}</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### Creating New Contexts

```typescript
// src/react-app/contexts/ThemeContext.tsx

import { createContext, useContext, useState, ReactNode } from 'react';

interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
```

## Server State Management

### Fetch on Mount Pattern

```typescript
import { useState, useEffect } from 'react';
import { productsService } from '@/react-app/services/products';

export default function MarketplacePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await productsService.getAll();
        setProducts(data.products);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load');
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

### Custom Hook for Data Fetching

```typescript
// src/react-app/hooks/useProducts.ts

import { useState, useEffect } from 'react';
import { productsService, Product } from '@/react-app/services/products';

interface UseProductsResult {
  products: Product[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useProducts(): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await productsService.getAll();
      setProducts(data.products);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return {
    products,
    loading,
    error,
    refetch: fetchProducts,
  };
}

// Usage
export default function MarketplacePage() {
  const { products, loading, error, refetch } = useProducts();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <button onClick={refetch}>Refresh</button>
      {products.map(product => (
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  );
}
```

## Derived State (useMemo)

### Computed Values

```typescript
import { useMemo } from 'react';

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Expensive calculation - memoize
  const totalEarnings = useMemo(() => {
    return transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  }, [transactions]);

  // Filtered list - memoize
  const recentTransactions = useMemo(() => {
    return transactions
      .sort((a, b) => b.date.getTime() - a.date.getTime())
      .slice(0, 10);
  }, [transactions]);

  return (
    <div>
      <div>Total Earnings: ${totalEarnings}</div>
      <div>
        {recentTransactions.map(t => (
          <div key={t.id}>{t.description}</div>
        ))}
      </div>
    </div>
  );
}
```

## Callback Memoization (useCallback)

### Preventing Unnecessary Re-renders

```typescript
import { useState, useCallback } from 'react';

export default function ParentComponent() {
  const [count, setCount] = useState(0);

  // Memoize callback to prevent child re-renders
  const handleClick = useCallback(() => {
    setCount(prev => prev + 1);
  }, []); // Empty deps - function never changes

  return (
    <div>
      <ChildComponent onClick={handleClick} />
      <div>Count: {count}</div>
    </div>
  );
}

// Child component receives stable callback
const ChildComponent = React.memo(({ onClick }: { onClick: () => void }) => {
  return <button onClick={onClick}>Increment</button>;
});
```

## State Lifting

### Sharing State Between Components

```typescript
// Parent component manages state
export default function ProductPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div>
      <ProductList 
        onSelect={setSelectedProduct}
        selectedId={selectedProduct?.id}
      />
      {selectedProduct && (
        <ProductDetails product={selectedProduct} />
      )}
    </div>
  );
}

// Child components receive state and callbacks
function ProductList({ onSelect, selectedId }: Props) {
  return (
    <div>
      {products.map(product => (
        <div
          key={product.id}
          onClick={() => onSelect(product)}
          className={selectedId === product.id ? 'selected' : ''}
        >
          {product.name}
        </div>
      ))}
    </div>
  );
}
```

## Best Practices

### 1. Keep State Local When Possible

```typescript
// Good: Local state for component-specific data
function Modal() {
  const [isOpen, setIsOpen] = useState(false);
  // ...
}

// Avoid: Lifting state unnecessarily
function App() {
  const [modalOpen, setModalOpen] = useState(false);
  // Used only in Modal component - should be local
}
```

### 2. Minimize Context Usage

```typescript
// Good: Context for truly global state (auth, theme)
// Avoid: Context for component-specific state
// Avoid: Context for server data (use fetch/hooks instead)
```

### 3. Normalize State Structure

```typescript
// Good: Normalized structure
interface State {
  users: { [id: string]: User };
  products: { [id: string]: Product };
  selectedUserId: string | null;
}

// Avoid: Nested, redundant data
interface BadState {
  users: User[];
  selectedUser: User; // Redundant - can derive from users + selectedUserId
}
```

### 4. Use TypeScript for State

```typescript
// Always type state
const [user, setUser] = useState<User | null>(null);
const [count, setCount] = useState<number>(0);
const [formData, setFormData] = useState<FormData>({
  email: '',
  password: '',
});
```

### 5. Handle Loading and Error States

```typescript
// Always handle loading and error states
const [data, setData] = useState<Data | null>(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);
```

## Future Considerations

### When to Consider External State Management

Consider Zustand, Redux Toolkit, or React Query if:
- Context API causes performance issues (too many re-renders)
- Need complex state logic (undo/redo, time travel)
- Need advanced server state management (caching, invalidation)
- State becomes difficult to manage with Context

### React Query for Server State

For advanced server state management:

```typescript
import { useQuery } from '@tanstack/react-query';

function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: () => productsService.getAll(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
```

**Benefits**:
- Automatic caching
- Background refetching
- Optimistic updates
- Request deduplication

---

**Related Documentation**:
- [Component Guide](./component-guide.md)
- [API Integration](./api-integration.md)
- [Architecture](./architecture.md)

---

**Last Updated**: December 4, 2025

