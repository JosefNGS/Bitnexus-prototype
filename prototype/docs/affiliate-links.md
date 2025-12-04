# Affiliate Link Management & Tracking

## Overview

**CRITICAL SYSTEM FUNCTIONALITY**: Affiliate link generation, management, and tracking is a core feature of the BitNexus platform. The system must handle all aspects of affiliate link lifecycle with complete tracking and analytics.

## Core Requirements

### 1. Link Generation

**MUST HAVE**:
- Generate unique affiliate links for each product/user combination
- Support multiple links per product (for different campaigns/channels)
- Automatic link creation when user selects a product
- Link validation and uniqueness checking

**Link Structure**:
```
https://bitnexus.com/ref/{user_id}/{product_id}?utm_source={source}&utm_medium={medium}&utm_campaign={campaign}
```

**API Endpoint**:
```typescript
POST /api/affiliate/links
Body: {
  productId: string;
  userId: string;
  customParams?: {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_term?: string;
    utm_content?: string;
  };
  vanitySuffix?: string;
  notes?: string;
}
Response: {
  link: {
    id: string;
    url: string;
    shortUrl?: string;
    qrCode: string;
    productId: string;
    userId: string;
    createdAt: string;
    customParams: object;
  }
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
  customParams: {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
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
  createdAt: string;
  updatedAt: string;
  status: 'active' | 'paused' | 'archived';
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
GET /api/affiliate/links/:linkId/stats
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
GET /api/affiliate/links?userId={userId}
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
PUT /api/affiliate/links/:linkId
Body: {
  customParams?: object;
  notes?: string;
  status?: 'active' | 'paused' | 'archived';
}

// Pause link
POST /api/affiliate/links/:linkId/pause

// Resume link
POST /api/affiliate/links/:linkId/resume

// Archive link
POST /api/affiliate/links/:linkId/archive

// Delete link
DELETE /api/affiliate/links/:linkId
```

### 5. QR Code Generation

**MUST PROVIDE**:
- Generate QR codes for affiliate links
- Download QR codes as images
- Share QR codes
- Print-friendly QR codes

**QR Code Endpoint**:
```typescript
GET /api/affiliate/links/:linkId/qrcode
Response: {
  qrCodeUrl: string; // URL to QR code image
  qrCodeDataUrl: string; // Base64 data URL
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
  // Generate new affiliate link
  async createLink(productId: string, customization?: LinkCustomization): Promise<AffiliateLink> {
    const response = await apiClient.post<AffiliateLink>('/affiliate/links', {
      productId,
      customParams: customization,
    });
    return response.data!;
  },

  // Get all user's affiliate links
  async getUserLinks(): Promise<AffiliateLink[]> {
    const response = await apiClient.get<{ links: AffiliateLink[] }>('/affiliate/links');
    return response.data!.links;
  },

  // Get link statistics
  async getLinkStats(linkId: string): Promise<LinkStats> {
    const response = await apiClient.get<LinkStats>(`/affiliate/links/${linkId}/stats`);
    return response.data!;
  },

  // Update link
  async updateLink(linkId: string, updates: Partial<AffiliateLink>): Promise<AffiliateLink> {
    const response = await apiClient.put<AffiliateLink>(`/affiliate/links/${linkId}`, updates);
    return response.data!;
  },

  // Get QR code
  async getQRCode(linkId: string): Promise<string> {
    const response = await apiClient.get<{ qrCodeUrl: string }>(`/affiliate/links/${linkId}/qrcode`);
    return response.data!.qrCodeUrl;
  },

  // Copy link to clipboard
  async copyLink(link: AffiliateLink): Promise<void> {
    await navigator.clipboard.writeText(link.url);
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
2. Customize link (UTMs, notes, tags)
3. Generate link
4. Copy link or generate QR code
5. Share link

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

- `affiliate_links`: Store link information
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

---

**Related Documentation**:
- [API Integration](./api-integration.md)
- [Component Guide](./component-guide.md)
- [RULES.md](../RULES.md) - Section 5.3: Full Functionality Requirements

