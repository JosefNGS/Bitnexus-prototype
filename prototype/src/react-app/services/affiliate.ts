// Affiliate Link Service - CRITICAL: Complete affiliate link management

import { apiClient } from './api';
import { API_ENDPOINTS } from '@/react-app/constants';
import type { AffiliateLink, LinkStats, LinkCustomization } from '@/react-app/types';

export const affiliateService = {
  // Generate new affiliate link
  async createLink(
    productId: string,
    customization?: LinkCustomization & { notes?: string; tags?: string[] }
  ): Promise<AffiliateLink> {
    // Validate input
    if (!productId) {
      throw new Error('Product ID is required');
    }

    if (customization) {
      // Validate UTM parameters
      const utmFields = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;
      for (const field of utmFields) {
        if (customization[field] && customization[field]!.length > 100) {
          throw new Error(`${field} must be 100 characters or less`);
        }
      }

      // Validate notes
      if (customization.notes && customization.notes.length > 500) {
        throw new Error('Notes must be 500 characters or less');
      }

      // Validate tags
      if (customization.tags) {
        if (!Array.isArray(customization.tags)) {
          throw new Error('Tags must be an array');
        }
        if (customization.tags.length > 10) {
          throw new Error('Maximum 10 tags allowed');
        }
        for (const tag of customization.tags) {
          if (typeof tag !== 'string' || tag.length > 30) {
            throw new Error('Each tag must be a string of 30 characters or less');
          }
          if (!/^[a-zA-Z0-9_-]+$/.test(tag)) {
            throw new Error('Tags can only contain letters, numbers, underscores, and hyphens');
          }
        }
      }
    }

    const response = await apiClient.post<AffiliateLink>(
      API_ENDPOINTS.AFFILIATE_LINKS,
      {
        productId,
        customParams: customization ? {
          utm_source: customization.utm_source,
          utm_medium: customization.utm_medium,
          utm_campaign: customization.utm_campaign,
          utm_term: customization.utm_term,
          utm_content: customization.utm_content,
        } : {},
        notes: customization?.notes,
        tags: customization?.tags,
      }
    );

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Get all user's affiliate links
  async getUserLinks(): Promise<AffiliateLink[]> {
    const response = await apiClient.get<{ links: AffiliateLink[] }>(
      API_ENDPOINTS.AFFILIATE_LINKS
    );

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.links;
  },

  // Get single affiliate link
  async getLinkById(linkId: string): Promise<AffiliateLink> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.AFFILIATE_LINK_DETAIL, { id: linkId });
    const response = await apiClient.get<AffiliateLink>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Get link statistics with historical data
  async getLinkStats(linkId: string): Promise<LinkStats & {
    clicksByDay: Array<{ date: string; clicks: number }>;
    conversionsByDay: Array<{ date: string; conversions: number }>;
    topSources: Array<{ source: string; clicks: number }>;
    geographicData: Array<{ country: string; clicks: number }>;
  }> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.AFFILIATE_LINK_STATS, { id: linkId });
    const response = await apiClient.get<LinkStats & {
      clicksByDay: Array<{ date: string; clicks: number }>;
      conversionsByDay: Array<{ date: string; conversions: number }>;
      topSources: Array<{ source: string; clicks: number }>;
      geographicData: Array<{ country: string; clicks: number }>;
    }>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Track click (public endpoint)
  async trackClick(linkId: string, data?: {
    referrer?: string;
    country?: string;
    utm_source?: string;
  }): Promise<void> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.AFFILIATE_LINK_CLICK, { id: linkId });
    // This will redirect, so we don't expect a response
    await fetch(`${window.location.origin}${endpoint}${data ? `?${new URLSearchParams(data as any).toString()}` : ''}`, {
      method: 'POST',
      redirect: 'follow',
    });
  },

  // Track conversion
  async trackConversion(
    linkId: string,
    data: {
      amount: number;
      orderId?: string;
      metadata?: Record<string, any>;
    }
  ): Promise<{
    success: boolean;
    conversion: any;
    updatedStats: LinkStats;
  }> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.AFFILIATE_LINK_CONVERSION, { id: linkId });
    const response = await apiClient.post<{
      success: boolean;
      conversion: any;
      updatedStats: LinkStats;
    }>(endpoint, data);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Export analytics data
  async exportAnalytics(
    linkId: string,
    format: 'json' | 'csv' = 'json',
    startDate?: string,
    endDate?: string
  ): Promise<Blob | any> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.AFFILIATE_LINK_EXPORT, { id: linkId });
    const params = new URLSearchParams();
    params.set('format', format);
    if (startDate) params.set('startDate', startDate);
    if (endDate) params.set('endDate', endDate);

    const response = await fetch(`${window.location.origin}${endpoint}?${params.toString()}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('bitnexus_token')}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to export analytics');
    }

    if (format === 'csv') {
      return await response.blob();
    } else {
      return await response.json();
    }
  },

  // Update link
  async updateLink(
    linkId: string,
    updates: Partial<Pick<AffiliateLink, 'customParams' | 'notes' | 'tags' | 'status'>>
  ): Promise<AffiliateLink> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.AFFILIATE_LINK_DETAIL, { id: linkId });
    const response = await apiClient.put<AffiliateLink>(endpoint, updates);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Get QR code with customization
  async getQRCode(
    linkId: string,
    options?: {
      size?: string; // e.g., '300x300', '500x500'
      format?: 'png' | 'svg' | 'pdf';
      color?: string; // Hex color without #
      bgcolor?: string; // Hex color without #
      margin?: string; // Margin size
      ecc?: 'L' | 'M' | 'Q' | 'H'; // Error correction level
    }
  ): Promise<{
    qrCodeUrl: string;
    linkUrl: string;
    customization: {
      size: string;
      format: string;
      color: string;
      bgcolor: string;
      margin: string;
      ecc: string;
    };
  }> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.AFFILIATE_LINK_QRCODE, { id: linkId });
    const params = options ? new URLSearchParams(options as any).toString() : '';
    const url = params ? `${endpoint}?${params}` : endpoint;
    
    const response = await apiClient.get<{
      qrCodeUrl: string;
      linkUrl: string;
      customization: {
        size: string;
        format: string;
        color: string;
        bgcolor: string;
        margin: string;
        ecc: string;
      };
    }>(url);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Download QR code
  async downloadQRCode(
    linkId: string,
    options?: {
      size?: string;
      format?: 'png' | 'svg' | 'pdf';
      color?: string;
      bgcolor?: string;
      margin?: string;
      ecc?: 'L' | 'M' | 'Q' | 'H';
    }
  ): Promise<void> {
    // Get QR code URL with customization
    const qrData = await this.getQRCode(linkId, options);
    
    // Fetch the image and create download
    const response = await fetch(qrData.qrCodeUrl);
    if (!response.ok) {
      throw new Error('Failed to download QR code');
    }
    
    const blob = await response.blob();
    const downloadUrl = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = downloadUrl;
    a.download = `qr-code-${linkId}-${Date.now()}.${options?.format || 'png'}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(downloadUrl);
  },

  // Pause link
  async pauseLink(linkId: string): Promise<AffiliateLink> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.AFFILIATE_LINK_PAUSE, { id: linkId });
    const response = await apiClient.post<AffiliateLink>(endpoint, {});

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Resume link
  async resumeLink(linkId: string): Promise<AffiliateLink> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.AFFILIATE_LINK_RESUME, { id: linkId });
    const response = await apiClient.post<AffiliateLink>(endpoint, {});

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Archive link
  async archiveLink(linkId: string): Promise<AffiliateLink> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.AFFILIATE_LINK_ARCHIVE, { id: linkId });
    const response = await apiClient.post<AffiliateLink>(endpoint, {});

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Delete link
  async deleteLink(linkId: string): Promise<void> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.AFFILIATE_LINK_DETAIL, { id: linkId });
    const response = await apiClient.delete(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }
  },

  // Bulk generate links
  async bulkCreateLinks(
    requests: Array<{
      productId: string;
      customization?: LinkCustomization;
      notes?: string;
      tags?: string[];
    }>
  ): Promise<{
    links: AffiliateLink[];
    errors?: Array<{ index: number; error: string }>;
    success: number;
    failed: number;
  }> {
    const response = await apiClient.post<{
      links: AffiliateLink[];
      errors?: Array<{ index: number; error: string }>;
      success: number;
      failed: number;
    }>(
      `${API_ENDPOINTS.AFFILIATE_LINKS}/bulk`,
      { requests }
    );

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },
};

