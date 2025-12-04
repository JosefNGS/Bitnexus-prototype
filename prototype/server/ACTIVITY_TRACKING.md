# Activity Tracking System

The BitNexus prototype server includes comprehensive activity tracking for all user actions. Every action performed by a user is logged and associated with their profile.

## Tracked Activities

### Authentication Activities
- `user_login` - User logs in (email or OAuth)
- `user_logout` - User logs out
- `token_refresh` - User refreshes authentication token

### Profile Activities
- `profile_viewed` - User views their profile
- `profile_updated` - User updates profile information
- `profile_settings_changed` - User changes profile settings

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

### Marketplace Activities
- `marketplace_viewed` - User views marketplace
- `product_link_generated` - User generates affiliate link from marketplace

### Alliance Activities
- `alliance_viewed` - User views alliance page
- `alliance_member_viewed` - User views alliance member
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
- `post_created` - User creates a forum post
- `post_liked` - User likes a forum post

### Messaging Activities
- `message_sent` - User sends a message
- `message_received` - User receives a message
- `conversation_started` - User starts a conversation

## Activity Data Structure

Each activity log entry contains:

```javascript
{
  id: string,              // Unique activity ID
  userId: string,          // User who performed the action
  tenantId: string,        // Tenant context
  action: string,          // Action type (e.g., 'user_login')
  details: object,         // Action-specific details
  timestamp: string,       // ISO timestamp
  ipAddress: string,       // IP address (if available)
  userAgent: string,       // User agent (if available)
}
```

## Accessing Activity Logs

### Get User's Activity Log

```http
GET /api/v1/profile/activity
Authorization: Bearer <token>
```

Query Parameters:
- `limit` - Number of activities to return (default: 100)
- `offset` - Offset for pagination (default: 0)

Response:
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
      "timestamp": "2024-01-15T10:30:00Z"
    }
  ],
  "total": 150,
  "limit": 100,
  "offset": 0
}
```

## Multi-Tenant Isolation

All activities are tracked with tenant context:
- Activities are isolated by tenant
- Users can only see their own activities within their tenant
- Cross-tenant activity access is restricted

## Profile Association

Every activity is automatically associated with:
- User ID
- User Profile ID
- Tenant ID

This ensures complete traceability of all user actions back to their profile.

## Implementation Notes

- Activities are stored in-memory for the development server
- In production, activities should be stored in a database
- Activity logs are limited to 1000 entries per user (oldest removed)
- All API endpoints automatically track relevant activities
- Activities include request metadata (IP, user agent) when available

---

**Last Updated**: December 4, 2025

