# Affiliate Link Management & Tracking

## Overview

**CRITICAL SYSTEM FUNCTIONALITY**: Affiliate link generation, management, and tracking is a core feature of the BitNexus platform. The system must handle all aspects of affiliate link lifecycle with complete tracking and analytics.

**Last Updated**: December 4, 2025

## Core Requirements

### 1. Base Affiliate Link System

**CRITICAL**: Products have system-level base affiliate links that users' links are derived from. This enables centralized link management, rotation, and invite code handling.

#### 1.1 Base Link Management

**MUST HAVE**:
- **Super Admin Control**: Super Admins can create, update, delete, and manage all base affiliate links for all products
- **Team Leader Control**: Team Leaders can create, update, delete, and manage base affiliate links for products in their alliances
- **Product Association**: Each base link is associated with a specific product
- **Invite Code Support**: Base links can include invite codes (e.g., XMEV: `https://www.xmev.io/ai?inviteCode=GJFRTAJE`)
- **Base URL Configuration**: Products define their base URL (e.g., `https://www.xmev.io/ai`)

**Base Link Structure**:
```typescript
interface BaseAffiliateLink {
  id: string;
  productId: string;
  url: string; // Full affiliate URL (e.g., https://www.xmev.io/ai?inviteCode=GJFRTAJE)
  inviteCode?: string; // Invite code for products that use invite codes
  baseUrl: string; // Base URL (e.g., https://www.xmev.io/ai)
  rotationEnabled: boolean; // Whether this base link should rotate
  maxUses?: number; // Maximum uses before rotation (null = unlimited)
  currentUses: number; // Current number of uses
  rotationThreshold?: number; // Percentage threshold to trigger new link creation (e.g., 80%)
  status: 'active' | 'depleted' | 'archived';
  createdAt: string;
  updatedAt: string;
}
```

#### 1.2 Link Rotation System

**MUST SUPPORT**:
- **Automatic Rotation**: When a base link reaches its threshold or max uses, the system automatically:
  1. Marks the current base link as `depleted`
  2. Selects the next available base link from the rotation pool
  3. If no base link is available, creates a new one (if auto-rotation is enabled)
  4. Updates all user links derived from the depleted base link to use the new base link
- **Usage Tracking**: System tracks `currentUses` for each base link (clicks or conversions)
- **Rotation Parameters**: Super Admins and Team Leaders can configure:
  - `maxUses`: Maximum number of uses (null = unlimited)
  - `rotationThreshold`: Percentage threshold (e.g., 80 = create new link at 80% usage)
  - `autoRotate`: Whether to automatically create new links when depleted

**Rotation Flow**:
```
1. User creates affiliate link → System finds active base link
2. Base link usage increases → System tracks currentUses
3. Base link reaches threshold (e.g., 80% of maxUses) → System creates new base link
4. Base link reaches maxUses → System marks as depleted, switches to next base link
5. All user links using depleted base link → Automatically updated to new base link
```

#### 1.3 User Link Generation from Base Links

**MUST HAVE**:
- **Derived Links**: User affiliate links are derived from base affiliate links
- **Base Link Selection**: When a user creates an affiliate link:
  1. System finds an active base link for the product
  2. If rotation is enabled, selects the base link with lowest usage
  3. Creates user link with `baseLinkId` reference
  4. User link inherits base URL and invite code from base link
- **Link Structure**: User links maintain reference to base link via `baseLinkId`
- **Automatic Updates**: If base link rotates, user links automatically update to use new base link

**Base Link API Endpoints**:
```typescript
// Get all base links for a product
GET /api/v1/products/:id/base-links
Response: {
  baseLinks: BaseAffiliateLink[];
}

// Create new base link (Super Admin/Team Leader)
POST /api/v1/products/:id/base-links
Body: {
  url?: string;
  inviteCode?: string;
  baseUrl?: string;
  rotationEnabled: boolean;
  maxUses?: number;
  rotationThreshold?: number;
}
Response: BaseAffiliateLink

// Get base link details
GET /api/v1/base-links/:id
Response: BaseAffiliateLink

// Update base link (Super Admin/Team Leader)
PUT /api/v1/base-links/:id
Body: {
  url?: string;
  inviteCode?: string;
  rotationEnabled?: boolean;
  maxUses?: number;
  rotationThreshold?: number;
  status?: 'active' | 'depleted' | 'archived';
}
Response: BaseAffiliateLink

// Delete base link (Super Admin/Team Leader)
DELETE /api/v1/base-links/:id

// Manually trigger rotation (Super Admin/Team Leader)
POST /api/v1/base-links/:id/rotate
Response: {
  oldBaseLink: BaseAffiliateLink;
  newBaseLink: BaseAffiliateLink;
  userLinksUpdated: number;
}
```

