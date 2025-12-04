// Products/Marketplace Service

import { apiClient } from './api';
import { API_ENDPOINTS } from '@/react-app/constants';
import type { Product, PaginatedResponse } from '@/react-app/types';

export interface ProductsFilters {
  grade?: string;
  category?: string;
  status?: string;
  page?: number;
  perPage?: number;
  search?: string;
}

export const productsService = {
  // Get all products with filters
  async getAll(filters?: ProductsFilters): Promise<PaginatedResponse<Product>> {
    const response = await apiClient.get<PaginatedResponse<Product>>(
      API_ENDPOINTS.PRODUCTS_LIST,
      filters
    );

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Get product by ID
  async getById(id: string): Promise<Product> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.PRODUCT_DETAIL, { id });
    const response = await apiClient.get<Product>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },

  // Generate affiliate link for product
  async generateAffiliateLink(productId: string): Promise<{ link: string }> {
    const endpoint = apiClient.replaceParams(API_ENDPOINTS.PRODUCT_AFFILIATE_LINK, { id: productId });
    const response = await apiClient.post<{ link: string }>(endpoint, {});

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data!;
  },
};



