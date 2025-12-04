# Forum System Documentation

## Overview

The Forum System is a fully functional discussion board integrated with the Alliance system. It enables users to create threads, reply to discussions, tag content, search, and interact through a custom "exhorts" (🔥) reaction system. Each alliance has its own dedicated forum for focused discussions.

## Core Concepts

### Alliance-Integrated Forums

- **Alliance-Specific**: Each alliance has a dedicated forum (`forumId`)
- **Access Control**: Only alliance members can view and post in alliance forums
- **Product-Focused Discussions**: Forums facilitate discussions about alliance products and strategies
- **Team Collaboration**: Enable team members to share strategies, ask questions, and coordinate efforts

### Forum Structure

```
Forum
  └── Threads
      ├── Thread (with tags, category, exhorts)
      └── Posts (Replies)
          ├── Post
          └── Nested Replies (reply to a reply)
```

## Data Model

### Forum

```typescript
interface Forum {
  id: string;
  allianceId: string;        // Forum belongs to a specific alliance
  name: string;
  description: string;
  threadCount: number;
  postCount: number;
  createdAt: string;
  updatedAt: string;
}
```

### ForumThread

```typescript
interface ForumThread {
  id: string;
  forumId: string;           // Forum this thread belongs to
  allianceId?: string;       // Optional: specific alliance
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  tags: string[];            // Multiple tags for categorization
  category?: string;         // Optional category (General, Strategy, Support)
  exhorts: number;           // Custom like/reaction count (🔥)
  replies: number;
  views: number;
  isPinned: boolean;         // Sticky thread
  isLocked: boolean;         // Locked thread (no new replies)
  lastReplyAt?: string;
  lastReplyAuthorId?: string;
  lastReplyAuthorName?: string;
  createdAt: string;
  updatedAt: string;
}
```

### ForumPost

```typescript
interface ForumPost {
  id: string;
  threadId: string;
  parentPostId?: string;     // For nested replies (reply to a reply)
  content: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  exhorts: number;            // Custom like/reaction count (🔥)
  isEdited: boolean;
  editedAt?: string;
  createdAt: string;
  updatedAt: string;
}
```

### ForumTag

```typescript
interface ForumTag {
  id: string;
  name: string;
  description?: string;
  color?: string;            // Tag color for display
  threadCount: number;
  createdAt: string;
}
```

## Features

### Thread Management

#### Create Thread
- Users can create threads in forums they have access to
- Required fields: `forumId`, `title`, `content`
- Optional: `allianceId`, `tags[]`, `category`
- Threads are automatically associated with the forum's alliance

#### View Threads
- List all threads with filtering options:
  - By alliance (`allianceId`)
  - By forum (`forumId`)
  - By tag (`tag`)
  - By author (`authorId`)
  - By category (`category`)
- Sorting options:
  - `recent`: Most recently active
  - `popular`: Most views
  - `exhorts`: Most exhorts (🔥)
  - `replies`: Most replies

#### Thread Actions
- **View**: View thread details and all posts
- **Edit**: Edit own threads (or Team Leaders can edit any)
- **Delete**: Delete own threads (or Team Leaders can delete any)
- **Pin**: Team Leaders can pin important threads (sticky)
- **Lock**: Team Leaders can lock threads (prevent new replies)

### Post Management (Replies)

#### Create Post
- Reply to threads (or reply to other posts for nested conversations)
- Required: `content`
- Optional: `parentPostId` for nested replies
- Posts automatically update thread reply count and last reply info

#### View Posts
- All posts for a thread, sorted chronologically
- Nested replies are displayed hierarchically
- Shows author info, exhort count, edit status

#### Post Actions
- **Edit**: Edit own posts (marked as edited)
- **Delete**: Delete own posts (or Team Leaders can delete any)
- **Reply**: Reply to posts to create nested conversations

### Tag System

- **Multiple Tags**: Threads can have multiple tags for flexible categorization
- **Tag Management**: System tracks tag usage and thread counts
- **Tag Colors**: Tags can have colors for visual organization
- **Tag Filtering**: Filter threads by specific tags

### Exhorts System (🔥)

- **Custom Reactions**: Users can "exhort" (like) threads and posts
- **Exhort Count**: Display exhort count on threads and posts
- **Toggle**: Users can add/remove their exhorts
- **Visual Indicator**: 🔥 emoji represents exhorts

### Search Functionality

- **Full-Text Search**: Search across all forum content
- **Search Scope**: Search in thread titles and content, post content
- **Filtered Search**: Combine search with alliance, forum, or tag filters
- **Results**: Returns matching threads and posts

### Moderation

