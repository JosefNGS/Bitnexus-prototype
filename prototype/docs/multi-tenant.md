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

### 2. Tenant Service

The tenant service provides all tenant management operations:

```typescript
// src/react-app/services/tenant.ts
import { tenantService } from '@/react-app/services/tenant';

// Get current tenant
const tenant = await tenantService.getCurrent();

// List available tenants
const tenants = await tenantService.list();

// Switch tenant
await tenantService.switch(tenantId);

// Create tenant (Admin/Super Admin only)
const newTenant = await tenantService.create({
  name: 'New Tenant',
  slug: 'new-tenant',
  settings: { features: ['feature1', 'feature2'] }
});

// Update tenant (Admin/Super Admin only)
await tenantService.update(tenantId, { name: 'Updated Name' });

// Update tenant settings
await tenantService.updateSettings(tenantId, {
  features: ['new-feature'],
  featureFlags: { 'advanced-analytics': true }
});
```

### 3. Tenant-Aware API Client

The API client automatically includes tenant context in all requests:

```typescript
// src/react-app/services/api.ts

class ApiClient {
  private getHeaders(): HeadersInit {
    const tenantId = localStorage.getItem(STORAGE_KEYS.TENANT_ID);
    // ... automatically includes X-Tenant-ID header
  }
}
```

### 4. Tenant Switching

Tenant switching is handled by the TenantContext:

```typescript
// src/react-app/contexts/TenantContext.tsx
import { useTenant } from '@/react-app/contexts/TenantContext';

function MyComponent() {
  const { switchTenant, currentTenant, availableTenants } = useTenant();
  
  const handleSwitch = async () => {
    await switchTenant(newTenantId);
    // Page will reload to refresh all data
  };
}
```

### 5. Tenant Selection UI

Use the TenantSelector component for tenant switching:

```typescript
// src/react-app/components/TenantSelector.tsx
import TenantSelector from '@/react-app/components/TenantSelector';

// Dropdown variant (default)
<TenantSelector variant="dropdown" />

// Button variant
<TenantSelector variant="button" />

// Inline select variant
<TenantSelector variant="inline" showLabel={true} />
```

The TenantSelector is already integrated into the MainLayout for desktop views.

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

## Feature Flags & Settings

### Using Feature Flags

Check if a feature is enabled for the current tenant:

```typescript
import { useTenantFeatures } from '@/react-app/hooks/useTenantFeatures';

function MyComponent() {
  const { isFeatureEnabled, getFeatureConfig } = useTenantFeatures();
  
  if (isFeatureEnabled('advanced-analytics')) {
    // Show advanced analytics
  }
  
  const config = getFeatureConfig('advanced-analytics');
  // Use config for feature customization
}
```

### Checking Limits

```typescript
const { hasReachedLimit, getRemainingLimit } = useTenantFeatures();

if (hasReachedLimit('users', currentUserCount)) {
  // Show upgrade prompt
}

const remaining = getRemainingLimit('products', currentProductCount);
```

### Integration & Notification Settings

```typescript
const { isIntegrationEnabled, isNotificationEnabled } = useTenantFeatures();

if (isIntegrationEnabled('stripe')) {
  // Show Stripe integration options
}

if (isNotificationEnabled('email')) {
  // Enable email notifications
}
```

## Tenant Management (Admin/Super Admin)

### Creating Tenants

```typescript
import { tenantService } from '@/react-app/services/tenant';

const newTenant = await tenantService.create({
  name: 'Acme Corporation',
  slug: 'acme',
  domain: 'acme.bitnexus.com',
  settings: {
    features: ['affiliate-links', 'alliances'],
    featureFlags: {
      'advanced-analytics': { enabled: true },
      'custom-branding': { enabled: true, config: { logo: '...' } }
    },
    limits: {
      users: 100,
      products: 50,
      links: 1000
    }
  }
});
```

### Updating Tenant Settings

```typescript
// Update entire settings
await tenantService.updateSettings(tenantId, {
  features: ['new-feature'],
  featureFlags: {
    'beta-feature': { enabled: true }
  },
  limits: {
    users: 200
  }
});
```

## Best Practices

1. **Always Include Tenant Context**: All API calls automatically include tenant ID via API client.
2. **Validate Tenant Access**: Backend validates user has access to tenant on every request.
3. **Isolate Data**: Never show data from other tenants - backend enforces this.
4. **Clear on Switch**: All cached data is cleared when switching tenants (page reload).
5. **Persist Selection**: Current tenant is stored in localStorage automatically.
6. **Handle Errors**: Show clear errors when tenant access is denied.
7. **Feature Flags**: Use feature flags to enable/disable features per tenant.
8. **Check Limits**: Always check tenant limits before allowing resource creation.
9. **Profile Completeness**: Encourage users to complete their profiles for better experience.
10. **Role-Based Access**: Always check user roles before allowing actions.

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

## API Endpoints

The following tenant API endpoints are available:

- `GET /api/v1/tenant/current` - Get current tenant
- `GET /api/v1/tenant/list` - List available tenants for user
- `POST /api/v1/tenant/switch` - Switch to a different tenant
- `GET /api/v1/tenant/:id` - Get tenant details
- `POST /api/v1/tenant` - Create tenant (Admin/Super Admin)
- `PUT /api/v1/tenant/:id` - Update tenant (Admin/Super Admin)
- `DELETE /api/v1/tenant/:id` - Delete tenant (Super Admin only)
- `PUT /api/v1/tenant/:id/settings` - Update tenant settings (Admin/Super Admin)

## Components & Utilities

### Components
- **TenantSelector**: UI component for tenant switching (dropdown, button, or inline variants)
- **TenantProvider**: React context provider for tenant state management

### Services
- **tenantService**: Service for all tenant CRUD operations and management

### Hooks
- **useTenant**: Access current tenant, available tenants, and switch function
- **useTenantFeatures**: Access feature flags, limits, integrations, and settings

### Utilities
- **tenantSettings.ts**: Utility functions for checking features, limits, integrations, and notifications

## User Registration

Users can register for new accounts with tenant selection:

- **Registration Endpoint**: `POST /api/v1/auth/register`
- **Tenant Selection**: Users must select a tenant during registration
- **Automatic Profile Creation**: Profile is automatically created upon registration
- **Default Role**: New users are assigned the `newbie` role by default
- **Activity Tracking**: Registration is tracked in activity logs

See [User Profiles](./user-profiles.md#user-registration) for detailed registration documentation.

## Role Assignment

Admins and Super Admins can assign roles to users:

- **Role Assignment Endpoint**: `PUT /api/v1/users/:userId/role`
- **Admin Only**: Only users with `admin` or `super_admin` role can assign roles
- **Super Admin Restriction**: Only Super Admins can assign the `super_admin` role
- **2FA Enforcement**: Admin and Super Admin roles automatically require 2FA
- **Activity Tracking**: All role assignments are tracked

See [Permissions System](./permissions-system.md#role-assignment) for detailed role assignment documentation.

## Related Documentation

- [User Profiles](./user-profiles.md) - Profile structure, management, and registration
- [Permissions System](./permissions-system.md) - Role-based access control and role assignment
- [Activity Tracking](./activity-tracking.md) - User activity tracking and audit trails
- [Development Server](../server/README.md) - Multi-tenant server implementation

---

**Last Updated**: December 4, 2025

