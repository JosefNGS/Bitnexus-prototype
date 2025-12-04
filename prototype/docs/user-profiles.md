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

## User Registration

### Registration Flow

Users can register for a new account through the registration page (`/register`):

1. **Select Tenant**: Choose a tenant during registration
2. **Enter Details**: Provide name, email, and password
3. **Password Validation**: Password must be at least 8 characters
4. **Automatic Profile Creation**: Profile is automatically created upon successful registration
5. **Default Role**: New users are assigned the `newbie` role by default

### Registration Endpoint

```
POST /api/v1/auth/register
Body: {
  email: string;
  password: string;
  name?: string;
  tenantId?: string;
}
```

Response:
```json
{
  "user": {
    "id": "user-123",
    "email": "user@example.com",
    "name": "User Name",
    "role": "newbie",
    "tenantId": "tenant-1",
    "profile": { ... }
  },
  "token": "jwt-token-here"
}
```

## Profile Management

### Automatic Creation

When a user registers or logs in for the first time, a profile is automatically created with:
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
- **Profile Page** (`/profile`): Comprehensive tabbed interface with:
  - **Overview Tab**: Quick profile summary and avatar
  - **Personal Tab**: Username, bio, avatar URL editing
  - **Contact Tab**: Email, phone number, full address form
  - **Professional Tab**: Website, company, job title, social links
  - **Payment Tab**: Payment methods display, wallet address
  - **Security Tab**: 2FA, notifications, timezone, locale settings
  - **Activity Tab**: Activity log viewer with formatted history
- **API Endpoint**: `PUT /api/v1/profile`

### Profile Page Features

The Profile page provides a comprehensive interface for managing all profile information:

- **Tabbed Navigation**: Easy access to different profile sections
- **Edit Mode**: Toggle edit mode to modify profile fields
- **Save/Cancel**: Save changes or cancel editing
- **Real-time Validation**: Form validation with error messages
- **Activity Log**: View complete activity history
- **Responsive Design**: Mobile-first design following Nexus OS aesthetic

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
GET /api/v1/profile
Authorization: Bearer <token>
```

Response:
```json
{
  "user": {
    "id": "user-123",
    "email": "user@example.com",
    "name": "User Name",
    "role": "affiliate_marketer",
    "tenantId": "tenant-1"
  },
  "profile": {
    "id": "profile-123",
    "username": "username",
    "bio": "User bio",
    // ... all profile fields
  }
}
```

### Update Profile
```
PUT /api/v1/profile
Authorization: Bearer <token>
Body: {
  username?: string;
  bio?: string;
  avatar?: string;
  phoneNumber?: string;
  email?: string;
  address?: Address;
  website?: string;
  company?: string;
  jobTitle?: string;
  socialLinks?: Record<string, string>;
  walletAddress?: string;
  twoFactorEnabled?: boolean;
  notificationsEnabled?: boolean;
  emailNotifications?: boolean;
  smsNotifications?: boolean;
  timezone?: string;
  locale?: string;
  paymentMethods?: PaymentMethod[];
  // ... other fields
}
```

### Get Activity Log
```
GET /api/v1/profile/activity?limit=100&offset=0
Authorization: Bearer <token>
```

Response:
```json
{
  "activities": [
    {
      "id": "activity-123",
      "userId": "user-123",
      "tenantId": "tenant-1",
      "action": "profile_updated",
      "details": {
        "fields": ["username", "bio"]
      },
      "timestamp": "2025-12-04T10:30:00Z",
      "ipAddress": "192.168.1.1",
      "userAgent": "Mozilla/5.0..."
    }
  ],
  "total": 150,
  "limit": 100,
  "offset": 0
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

All profile updates and user actions are tracked in the activity log:

### Tracked Profile Actions
- Profile view
- Profile update (with field-level tracking)
- Payment method addition/removal
- Address update
- Contact information update
- Security settings changes (2FA, notifications)
- Registration
- Login/logout

### Activity Log Features

The Profile page includes an Activity tab that displays:
- **Formatted Actions**: Human-readable action descriptions
- **Timestamps**: Formatted date/time for each activity
- **Action Details**: JSON details of what changed
- **Chronological Order**: Most recent activities first
- **Pagination**: Load more activities as needed

### Activity Log Service

The frontend uses `profileService.getActivityLog()` to fetch activities:

```typescript
import { profileService } from '@/react-app/services/profile';

const { activities, total } = await profileService.getActivityLog(50, 0);
```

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

## Frontend Implementation

### Profile Service

The `profileService` provides methods for profile management:

```typescript
import { profileService } from '@/react-app/services/profile';

// Get current profile
const { user, profile } = await profileService.getProfile();

// Update profile
const updated = await profileService.updateProfile({
  username: 'newusername',
  bio: 'Updated bio',
  // ... other fields
});

// Get activity log
const { activities, total } = await profileService.getActivityLog(50, 0);
```

### Profile Page Component

The Profile page (`/profile`) is located at:
- `prototype/src/react-app/pages/Profile.tsx`

Key features:
- Tabbed interface for different profile sections
- Edit mode with save/cancel functionality
- Real-time form validation
- Activity log viewer
- Responsive mobile-first design

---

**Last Updated**: December 4, 2025  
**Version**: 1.1

