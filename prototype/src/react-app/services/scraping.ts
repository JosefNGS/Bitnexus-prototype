// Product Scraping Service
// Handles scraping product information from various sources for grading

import { ScrapedProductData, ProductGradingFactors, ScrapingJob, ScrapingConfig } from '@/react-app/types/scraping';
import { ProductGrade } from '@/react-app/types';
import { API_BASE_URL } from '@/react-app/constants';

const SCRAPING_ENDPOINTS = {
  SCRAPE_PRODUCT: `${API_BASE_URL}/products/scrape`,
  GET_SCRAPING_JOB: `${API_BASE_URL}/products/scrape/:jobId`,
  GET_PRODUCT_GRADE: `${API_BASE_URL}/products/:productId/grade`,
  UPDATE_PRODUCT_GRADE: `${API_BASE_URL}/products/:productId/grade`,
} as const;

export interface ScrapeProductRequest {
  productId: string;
  productUrl?: string;
  productName?: string;
  config?: ScrapingConfig;
}

export interface ScrapeProductResponse {
  success: boolean;
  jobId: string;
  message?: string;
}

export interface ScrapingJobResponse {
  success: boolean;
  job: ScrapingJob;
}

export interface ProductGradeResponse {
  success: boolean;
  grade: ProductGrade;
  factors: ProductGradingFactors;
  confidence: number;
  scrapedData?: ScrapedProductData;
}

/**
 * Scrape product information from the internet
 */
export async function scrapeProduct(
  request: ScrapeProductRequest
): Promise<ScrapeProductResponse> {
  try {
    const response = await fetch(SCRAPING_ENDPOINTS.SCRAPE_PRODUCT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to start scraping job');
    }

    return await response.json();
  } catch (error) {
    console.error('Error scraping product:', error);
    throw error;
  }
}

/**
 * Get scraping job status
 */
export async function getScrapingJob(jobId: string): Promise<ScrapingJobResponse> {
  try {
    const url = SCRAPING_ENDPOINTS.GET_SCRAPING_JOB.replace(':jobId', jobId);
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to get scraping job');
    }

    return await response.json();
  } catch (error) {
    console.error('Error getting scraping job:', error);
    throw error;
  }
}

/**
 * Get calculated product grade based on scraped data
 */
export async function getProductGrade(productId: string): Promise<ProductGradeResponse> {
  try {
    const url = SCRAPING_ENDPOINTS.GET_PRODUCT_GRADE.replace(':productId', productId);
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to get product grade');
    }

    return await response.json();
  } catch (error) {
    console.error('Error getting product grade:', error);
    throw error;
  }
}

/**
 * Update product grade manually (admin only)
 */
export async function updateProductGrade(
  productId: string,
  grade: ProductGrade,
  reason?: string
): Promise<{ success: boolean; message?: string }> {
  try {
    const url = SCRAPING_ENDPOINTS.UPDATE_PRODUCT_GRADE.replace(':productId', productId);
    const response = await fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({ grade, reason }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to update product grade');
    }

    return await response.json();
  } catch (error) {
    console.error('Error updating product grade:', error);
    throw error;
  }
}

/**
 * Poll scraping job until completion
 */
export async function waitForScrapingJob(
  jobId: string,
  onProgress?: (job: ScrapingJob) => void,
  maxWaitTime: number = 300000 // 5 minutes
): Promise<ScrapingJob> {
  const startTime = Date.now();
  const pollInterval = 2000; // 2 seconds

  return new Promise((resolve, reject) => {
    const poll = async () => {
      try {
        const { job } = await getScrapingJob(jobId);

        if (onProgress) {
          onProgress(job);
        }

        if (job.status === 'completed') {
          resolve(job);
          return;
        }

        if (job.status === 'failed') {
          reject(new Error(job.error || 'Scraping job failed'));
          return;
        }

        if (Date.now() - startTime > maxWaitTime) {
          reject(new Error('Scraping job timeout'));
          return;
        }

        setTimeout(poll, pollInterval);
      } catch (error) {
        reject(error);
      }
    };

    poll();
  });
}



