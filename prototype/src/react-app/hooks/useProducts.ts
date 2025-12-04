// Custom hook for products

import { useState, useEffect } from 'react';
import { productsService, ProductsFilters } from '@/react-app/services/products';
import type { Product, PaginatedResponse } from '@/react-app/types';

export function useProducts(filters?: ProductsFilters) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    perPage: 20,
    totalPages: 0,
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await productsService.getAll(filters);
        setProducts(response.data);
        setPagination({
          total: response.total,
          page: response.page,
          perPage: response.perPage,
          totalPages: Math.ceil(response.total / response.perPage),
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [filters?.grade, filters?.category, filters?.page, filters?.search]);

  return { products, loading, error, pagination };
}



