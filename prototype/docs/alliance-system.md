# Alliance System Documentation

## Overview

The Alliance System enables users to form product-focused groups for collaborative affiliate marketing, network building, and shared success. Alliances function as organized teams with leadership roles, shared resources, and integrated communication channels.

## Core Concepts

### Product-Focused Groups

Each Alliance is primarily focused on promoting one or more specific products from the Marketplace. This product focus enables:
- **Targeted Marketing**: Concentrated efforts on specific products
- **Expertise Building**: Team members become experts in their alliance's products
- **Performance Tracking**: Clear metrics tied to specific products
- **Resource Sharing**: Shared strategies, content, and best practices

### Team Leadership

Alliances are managed by **Team Leaders** who have special permissions:
- Create and manage alliances
- Add/remove team members
- Moderate alliance forums and chats
- View alliance metrics and analytics
- Coordinate team activities

### Multi-Alliance Support

Users can be members of multiple alliances simultaneously, allowing them to:
- Participate in different product-focused groups
- Access multiple product portfolios
- Build diverse networks
- Maximize earning potential

## Data Model

### Alliance Structure

```typescript
interface Alliance {
  id: string;
  name: string;
  description: string;
  productId: string;              // Primary product
  productIds?: string[];          // Additional products
  leaderId: string;               // Team Leader user ID
  leaderName: string;
  leaderEmail: string;
  leaderAvatar?: string;
  status: 'active' | 'recruiting' | 'disbanded';
  forumId?: string;               // Dedicated forum
  chatId?: string;                // Dedicated chat group
  metrics: AllianceMetrics;
  memberCount: number;
  createdAt: string;
  updatedAt: string;
}
```

### Alliance Metrics

```typescript
interface AllianceMetrics {
  totalSales: number;             // Total sales volume
  teamVolume: number;             // Combined team volume
  activeMembers: number;          // Currently active members
  totalEarnings: number;          // Total earnings
  conversionRate: number;         // Conversion percentage
  averageOrderValue: number;       // Average order size
  lastActivityAt?: string;        // Last activity timestamp
}
```

### Alliance Member

```typescript
interface AllianceMember {
  id: string;
  allianceId: string;
  userId: string;
  userName: string;
  userEmail: string;
  avatar?: string;
  role: 'leader' | 'member';
  tier: string;                   // User's tier level
  volume: number;                // Individual volume
  earnings: number;              // Individual earnings
  status: 'active' | 'inactive' | 'pending';
  joinedAt: string;
  lastActivityAt?: string;
}
```

## Features

### Alliance Dashboard

The Alliance page (`/alliance`) displays:
- **All Alliances**: List of all alliances the user is a member of
- **Alliance Cards**: Each card shows:
  - Alliance name and description
  - Primary product information
  - Team leader details
  - Key metrics (sales, members, earnings)
  - Status (active, recruiting)
  - Quick actions (view, join, leave)

### Alliance Management (Team Leaders)

Team Leaders can:

#### Create Alliance
- Select primary product from Marketplace
- Add additional products (optional)
- Set alliance name and description
- Configure initial settings

#### Manage Members
- **Add Members**: Invite users to join the alliance
- **Remove Members**: Remove inactive or problematic members
- **View Members**: See all alliance members with their stats
- **Assign Roles**: Manage member roles and permissions

#### View Metrics
- **Sales Metrics**: Total sales, team volume, conversion rates
- **Member Performance**: Individual member contributions
- **Product Performance**: How well alliance products are performing
- **Historical Data**: Trends over time

#### Coordinate Activities
- Use integrated forum for discussions
- Use chat groups for real-time communication
- Schedule events and webinars
- Share resources and strategies

### Alliance Integration

#### Forum Integration
- Each alliance has a dedicated forum (`forumId`)
- Forum threads are connected to specific alliances
- Team leaders can moderate forum content
- Members can discuss strategies, share tips, ask questions

#### Chat Integration
- Each alliance has a dedicated chat group (`chatId`)
- Real-time messaging for quick coordination
- File sharing and media support
- Notifications for important messages

#### Event Integration
- Alliance-specific events and webinars
- Team training sessions
- Product launch events
- Strategy meetings

## API Endpoints

### List Alliances
```
GET /api/v1/alliances
```
Returns all alliances the user is a member of.

### Get Alliance Details
```
GET /api/v1/alliances/:id
```
Returns detailed information about a specific alliance.

### Create Alliance (Team Leaders Only)
```
POST /api/v1/alliances
Body: {
  name: string;
  description: string;
  productId: string;
  productIds?: string[];
}
```

### Update Alliance (Team Leader Only)
```
PUT /api/v1/alliances/:id
Body: {
  name?: string;
  description?: string;
  productIds?: string[];
  status?: 'active' | 'recruiting' | 'disbanded';
}
```

