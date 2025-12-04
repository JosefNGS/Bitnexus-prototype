# Permissions System Documentation

## Overview

The BitNexus prototype implements a comprehensive role-based access control (RBAC) system with granular permissions for all features. This ensures users can only access features and perform actions appropriate for their role.

## User Roles

The system supports seven user roles:

1. **Super Admin** (Developers/System Owners Only)
   - Full system-wide access
   - All permissions granted
   - Requires 2FA

2. **Admin**
   - Tenant management within assigned tenants
   - User management and content moderation
   - Requires 2FA

3. **Network Builder**
   - Organization and product management
   - Multi-alliance view and analytics
   - Product assignment

4. **Team Leader**
   - Alliance creation and management
   - Team member management
   - Forum moderation
   - Alliance metrics access

5. **Affiliate Marketer**
   - Content creation and affiliate link generation (derived from base links)
   - Social media posting
   - Contact management and outreach
   - Alliance participation

6. **Newbie**
   - Limited access for new users
   - Guided onboarding experience
   - Can upgrade to Affiliate Marketer after completing onboarding

7. **Free User**
   - Free tier access with limited functionality
   - Read-only access to most features
   - Cannot create or manage affiliate links
   - Limited social posting capabilities
   - Cannot send marketing emails
   - Can access Academy and educational content
   - Can participate in forums (read-only or limited posting)
   - Can upgrade to paid subscription ($49/month) for full features

## Permission Types

### Alliance Permissions
- `alliance:create` - Create new alliances
- `alliance:update` - Update alliance details
- `alliance:delete` - Delete alliances
- `alliance:view` - View alliance information
- `alliance:join` - Join alliances
- `alliance:leave` - Leave alliances
- `alliance:manage_members` - Add/remove alliance members
- `alliance:view_metrics` - View alliance performance metrics

### Forum Permissions
- `forum:create_thread` - Create discussion threads
- `forum:update_thread` - Edit threads
- `forum:delete_thread` - Delete threads
- `forum:pin_thread` - Pin threads (sticky)
- `forum:lock_thread` - Lock threads
- `forum:create_post` - Create posts/replies
- `forum:update_post` - Edit posts
- `forum:delete_post` - Delete posts
- `forum:moderate` - Moderate forum content

### Affiliate Link Permissions
- `affiliate:create_link` - Generate affiliate links
- `affiliate:update_link` - Edit affiliate links
- `affiliate:delete_link` - Delete affiliate links
- `affiliate:view_analytics` - View link analytics

### Base Affiliate Link Permissions (Super Admin/Team Leader)
- `affiliate:manage_base_links` - Manage base affiliate links for products
- `affiliate:create_base_link` - Create new base affiliate links
- `affiliate:update_base_link` - Update base affiliate link settings
- `affiliate:delete_base_link` - Delete base affiliate links
- `affiliate:rotate_base_link` - Manually trigger base link rotation

### Content Creation Permissions
- `content:generate` - Generate AI content
- `content:post_social` - Post to social platforms
- `content:compose_email` - Compose marketing emails

### Contact Management Permissions
- `contacts:sync` - Sync contacts from external sources
- `contacts:manage` - Manage contact lists
- `contacts:view` - View contacts

### Outreach Permissions
- `outreach:send_email` - Send outreach emails
- `outreach:create_sequence` - Create follow-up sequences
- `outreach:manage_sequences` - Manage sequences

### Event Permissions
- `events:create` - Create events and webinars
- `events:manage` - Manage events
- `events:view` - View events

### User Management Permissions
- `users:view` - View user information
- `users:manage` - Manage users
- `users:delete` - Delete users

### Tenant Management Permissions
- `tenant:manage` - Manage tenant settings
- `tenant:view_all` - View all tenants

### Product Management Permissions
- `products:manage` - Manage products
- `products:view` - View products

### Analytics Permissions
- `analytics:view_own` - View own analytics
- `analytics:view_alliance` - View alliance analytics
- `analytics:view_all` - View all analytics

## Permission Checking

### Frontend Usage

#### Using the usePermissions Hook

```typescript
import { usePermissions } from '@/react-app/hooks/usePermissions';

function MyComponent() {
  const { 
    canCreateAlliance, 
    hasPermission,
    isTeamLeader,
    canModerateForum 
  } = usePermissions();

  return (
    <div>
      {canCreateAlliance() && (
        <button>Create Alliance</button>
      )}
      
      {hasPermission('forum:moderate') && (
        <ModerationTools />
      )}
      
      {isTeamLeader && (
        <TeamLeaderDashboard />
      )}
    </div>
  );
}
```

#### Direct Permission Utilities

```typescript
import { 
  hasPermission, 
  canCreateAlliance,
  canModerateForum 
} from '@/react-app/utils/permissions';
import { useAuth } from '@/react-app/services/auth';

function MyComponent() {
  const { user } = useAuth();
  
  if (canCreateAlliance(user)) {
    // Show create alliance button
  }
  
  if (hasPermission(user, 'forum:moderate')) {
    // Show moderation tools
  }
}
```

