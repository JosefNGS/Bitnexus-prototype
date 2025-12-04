# User Profiles Documentation

## Overview

Every user in the BitNexus system has a comprehensive profile that stores personal information, contact details, professional information, payment methods, and preferences. Profiles are tenant-scoped and automatically created on first login.

## Profile Structure

### TypeScript Interface

```typescript
interface UserProfile {
  id: string;
  userId: string;
  tenantId: string;
  username: string;
  avatar?: string | null;
  bio?: string | null;
  
  // Contact Information
  phoneNumber?: string | null;
  email?: string | null; // Can be different from user.email
  
  // Address Information
  address?: Address | null;
  
  // Professional
  website?: string | null;
  company?: string | null;
  jobTitle?: string | null;
  
  // Social & Financial
  socialLinks?: Record<string, string>;
  walletAddress?: string | null;
  paymentMethods?: PaymentMethod[];
  
  // Security & Preferences
  twoFactorEnabled: boolean;
  notificationsEnabled: boolean;
  emailNotifications?: boolean;
  smsNotifications?: boolean;
  
  // Localization
  timezone?: string | null;
  locale?: string | null;
  
  createdAt: string;
  updatedAt: string;
}

interface Address {
  street?: string | null;
  city?: string | null;
  state?: string | null;
  postalCode?: string | null;
  country?: string | null;
  formatted?: string | null; // Full formatted address
}

interface PaymentMethod {
  id: string;
  type: 'bank_account' | 'paypal' | 'crypto_wallet' | 'stripe' | 'other';
  provider?: string | null;
  accountName?: string | null;
  accountNumber?: string | null; // Last 4 digits for display
  isDefault: boolean;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}
```

## Profile Fields

### Basic Information

- **username**: Unique username within the tenant
- **avatar**: URL to profile picture
- **bio**: User biography or description

### Contact Information

- **phoneNumber**: Contact phone number (format: +1-555-0100)
- **email**: Contact email address (can differ from user account email)

### Address Information

The `address` object contains:
- **street**: Street address
- **city**: City name
- **state**: State or province
- **postalCode**: Postal or ZIP code
- **country**: Country name or code
- **formatted**: Full formatted address string (auto-generated)

### Professional Information

- **website**: Personal or business website URL
- **company**: Company name
- **jobTitle**: Job title or professional role

### Social & Financial

- **socialLinks**: Object containing social media links:
  ```typescript
  {
    twitter: 'https://twitter.com/username',
    linkedin: 'https://linkedin.com/in/username',
    facebook: 'https://facebook.com/username',
    // ... other platforms
  }
  ```
- **walletAddress**: Cryptocurrency wallet address
- **paymentMethods**: Array of payment methods for receiving commissions/payments

### Security & Preferences

- **twoFactorEnabled**: Whether 2FA is enabled (required for Admin and Super Admin)
- **notificationsEnabled**: Global notification toggle
- **emailNotifications**: Email notification preference
- **smsNotifications**: SMS notification preference

### Localization

- **timezone**: User's timezone (e.g., 'America/New_York', 'Europe/London')
- **locale**: User's locale (e.g., 'en-US', 'en-GB', 'es-ES')

## Profile Management

### Automatic Creation

When a user logs in for the first time, a profile is automatically created with:
- `username`: Generated from email (before @)
- `avatar`: null
- `bio`: null
- `phoneNumber`: null
- `email`: User's account email
- `address`: null
- `website`: null
- `company`: null
- `jobTitle`: null
- `socialLinks`: {}
- `walletAddress`: null
- `paymentMethods`: []
- `twoFactorEnabled`: false (true for Admin/Super Admin)
- `notificationsEnabled`: true
- `emailNotifications`: true
- `smsNotifications`: false
- `timezone`: 'UTC'
- `locale`: 'en-US'

### Profile Updates

Users can update their profiles through:
- **Profile Page** (`/profile`): Full profile editing interface
- **API Endpoint**: `PUT /api/v1/profiles/:id`

### Validation

All profile fields are validated on update:
- **Phone Number**: Must match valid phone format
- **Email**: Must be valid email format
- **Address**: All address fields validated for completeness
- **Website**: Must be valid URL format
- **Timezone**: Must be valid IANA timezone
- **Locale**: Must be valid BCP 47 locale code

### Privacy Controls

Users can control visibility of profile fields:
- **Public**: Visible to all users
- **Tenant-Only**: Visible only to users in the same tenant
- **Private**: Visible only to the user

## Tenant Scoping

- All profiles are scoped to a specific tenant
- Users can have different profiles in different tenants
- Profile data is isolated per tenant
- Switching tenants loads the profile for that tenant

## Role-Specific Requirements

### Super Admin & Admin
- **2FA Required**: `twoFactorEnabled` must be `true`
- **Enhanced Security**: Additional security measures for profile updates

### Newbie
- **Onboarding**: Profile completion is part of onboarding flow
- **Limited Fields**: Some fields may be restricted until upgrade

## API Endpoints

### Get Profile
```
GET /api/v1/profiles/me
```

### Update Profile
```
PUT /api/v1/profiles/:id
Body: {
  phoneNumber?: string;
  email?: string;
  address?: Address;
  website?: string;
  company?: string;
  jobTitle?: string;
  socialLinks?: Record<string, string>;
  walletAddress?: string;
  timezone?: string;
  locale?: string;
  // ... other fields
}
```

### Add Payment Method
```
POST /api/v1/profiles/:id/payment-methods
Body: {
  type: 'bank_account' | 'paypal' | 'crypto_wallet' | 'stripe' | 'other';
  provider?: string;
  accountName?: string;
  accountNumber?: string;
  isDefault?: boolean;
}
```

### Remove Payment Method
```
DELETE /api/v1/profiles/:id/payment-methods/:methodId
```

## Activity Tracking

All profile updates are tracked in the activity log:
- Profile view
- Profile update
- Payment method addition/removal
- Address update
- Contact information update

## Best Practices

1. **Complete Profiles**: Encourage users to complete their profiles for better experience
2. **Validate Input**: Always validate profile data on both frontend and backend
3. **Privacy First**: Respect user privacy settings for profile visibility
4. **Secure Storage**: Payment methods and sensitive data must be encrypted
5. **Activity Logging**: Log all profile changes for audit purposes
6. **Tenant Isolation**: Never show profile data from other tenants
7. **Role Enforcement**: Enforce role-specific requirements (e.g., 2FA for admins)

## Related Documentation

- [Multi-Tenant Architecture](./multi-tenant.md) - Tenant scoping and management
- [User Roles & Permissions](../RULES.md#29-user-roles--permissions) - Role-based access control
- [Activity Tracking](./multi-tenant.md#activity-tracking) - Profile activity logging

---

**Last Updated**: December 4, 2025  
**Version**: 1.0