### Delete Alliance (Team Leader Only)
```
DELETE /api/v1/alliances/:id
```

### Join Alliance
```
POST /api/v1/alliances/:id/join
```

### Leave Alliance
```
POST /api/v1/alliances/:id/leave
```

### Get Alliance Members
```
GET /api/v1/alliances/:id/members
```

### Add Member (Team Leader Only)
```
POST /api/v1/alliances/:id/members
Body: {
  userId: string;
}
```

### Remove Member (Team Leader Only)
```
DELETE /api/v1/alliances/:id/members/:memberId
```

### Get Alliance Metrics
```
GET /api/v1/alliances/:id/metrics
```

## Resource Flow

The alliance system follows this hierarchy:

```
Organization
  └── Product (from Marketplace)
      └── Alliance (Product-Focused Group)
          ├── Team Leader
          ├── Team Members
          ├── Forum Posts
          ├── Chat Groups
          └── Metrics (Sales, Performance)
```

### Flow Components

1. **Organization**: Top-level entity managing multiple products
2. **Product**: Specific product being sold by alliances
3. **Alliance**: Product-focused group with team leader and members
4. **User**: Individual affiliate marketer participating in alliances
5. **Products**: Multiple products user can access through their alliances

## User Roles & Permissions

### Team Leader
- ✅ Create alliances
- ✅ Update/delete their alliances
- ✅ Add/remove members
- ✅ View alliance metrics
- ✅ Moderate forum and chat
- ✅ Manage alliance settings

### Affiliate Marketer
- ✅ Join alliances
- ✅ Leave alliances
- ✅ View alliance details (if member)
- ✅ View alliance metrics (if member)
- ✅ Participate in forum and chat
- ❌ Create alliances
- ❌ Manage members

### Network Builder
- ✅ View all alliances
- ✅ View alliance metrics across organization
- ✅ Manage products assigned to alliances
- ❌ Create alliances (unless also Team Leader)

### Super Admin / Admin
- ✅ Full access to all alliances
- ✅ View all alliance metrics
- ✅ Manage any alliance
- ✅ System-wide analytics

## Best Practices

### For Team Leaders

1. **Clear Product Focus**: Choose specific products that align with your team's expertise
2. **Active Management**: Regularly engage with members and moderate content
3. **Resource Sharing**: Provide valuable resources, strategies, and training
4. **Performance Tracking**: Monitor metrics and help members improve
5. **Communication**: Use forum and chat effectively for coordination

### For Members

1. **Active Participation**: Engage in forum discussions and chat
2. **Share Knowledge**: Contribute strategies and tips
3. **Follow Guidelines**: Respect alliance rules and team leader guidance
4. **Track Performance**: Monitor your individual metrics
5. **Collaborate**: Work with other members for mutual success

### For Alliance Growth

1. **Recruiting**: Actively recruit new members when status is "recruiting"
2. **Onboarding**: Help new members understand alliance goals and products
3. **Training**: Provide training on products and strategies
4. **Motivation**: Recognize and celebrate member achievements
5. **Optimization**: Continuously improve strategies based on metrics

## Integration with Other Features

### Marketplace
- Alliances are tied to specific products from the Marketplace
- Product information is displayed in alliance cards
- Product performance affects alliance metrics

### Forum System
- Each alliance has a dedicated forum
- Forum threads are tagged with alliance ID
- Team leaders can moderate alliance forums

### Chat System
- Each alliance has a dedicated chat group
- Real-time messaging for coordination
- File and media sharing support

### Academy System
- Alliance-specific training sessions
- Team learning events
- Product-specific courses

### Creator Command
- Alliance members can share generated content
- Team strategies for content creation
- Best practices sharing

## Activity Tracking

All alliance actions are tracked:
- Alliance creation
- Member joins/leaves
- Member additions/removals
- Alliance updates
- Metrics views

All activities are associated with:
- User ID
- Tenant ID
- Alliance ID
- Timestamp
- Action details

## Security & Privacy

### Access Control
- Users can only view alliances they are members of (unless Super Admin)
- Team leaders can only manage their own alliances
- Backend validates all permissions

### Data Isolation
- Alliance data is tenant-scoped
- Cross-tenant access is prevented
- Super Admins can access all tenants

### Privacy
- Member information is visible to alliance members
- Alliance metrics are visible to members
- Personal contact info is protected

## Related Documentation

- [Multi-Tenant Architecture](./multi-tenant.md) - Tenant scoping and user roles
- [Forum System](./forum-system.md) - Alliance forum integration
- [User Profiles](./user-profiles.md) - Member profile information
- [API Integration](./api-integration.md) - API communication patterns

---

**Last Updated**: December 4, 2025  
**Version**: 1.0