#### Team Leader Capabilities
- **Pin Threads**: Make important threads sticky
- **Lock Threads**: Prevent new replies to threads
- **Edit/Delete**: Edit or delete any thread/post in their alliance forums
- **Content Moderation**: Remove inappropriate content

#### User Capabilities
- **Edit Own Content**: Edit own threads and posts
- **Delete Own Content**: Delete own threads and posts (with time limits)
- **Report**: Report inappropriate content (future feature)

## API Endpoints

### Forums

```
GET /api/v1/forums
GET /api/v1/forums/:id
```

### Threads

```
GET /api/v1/forum/threads?allianceId=&forumId=&tag=&authorId=&category=&sort=
GET /api/v1/forum/threads/:id
POST /api/v1/forum/threads
PUT /api/v1/forum/threads/:id
DELETE /api/v1/forum/threads/:id
POST /api/v1/forum/threads/:id/pin
POST /api/v1/forum/threads/:id/lock
```

### Posts

```
GET /api/v1/forum/threads/:id/posts
POST /api/v1/forum/threads/:id/posts
PUT /api/v1/forum/posts/:id
DELETE /api/v1/forum/posts/:id
```

### Exhorts

```
POST /api/v1/forum/exhort
DELETE /api/v1/forum/exhort/:id
```

### Tags

```
GET /api/v1/forum/tags
```

### Search

```
GET /api/v1/forum/search?query=&allianceId=&forumId=&tag=
```

## Alliance Integration

### Forum-Alliance Connection

- Each alliance automatically gets a forum when created
- Forum `allianceId` links forum to specific alliance
- Threads can optionally specify `allianceId` for additional filtering
- Access control based on alliance membership

### Access Control

- **Alliance Members**: Can view and post in their alliance forums
- **Team Leaders**: Can moderate their alliance forums
- **Super Admins**: Can access all forums
- **Non-Members**: Cannot access alliance forums

## User Experience

### Thread List View

- Display threads with:
  - Title and preview
  - Author info and avatar
  - Tags (with colors)
  - Category badge
  - Exhort count (🔥)
  - Reply count
  - Last reply info
  - Pin/lock indicators

### Thread Detail View

- Full thread content
- All posts/replies in chronological order
- Nested replies displayed hierarchically
- Reply form
- Exhort button
- Edit/delete actions (if authorized)

### Creating Content

- **Rich Text Editor**: Support for markdown, links, images
- **Tag Selection**: Select from existing tags or create new
- **Category Selection**: Choose category (General, Strategy, Support, etc.)
- **Preview**: Preview content before posting

## Best Practices

### For Users

1. **Use Tags**: Tag threads appropriately for better discoverability
2. **Search First**: Search before creating new threads to avoid duplicates
3. **Be Respectful**: Maintain professional and respectful communication
4. **Stay On Topic**: Keep discussions relevant to the alliance and products
5. **Use Categories**: Use appropriate categories for better organization

### For Team Leaders

1. **Pin Important Threads**: Pin announcements and important information
2. **Moderate Actively**: Monitor and moderate forum content regularly
3. **Encourage Participation**: Engage with members and encourage discussions
4. **Organize Content**: Use tags and categories effectively
5. **Lock Resolved Threads**: Lock threads when issues are resolved

### For Content Creation

1. **Clear Titles**: Use descriptive thread titles
2. **Detailed Content**: Provide sufficient context in initial post
3. **Use Tags**: Tag threads with relevant tags
4. **Format Properly**: Use markdown for better readability
5. **Update Threads**: Update threads with new information when needed

## Activity Tracking

All forum actions are tracked:
- Thread creation, views, updates, deletions
- Post creation, updates, deletions
- Exhort additions/removals
- Search queries
- Moderation actions

All activities are associated with:
- User ID
- Tenant ID
- Forum/Thread/Post ID
- Timestamp
- Action details

## Security & Privacy

### Access Control
- Forum access based on alliance membership
- Thread/post editing limited to authors and moderators
- Backend validates all permissions

### Data Isolation
- Forum data is tenant-scoped
- Alliance forums are isolated to alliance members
- Cross-alliance access is prevented

### Content Moderation
- Team leaders can moderate their alliance forums
- Super admins can moderate all forums
- Users can edit/delete their own content

## Related Documentation

- [Alliance System](./alliance-system.md) - Alliance forums and integration
- [Multi-Tenant Architecture](./multi-tenant.md) - Tenant scoping and access control
- [User Profiles](./user-profiles.md) - User profile information in posts
- [API Integration](./api-integration.md) - API communication patterns

---

**Last Updated**: December 4, 2025  
**Version**: 1.0