### 2. Link Generation

**MUST HAVE**:
- Generate unique affiliate links for each product/user combination
- Support multiple links per product (for different campaigns/channels)
- Automatic link creation when user selects a product
- Link validation and uniqueness checking
- **Derive from base links**: User links are generated from product base links

**Link Structure** (for invite code products like XMEV):
```
https://www.xmev.io/ai?inviteCode=GJFRTAJE&utm_source={source}&utm_medium={medium}&utm_campaign={campaign}
```

**Link Structure** (for standard products):
```
https://bitnexus.com/ref/{user_id}/{product_id}?utm_source={source}&utm_medium={medium}&utm_campaign={campaign}
```

**API Endpoint**:
```typescript
POST /api/v1/affiliate/links
Body: {
  productId: string;
  customParams?: {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_term?: string;
    utm_content?: string;
  };
  notes?: string;
  tags?: string[];
}
Response: {
  id: string;
  url: string; // Derived from base link + UTM params
  shortUrl?: string;
  productId: string;
  productName: string;
  userId: string;
  baseLinkId: string; // Reference to base affiliate link
  inviteCode?: string; // Inherited from base link
  baseUrl?: string; // Inherited from base link
  customParams: object;
  stats: LinkStats;
  rotationEnabled: boolean; // Inherited from base link
  maxUses?: number; // Inherited from base link
  currentUses: number;
  rotationThreshold?: number; // Inherited from base link
  autoRotate: boolean;
  notes?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
  status: 'active' | 'paused' | 'archived' | 'depleted';
}
```

### 2. Link Tracking

**MUST TRACK**:
- **Clicks**: Every click on affiliate links
- **Conversions**: Successful sales/conversions
- **Commissions**: Earned commissions per link
- **Traffic Sources**: Where clicks are coming from
- **Geographic Data**: Location of clicks (if available)
- **Device Data**: Mobile vs desktop clicks
- **Time Data**: When clicks and conversions occur

**Tracking Data Structure**:
```typescript
interface AffiliateLink {
  id: string;
  url: string;
  shortUrl?: string;
  productId: string;
  productName: string;
  userId: string;
  baseLinkId?: string; // ID of the base affiliate link this user link is derived from
  customParams: {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_term?: string;
    utm_content?: string;
    vanitySuffix?: string;
  };
  stats: {
    clicks: number;
    conversions: number;
    commission: number;
    conversionRate: number;
    epc: number; // Earnings per click
    lastClickAt?: string;
    lastConversionAt?: string;
  };
  // Link Rotation & Invite Code Support
  inviteCode?: string; // For products like XMEV that use invite codes
  baseUrl?: string; // Base URL for products (e.g., https://www.xmev.io/ai)
  rotationEnabled: boolean; // Whether this link should rotate when limit reached
  maxUses?: number; // Maximum number of uses before rotation (null = unlimited)
  currentUses: number; // Current number of uses (clicks or conversions)
  rotationThreshold?: number; // Percentage threshold to trigger new link creation (e.g., 80%)
  nextRotationLinkId?: string; // ID of the next link in rotation (if pre-created)
  rotationGroupId?: string; // Group ID for links in the same rotation pool
  autoRotate: boolean; // Whether to automatically create new link when limit reached
  notes?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
  status: 'active' | 'paused' | 'archived' | 'depleted';
}

interface ClickEvent {
  id: string;
  linkId: string;
  timestamp: string;
  ipAddress?: string;
  userAgent?: string;
  referrer?: string;
  country?: string;
  device?: 'mobile' | 'desktop' | 'tablet';
  converted: boolean;
  conversionId?: string;
}
```

