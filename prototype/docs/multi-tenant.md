# Multi-Tenant Architecture Guide

## Overview

The BitNexus prototype is built as a **multi-tenant application**, allowing users to belong to and switch between multiple tenants (organizations, teams, or workspaces).

## Architecture

### Tenant Model

```typescript
interface Tenant {
  id: string;
  name: string;
  slug: string;
  domain?: string;
  settings: TenantSettings;
  createdAt: string;
  updatedAt: string;
}

interface TenantSettings {
  theme?: string;
  features: string[];
  limits: {
    users?: number;
    products?: number;
    // ... other limits
  };
}
```

### Tenant Context

```typescript
// src/react-app/contexts/TenantContext.tsx

interface TenantContextType {
  currentTenant: Tenant | null;
  availableTenants: Tenant[];
  switchTenant: (tenantId: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

export function TenantProvider({ children }: { children: ReactNode }) {
  const [currentTenant, setCurrentTenant] = useState<Tenant | null>(null);
  const [availableTenants, setAvailableTenants] = useState<Tenant[]>([]);
  // ... implementation
}

export function useTenant() {
  const context = useContext(TenantContext);
  if (!context) {
    throw new Error('useTenant must be used within TenantProvider');
  }
  return context;
}
```

## Implementation

### 1. Tenant Provider Setup

Wrap the app with `TenantProvider`:

```typescript
// src/App.tsx
import { TenantProvider } from '@/react-app/contexts/TenantContext';

export default function App() {
  return (
    <AuthProvider>
      <TenantProvider>
        <Router>
          <AppRoutes />
        </Router>
      </TenantProvider>
    </AuthProvider>
  );
}
```

### 2. Tenant-Aware API Client

Update API client to include tenant header:

```typescript
// src/react-app/services/api.ts

class ApiClient {
  private getTenantHeader(): HeadersInit {
    const tenantId = localStorage.getItem('current_tenant_id');
    return tenantId ? { 'X-Tenant-ID': tenantId } : {};
  }

  private async request<T>(endpoint: string, options: RequestInit = {}) {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...this.getTenantHeader(),
      ...options.headers,
    };
    // ... rest of implementation
  }
}
```

### 3. Tenant Switching

```typescript
// src/react-app/contexts/TenantContext.tsx

const switchTenant = async (tenantId: string) => {
  try {
    setIsLoading(true);
    
    // Validate user has access to tenant
    const hasAccess = await tenantService.checkAccess(tenantId);
    if (!hasAccess) {
      throw new Error('Access denied to this tenant');
    }

    // Store current tenant
    localStorage.setItem('current_tenant_id', tenantId);
    
    // Fetch tenant details
    const tenant = await tenantService.getById(tenantId);
    setCurrentTenant(tenant);

    // Clear cached data
    clearAllCaches();

    // Refresh current page data
    window.location.reload(); // Or use router to refresh
  } catch (error) {
    setError(error.message);
  } finally {
    setIsLoading(false);
  }
};
```

### 4. Tenant Selection UI

```typescript
// src/react-app/components/TenantSelector.tsx

export default function TenantSelector() {
  const { currentTenant, availableTenants, switchTenant } = useTenant();

  return (
    <select
      value={currentTenant?.id || ''}
      onChange={(e) => switchTenant(e.target.value)}
    >
      {availableTenants.map(tenant => (
        <option key={tenant.id} value={tenant.id}>
          {tenant.name}
        </option>
      ))}
    </select>
  );
}
```

## Data Isolation

### Tenant-Scoped Queries

All API calls must be tenant-scoped:

```typescript
// src/react-app/services/products.ts

export const productsService = {
  async getAll(filters?: ProductFilters) {
    // Tenant ID is automatically included in API client
    return apiClient.get<Product[]>('/products', filters);
  },
  
  async getById(id: string) {
    // Backend validates tenant access
    return apiClient.get<Product>(`/products/${id}`);
  },
};
```

### Cache Management

Clear tenant-specific caches when switching:

```typescript
// src/react-app/utils/cache.ts

export function clearAllCaches() {
  // Clear React Query cache
  queryClient.clear();
  
  // Clear localStorage tenant-specific data
  Object.keys(localStorage).forEach(key => {
    if (key.startsWith('tenant_')) {
      localStorage.removeItem(key);
    }
  });
}
```

## User Profiles

### Profile Structure

Every user has a comprehensive profile that includes:

**Contact Information:**
- Phone number
- Email (can differ from user account email)
- Address (street, city, state, postal code, country)

**Professional Information:**
- Website
- Company
- Job title

**Social & Financial:**
- Social media links (Twitter, LinkedIn, etc.)
- Cryptocurrency wallet address
- Payment methods (bank accounts, PayPal, crypto wallets, etc.)

**Security & Preferences:**
- Two-factor authentication status
- Notification preferences (email, SMS)

**Localization:**
- Timezone
- Locale

### Profile Management

- Profiles are automatically created on first login
- All profile data is tenant-scoped
- Users can update their profiles through the Profile page
- Profile fields support privacy controls (public, tenant-only, private)

## User Roles

The system supports the following user roles:

1. **Super Admin** (Developers/System Owners Only)
   - System-wide access to all tenants and data
   - Full administrative control
   - Requires 2FA

2. **Admin**
   - Tenant management within assigned tenants
   - User management and content moderation
   - Requires 2FA

3. **Network Builder**
   - Organization and product management
   - Multi-alliance view and analytics

4. **Team Leader**
   - Alliance creation and management
   - Team member management
   - Forum moderation

5. **Affiliate Marketer**
   - Content creation and affiliate link generation
   - Social media posting
   - Contact management and outreach

6. **Newbie**
   - Limited access for new users
   - Guided onboarding experience
   - Can upgrade to Affiliate Marketer after onboarding

## Best Practices

1. **Always Include Tenant Context**: All API calls must include tenant ID.
2. **Validate Tenant Access**: Backend validates user has access to tenant.
3. **Isolate Data**: Never show data from other tenants.
4. **Clear on Switch**: Clear all cached data when switching tenants.
5. **Persist Selection**: Store current tenant in localStorage.
6. **Handle Errors**: Show clear errors when tenant access is denied.
7. **Profile Completeness**: Encourage users to complete their profiles for better experience.
8. **Role-Based Access**: Always check user roles before allowing actions.

## Security Considerations

- **Backend Validation**: Backend must validate tenant access for every request.
- **Token Scoping**: JWT tokens may include tenant IDs for validation.
- **Data Leakage Prevention**: Ensure no cross-tenant data leakage in UI or API responses.

---

**Related Documentation**:
- [Architecture](./architecture.md)
- [API Integration](./api-integration.md)
- [State Management](./state-management.md)

---

**Last Updated**: December 4, 2025