// Base Affiliate Link Service (Super Admin/Team Leader only)
import type { BaseAffiliateLink } from '@/react-app/types';

export const baseAffiliateLinkService = {
  // Get all base links for a product
  async getBaseLinks(productId: string): Promise<BaseAffiliateLink[]> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.BASE_AFFILIATE_LINKS, { id: productId });
    const response = await apiClient.get<{ baseLinks: BaseAffiliateLink[] }>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.baseLinks;
  },

  // Get single base link
  async getBaseLink(baseLinkId: string): Promise<BaseAffiliateLink> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.BASE_AFFILIATE_LINK_DETAIL, { id: baseLinkId });
    const response = await apiClient.get<BaseAffiliateLink>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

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
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.BASE_AFFILIATE_LINK_CREATE, { id: productId });
    const response = await apiClient.post<BaseAffiliateLink>(endpoint, data);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Update base link
  async updateBaseLink(
    baseLinkId: string,
    updates: Partial<Pick<BaseAffiliateLink, 'url' | 'inviteCode' | 'rotationEnabled' | 'maxUses' | 'rotationThreshold' | 'status'>>
  ): Promise<BaseAffiliateLink> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.BASE_AFFILIATE_LINK_UPDATE, { id: baseLinkId });
    const response = await apiClient.put<BaseAffiliateLink>(endpoint, updates);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Delete base link
  async deleteBaseLink(baseLinkId: string): Promise<void> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.BASE_AFFILIATE_LINK_DELETE, { id: baseLinkId });
    const response = await apiClient.delete(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }
  },

  // Manually trigger rotation
  async rotateBaseLink(baseLinkId: string): Promise<{
    oldBaseLink: BaseAffiliateLink;
    newBaseLink: BaseAffiliateLink;
    userLinksUpdated: number;
  }> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.BASE_AFFILIATE_LINK_ROTATE, { id: baseLinkId });
    const response = await apiClient.post<{
      oldBaseLink: BaseAffiliateLink;
      newBaseLink: BaseAffiliateLink;
      userLinksUpdated: number;
    }>(endpoint, {});

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },
};