### 3. Real-Time Analytics

**MUST PROVIDE**:
- Real-time click tracking
- Live conversion updates
- Commission calculations
- Performance metrics
- Historical data
- Comparative analytics

**Analytics Endpoints**:
```typescript
// Get link statistics
GET /api/v1/affiliate/links/:linkId/stats
Response: {
  clicks: number;
  conversions: number;
  commission: number;
  conversionRate: number;
  epc: number;
  clicksByDay: Array<{ date: string; clicks: number }>;
  conversionsByDay: Array<{ date: string; conversions: number }>;
  topSources: Array<{ source: string; clicks: number }>;
  geographicData: Array<{ country: string; clicks: number }>;
}

// Get all user links with stats
GET /api/v1/affiliate/links
Response: {
  links: AffiliateLink[];
  totalStats: {
    totalClicks: number;
    totalConversions: number;
    totalCommission: number;
    averageConversionRate: number;
  };
}
```

### 4. Link Management

**MUST SUPPORT**:
- **Create**: Generate new affiliate links
- **Edit**: Update link parameters, notes, custom params
- **Pause**: Temporarily disable link tracking
- **Resume**: Reactivate paused links
- **Archive**: Remove from active use (keep history)
- **Delete**: Permanently remove (with confirmation)
- **Copy**: Easy copy-to-clipboard functionality
- **Share**: Share links via social media, email, etc.

**Management Endpoints**:
```typescript
// Update link
PUT /api/v1/affiliate/links/:linkId
Body: {
  customParams?: object;
  notes?: string;
  tags?: string[];
  status?: 'active' | 'paused' | 'archived';
}
Response: AffiliateLink

// Pause link
POST /api/v1/affiliate/links/:linkId/pause
Response: AffiliateLink

// Resume link
POST /api/v1/affiliate/links/:linkId/resume
Response: AffiliateLink

// Archive link
POST /api/v1/affiliate/links/:linkId/archive
Response: AffiliateLink

// Delete link
DELETE /api/v1/affiliate/links/:linkId
```

### 5. QR Code Generation

**MUST PROVIDE**:
- Generate QR codes for affiliate links
- Download QR codes as images
- Share QR codes
- Print-friendly QR codes

**QR Code Endpoint**:
```typescript
GET /api/v1/affiliate/links/:linkId/qrcode
Response: {
  qrCodeUrl: string; // URL to QR code image
  qrCodeDataUrl?: string; // Base64 data URL (optional)
}
```

### 6. Link Customization

**MUST SUPPORT**:
- UTM parameter customization
- Vanity URL suffixes
- Custom tracking parameters
- Link notes and labels
- Campaign tagging

**Customization Options**:
```typescript
interface LinkCustomization {
  utm_source: string; // e.g., 'instagram', 'email', 'website'
  utm_medium: string; // e.g., 'social', 'email', 'organic'
  utm_campaign: string; // e.g., 'summer_sale', 'product_launch'
  utm_term?: string; // Keywords
  utm_content?: string; // Specific content identifier
  vanitySuffix?: string; // Custom short suffix
  notes?: string; // User notes about the link
  tags?: string[]; // Tags for organization
}
```

## Implementation

### Affiliate Manager Service

