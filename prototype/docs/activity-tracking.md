# Activity Tracking System Documentation

## Overview

The BitNexus prototype implements comprehensive activity tracking for all user actions. Every action performed by a user is logged and associated with their profile, providing complete audit trails and user activity history.

## Activity Tracking Architecture

### Server-Side Tracking

The development server (`prototype/server/index.js`) includes activity tracking middleware that automatically logs all user actions:

- **Automatic Logging**: All API endpoints track relevant activities
- **User Association**: Activities are linked to user IDs and profiles
- **Tenant Isolation**: Activities are scoped to tenant context
- **Metadata Capture**: IP address, user agent, and timestamp are recorded

### Frontend Integration

The frontend provides:
- **Activity Log Viewer**: Profile page Activity tab displays user activity history
- **Profile Service**: `profileService.getActivityLog()` method for fetching activities
- **Formatted Display**: Human-readable action descriptions and timestamps

## Tracked Activities

### Authentication Activities
- `user_login` - User logs in (email or OAuth)
- `user_logout` - User logs out
- `user_registered` - New user registration
- `token_refresh` - User refreshes authentication token

### Profile Activities
- `profile_viewed` - User views their profile
- `profile_updated` - User updates profile information
- `profile_settings_changed` - User changes profile settings
- `user_role_updated` - User role is changed (admin action)

### Affiliate Link Activities
- `affiliate_link_created` - User creates a new affiliate link
- `affiliate_link_viewed` - User views their affiliate links
- `affiliate_link_updated` - User updates an affiliate link
- `affiliate_link_paused` - User pauses an affiliate link
- `affiliate_link_resumed` - User resumes an affiliate link
- `affiliate_link_archived` - User archives an affiliate link
- `affiliate_link_deleted` - User deletes an affiliate link
- `affiliate_link_clicked` - Someone clicks on an affiliate link
- `affiliate_conversion` - A conversion occurs from an affiliate link

### Content Creation Activities
- `content_generated` - User generates content via Creator Command
- `content_published` - User publishes content
- `content_shared` - User shares content

### Dashboard Activities
- `dashboard_viewed` - User views dashboard
- `dashboard_metric_viewed` - User views specific dashboard metric

### Product Activities
- `product_viewed` - User views a product
- `product_searched` - User searches for products
- `product_filtered` - User filters products
- `product_grade_updated` - Product grade is updated (admin action)

### Marketplace Activities
- `marketplace_viewed` - User views marketplace
- `product_link_generated` - User generates affiliate link from marketplace

### Alliance Activities
- `alliance_viewed` - User views alliance page
- `alliance_created` - User creates an alliance (Team Leader)
- `alliance_updated` - User updates alliance details
- `alliance_member_viewed` - User views alliance member
- `alliance_member_added` - Member is added to alliance
- `alliance_member_removed` - Member is removed from alliance
- `alliance_joined` - User joins an alliance
- `alliance_left` - User leaves an alliance
- `alliance_tier_progress` - User's alliance tier changes

### Academy Activities
- `course_viewed` - User views a course
- `course_started` - User starts a course
- `course_completed` - User completes a course
- `event_registered` - User registers for an event
- `zoom_meeting_joined` - User joins a Zoom meeting

### Forum Activities
- `thread_created` - User creates a forum thread
- `thread_viewed` - User views a forum thread
- `thread_updated` - User updates a forum thread
- `thread_deleted` - User deletes a forum thread
- `thread_pinned` - Thread is pinned (Team Leader)
- `thread_locked` - Thread is locked (Team Leader)
- `post_created` - User creates a forum post
- `post_updated` - User updates a forum post
- `post_deleted` - User deletes a forum post
- `forum_exhort_added` - User adds exhort (like) to thread/post
- `forum_exhort_removed` - User removes exhort from thread/post

### Messaging Activities
- `message_sent` - User sends a message
- `message_received` - User receives a message
- `conversation_started` - User starts a conversation

## Activity Data Structure

Each activity log entry contains:

