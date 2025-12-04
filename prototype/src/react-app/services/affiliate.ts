// Affiliate Link Service - CRITICAL: Complete affiliate link management

import { apiClient } from './api';
import { API_ENDPOINTS } from '@/react-app/constants';
import type { AffiliateLink, LinkStats, LinkCustomization } from '@/react-app/types';

export const affiliateService = {
  // Generate new affiliate link
  async createLink(
    productId: string,
    customization?: LinkCustomization
  ): Promise<AffiliateLink> {
    const response = await apiClient.post<AffiliateLink>(
      API_ENDPOINTS.AFFILIATE_LINKS,
      {
        productId,
        customParams: customization || {},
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

  // Get link statistics
  async getLinkStats(linkId: string): Promise<LinkStats> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.AFFILIATE_LINK_STATS, { id: linkId });
    const response = await apiClient.get<LinkStats>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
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

  // Get QR code
  async getQRCode(linkId: string): Promise<string> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.AFFILIATE_LINK_QRCODE, { id: linkId });
    const response = await apiClient.get<{ qrCodeUrl: string }>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!.qrCodeUrl;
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
};