```typescript
// src/react-app/services/affiliate.ts

export interface AffiliateLink {
  id: string;
  url: string;
  shortUrl?: string;
  productId: string;
  productName: string;
  userId: string;
  customParams: LinkCustomization;
  stats: LinkStats;
  qrCode?: string;
  createdAt: string;
  updatedAt: string;
  status: 'active' | 'paused' | 'archived';
}

export const affiliateService = {
  // Generate new affiliate link (derived from base link)
  async createLink(productId: string, customization?: LinkCustomization): Promise<AffiliateLink> {
    const response = await apiClient.post<AffiliateLink>('/api/v1/affiliate/links', {
      productId,
      customParams: customization,
    });
    return response.data!;
  },

  // Get all user's affiliate links
  async getUserLinks(): Promise<AffiliateLink[]> {
    const response = await apiClient.get<AffiliateLink[]>('/api/v1/affiliate/links');
    return response.data!;
  },

  // Get link statistics
  async getLinkStats(linkId: string): Promise<LinkStats> {
    const response = await apiClient.get<LinkStats>(`/api/v1/affiliate/links/${linkId}/stats`);
    return response.data!;
  },

  // Update link
  async updateLink(linkId: string, updates: Partial<AffiliateLink>): Promise<AffiliateLink> {
    const response = await apiClient.put<AffiliateLink>(`/api/v1/affiliate/links/${linkId}`, updates);
    return response.data!;
  },

  // Get QR code
  async getQRCode(linkId: string): Promise<string> {
    const response = await apiClient.get<{ qrCodeUrl: string }>(`/api/v1/affiliate/links/${linkId}/qrcode`);
    return response.data!.qrCodeUrl;
  },

  // Copy link to clipboard
  async copyLink(link: AffiliateLink): Promise<void> {
    await navigator.clipboard.writeText(link.url);
  },
};

// Base Affiliate Link Service (Super Admin/Team Leader)
export const baseAffiliateLinkService = {
  // Get all base links for a product
  async getBaseLinks(productId: string): Promise<BaseAffiliateLink[]> {
    const response = await apiClient.get<{ baseLinks: BaseAffiliateLink[] }>(
      `/api/v1/products/${productId}/base-links`
    );
    return response.data!.baseLinks;
  },

  // Get single base link
  async getBaseLink(baseLinkId: string): Promise<BaseAffiliateLink> {
    const response = await apiClient.get<BaseAffiliateLink>(`/api/v1/base-links/${baseLinkId}`);
    return response.data!;
  },

  // Create new base link
  async createBaseLink(
    productId: string,
    data: {
      url?: string;
      inviteCode?: string;
      baseUrl?: string;
      rotationEnabled: boolean;
      maxUses?: number;
      rotationThreshold?: number;
    }
  ): Promise<BaseAffiliateLink> {
    const response = await apiClient.post<BaseAffiliateLink>(
      `/api/v1/products/${productId}/base-links`,
      data
    );
    return response.data!;
  },

  // Update base link
  async updateBaseLink(
    baseLinkId: string,
    updates: Partial<BaseAffiliateLink>
  ): Promise<BaseAffiliateLink> {
    const response = await apiClient.put<BaseAffiliateLink>(
      `/api/v1/base-links/${baseLinkId}`,
      updates
    );
    return response.data!;
  },

  // Delete base link
  async deleteBaseLink(baseLinkId: string): Promise<void> {
    await apiClient.delete(`/api/v1/base-links/${baseLinkId}`);
  },

  // Manually trigger rotation
  async rotateBaseLink(baseLinkId: string): Promise<{
    oldBaseLink: BaseAffiliateLink;
    newBaseLink: BaseAffiliateLink;
    userLinksUpdated: number;
  }> {
    const response = await apiClient.post<{
      oldBaseLink: BaseAffiliateLink;
      newBaseLink: BaseAffiliateLink;
      userLinksUpdated: number;
    }>(`/api/v1/base-links/${baseLinkId}/rotate`);
    return response.data!;
  },
};
```

### Real-Time Tracking

```typescript
// Track clicks in real-time via WebSocket
wsService.joinChannel('affiliate', 'affiliate:links', {
  onMessage: (payload) => {
    if (payload.type === 'click') {
      updateLinkStats(payload.linkId, { clicks: payload.clicks });
    }
    if (payload.type === 'conversion') {
      updateLinkStats(payload.linkId, {
        conversions: payload.conversions,
        commission: payload.commission,
      });
    }
  },
});
```

## Affiliate Manager Page Features

### Link List View
- Display all affiliate links in a table/grid
- Show key metrics: clicks, conversions, commission
- Filter by product, status, date range
- Sort by performance metrics
- Quick actions: copy, edit, pause, view stats

### Link Detail View
- Full link information
- Real-time statistics
- Historical performance charts
- Click and conversion timeline
- Geographic and device breakdown
- QR code display and download

### Link Creation Flow
1. Select product from Marketplace
2. System automatically selects active base link for product (or creates one if rotation enabled)
3. Customize link (UTMs, notes, tags)
4. Generate link (derived from base link)
5. Copy link or generate QR code
6. Share link