```typescript
interface ActivityLog {
  id: string;              // Unique activity ID
  userId: string;          // User who performed the action
  tenantId: string;        // Tenant context
  action: string;          // Action type (e.g., 'user_login')
  details: Record<string, unknown>;  // Action-specific details
  timestamp: string;       // ISO timestamp
  ipAddress?: string | null;  // IP address (if available)
  userAgent?: string | null;  // User agent (if available)
}
```

### Example Activity Entry

```json
{
  "id": "activity-1234567890-abc123",
  "userId": "user-1",
  "tenantId": "tenant-1",
  "action": "profile_updated",
  "details": {
    "fields": ["username", "bio", "phoneNumber"]
  },
  "timestamp": "2025-12-04T10:30:00.000Z",
  "ipAddress": "192.168.1.1",
  "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
}
```

## Accessing Activity Logs

### API Endpoint

```
GET /api/v1/profile/activity?limit=100&offset=0
Authorization: Bearer <token>
```

**Query Parameters:**
- `limit` - Number of activities to return (default: 100, max: 1000)
- `offset` - Offset for pagination (default: 0)

**Response:**
```json
{
  "activities": [
    {
      "id": "activity-123",
      "userId": "user-1",
      "tenantId": "tenant-1",
      "action": "affiliate_link_created",
      "details": {
        "linkId": "link-456",
        "productId": "product-789",
        "productName": "XMEV Bot"
      },
      "timestamp": "2025-12-04T10:30:00.000Z"
    }
  ],
  "total": 150,
  "limit": 100,
  "offset": 0
}
```

### Frontend Usage

```typescript
import { profileService } from '@/react-app/services/profile';

// Get activity log
const { activities, total, limit, offset } = await profileService.getActivityLog(50, 0);

// Display activities
activities.forEach(activity => {
  console.log(`${activity.action} at ${activity.timestamp}`);
  console.log('Details:', activity.details);
});
```

## Multi-Tenant Isolation

All activities are tracked with tenant context:
- Activities are isolated by tenant
- Users can only see their own activities within their tenant
- Cross-tenant activity access is restricted
- Super Admins can view activities across all tenants

## Profile Association

Every activity is automatically associated with:
- **User ID**: The user who performed the action
- **User Profile ID**: Links to the user's profile
- **Tenant ID**: Tenant context for multi-tenant isolation

This ensures complete traceability of all user actions back to their profile.

## Activity Storage

### Development Server

In the development server (`prototype/server/`):
- Activities are stored in-memory
- Each user has their own activity log (last 1000 entries)
- Global activity log for system-wide tracking
- Activities reset on server restart

### Production Considerations

In production:
- Activities should be stored in a database
- Consider using time-series database for efficient querying
- Implement data retention policies
- Archive old activities for long-term storage
- Use background jobs for activity aggregation

## Activity Log Limits

- **Per User**: Last 1000 activities (oldest removed when limit exceeded)
- **Global**: Unlimited (for system-wide analytics)
- **API Response**: Default 100 activities per request (max 1000)

## Best Practices

### For Developers

1. **Track All Actions**: Log all user actions that modify data or access sensitive information
2. **Include Context**: Add relevant details to activity entries
3. **Performance**: Activity logging should be non-blocking
4. **Privacy**: Don't log sensitive data (passwords, tokens, full payment details)
5. **Consistency**: Use consistent action naming conventions

### For Users

1. **Review Activity**: Regularly review your activity log for security
2. **Report Suspicious Activity**: Report any suspicious activities immediately
3. **Privacy**: Be aware that all actions are logged for security and audit purposes

## Security Considerations

- **Access Control**: Users can only view their own activity logs
- **Admin Access**: Admins can view activity logs for users in their tenant
- **Super Admin Access**: Super Admins can view all activity logs
- **Audit Trail**: Activity logs provide complete audit trail for compliance
- **Data Protection**: Sensitive data is not logged in activity details

## Related Documentation

- [User Profiles](./user-profiles.md) - Profile management and activity log viewer
- [Multi-Tenant Architecture](./multi-tenant.md) - Tenant scoping and activity isolation
- [Development Server](../server/ACTIVITY_TRACKING.md) - Server-side activity tracking implementation
- [Permissions System](./permissions-system.md) - Role-based access to activity logs

---

**Last Updated**: December 4, 2025  
**Version**: 1.0