### Backend Validation

All API endpoints validate permissions server-side:

```javascript
// Example: Alliance creation endpoint
app.post('/api/v1/alliances', authenticateToken, (req, res) => {
  // Check if user is Team Leader
  if (req.userData.role !== 'team_leader' && !req.userData.isSuperAdmin) {
    return res.status(403).json({ error: 'Only Team Leaders can create alliances' });
  }
  
  // Proceed with creation
});
```

## Permission Mapping

### Super Admin
- **All Permissions**: Has access to all features and data

### Admin
- Alliance viewing, joining, metrics
- Full forum access and moderation
- Full affiliate link management
- Content generation and posting
- Contact management
- Outreach management
- Event management
- User management (within tenants)
- Analytics (own and alliance)

### Network Builder
- Alliance viewing and joining
- Forum participation
- Full affiliate link management
- Content generation and posting
- Contact management
- Outreach management
- Event management
- Product management
- Analytics (own and alliance)

### Team Leader
- Full alliance management (create, update, delete)
- Alliance member management
- Full forum access and moderation
- Full affiliate link management
- **Base affiliate link management** for products in their alliances
- Content generation and posting
- Contact management
- Outreach management
- Event management
- Analytics (own and alliance)

### Affiliate Marketer
- Alliance viewing and joining
- Forum participation
- Full affiliate link management (derived from base links)
- Content generation and posting
- Contact management
- Outreach management
- Event viewing
- Analytics (own only)

### Newbie
- Alliance viewing and joining
- Basic forum participation
- Analytics viewing (own only)
- Content generation (limited)
- Contact viewing

## Resource Ownership

Some permissions check resource ownership:

- **Update/Delete Actions**: Users can update/delete their own resources, or Team Leaders/Admins can update/delete resources in their scope
- **Alliance Management**: Team Leaders can only manage their own alliances (unless Super Admin)
- **Forum Moderation**: Team Leaders can moderate forums for their alliances

## Best Practices

### Frontend
1. **Always Check Permissions**: Use `usePermissions` hook before showing/hiding UI elements
2. **Graceful Degradation**: Hide features user can't access rather than showing error messages
3. **Consistent Checks**: Use the same permission checks in multiple places
4. **User Feedback**: Show clear messages when actions are restricted

### Backend
1. **Always Validate**: Never trust frontend permission checks alone
2. **Resource Ownership**: Check if user owns the resource for update/delete actions
3. **Role Validation**: Verify user role matches required permissions
4. **Audit Logging**: Log all permission checks and violations

## Security Considerations

- **Backend Validation**: All permissions are validated on the backend
- **JWT Tokens**: User roles are included in JWT tokens for efficient checking
- **Tenant Isolation**: Permissions are scoped to tenant context
- **Audit Trail**: All permission checks and violations are logged
- **Super Admin Override**: Super Admin can bypass all checks (with audit logging)

## Role Assignment

### Role Assignment Endpoint

Admins and Super Admins can assign roles to users:

```
PUT /api/v1/users/:userId/role
Authorization: Bearer <token>
Body: {
  role: 'super_admin' | 'admin' | 'network_builder' | 'team_leader' | 'affiliate_marketer' | 'newbie' | 'free_user'
}
```

### Role Assignment Rules

- **Admin/Super Admin Only**: Only users with `admin` or `super_admin` role can assign roles
- **Super Admin Restriction**: Only Super Admins can assign the `super_admin` role
- **2FA Enforcement**: When assigning `admin` or `super_admin` role, 2FA is automatically enabled
- **Activity Tracking**: All role assignments are tracked in activity logs

### Role Assignment Response

```json
{
  "success": true,
  "user": {
    "id": "user-123",
    "email": "user@example.com",
    "role": "team_leader"
  }
}
```

### Error Responses

**403 Forbidden** - User doesn't have permission to assign roles:
```json
{
  "error": "Only admins can assign roles"
}
```

**403 Forbidden** - Non-Super Admin trying to assign Super Admin role:
```json
{
  "error": "Only Super Admins can assign Super Admin role"
}
```

**400 Bad Request** - Invalid role:
```json
{
  "error": "Invalid role"
}
```

## Related Documentation

- [Multi-Tenant Architecture](./multi-tenant.md) - Tenant scoping and user roles
- [Alliance System](./alliance-system.md) - Alliance permissions
- [Forum System](./forum-system.md) - Forum permissions
- [User Profiles](./user-profiles.md) - User role information and profile management
- [Affiliate Link Management](./affiliate-links.md) - Base affiliate link permissions

---

**Last Updated**: December 4, 2025
**Version**: 1.1

**Note**: Base affiliate link management permissions (`affiliate:manage_base_links`, `affiliate:create_base_link`, `affiliate:update_base_link`, `affiliate:delete_base_link`, `affiliate:rotate_base_link`) are granted to Super Admins (all products) and Team Leaders (products in their alliances only).