### Base Link Management Flow (Super Admin/Team Leader)
1. Navigate to product base links management
2. View all base links for product
3. Create new base link with invite code (if applicable)
4. Configure rotation parameters (maxUses, rotationThreshold, autoRotate)
5. Monitor base link usage
6. Manually trigger rotation if needed
7. Archive or delete depleted base links

### Link Management Actions
- **Copy Link**: One-click copy to clipboard
- **View QR Code**: Generate and download QR code
- **Edit Link**: Update parameters and notes
- **Pause/Resume**: Toggle link status
- **View Analytics**: Detailed performance metrics
- **Share**: Share via social media, email
- **Archive**: Move to archived links

## Data Persistence

### Required Database Tables (Backend)

- `base_affiliate_links`: Store base affiliate links (product-level)
- `affiliate_links`: Store user affiliate links (derived from base links)
- `link_clicks`: Track every click event
- `link_conversions`: Track conversions
- `link_stats`: Aggregated statistics (for performance)

### Data Retention

- **Clicks**: Store indefinitely for analytics
- **Conversions**: Store indefinitely for commission tracking
- **Statistics**: Daily aggregates for historical analysis
- **Raw Events**: Store for 90 days, then aggregate

## Performance Considerations

- **Click Tracking**: Must be fast and non-blocking
- **Statistics Calculation**: Use background jobs for aggregation
- **Real-Time Updates**: WebSocket for live updates
- **Caching**: Cache link statistics for quick access
- **Rate Limiting**: Prevent click spam/abuse

## Security

- **Link Validation**: Verify link ownership before tracking
- **Click Validation**: Prevent click fraud
- **Access Control**: Users can only access their own links
- **Data Privacy**: Anonymize IP addresses in analytics

## Testing Requirements

- [ ] Link generation works correctly
- [ ] Click tracking captures all clicks
- [ ] Conversion tracking is accurate
- [ ] Statistics calculate correctly
- [ ] QR codes generate properly
- [ ] Link management actions work
- [ ] Real-time updates function
- [ ] Performance is acceptable under load

## Examples

### XMEV Product Example

**Product Configuration**:
```typescript
{
  id: '1',
  name: 'XMEV Trading Bot',
  affiliateLinkType: 'invite_code',
  baseUrl: 'https://www.xmev.io/ai',
  supportsRotation: true,
  defaultMaxUses: 100,
  baseAffiliateLinks: [
    {
      id: 'base-link-xmev-1',
      productId: '1',
      url: 'https://www.xmev.io/ai?inviteCode=GJFRTAJE',
      inviteCode: 'GJFRTAJE',
      baseUrl: 'https://www.xmev.io/ai',
      rotationEnabled: true,
      maxUses: 100,
      currentUses: 0,
      rotationThreshold: 80,
      status: 'active',
    },
  ],
}
```

**User Link Generated**:
```typescript
{
  id: 'link-1234567890',
  userId: 'user-1',
  productId: '1',
  baseLinkId: 'base-link-xmev-1',
  url: 'https://www.xmev.io/ai?inviteCode=GJFRTAJE&utm_source=instagram&utm_campaign=summer2025',
  inviteCode: 'GJFRTAJE',
  baseUrl: 'https://www.xmev.io/ai',
  rotationEnabled: true,
  maxUses: 100,
  currentUses: 0,
  // ... other fields
}
```

### Rotation Example

1. **Initial State**: Base link `GJFRTAJE` has 0 uses, maxUses = 100
2. **Usage Growth**: Base link reaches 80 uses (80% of maxUses)
3. **Threshold Triggered**: System creates new base link `ABC123XY` (auto-rotation enabled)
4. **Max Uses Reached**: Base link `GJFRTAJE` reaches 100 uses
5. **Rotation**: System marks `GJFRTAJE` as `depleted`, switches to `ABC123XY`
6. **User Links Updated**: All user links using `GJFRTAJE` automatically updated to use `ABC123XY`

---

**Related Documentation**:
- [API Integration](./api-integration.md)
- [Component Guide](./component-guide.md)
- [RULES.md](../RULES.md) - Section 21: Affiliate Link Management & Tracking
- [Permissions System](./permissions-system.md) - Base link management permissions

