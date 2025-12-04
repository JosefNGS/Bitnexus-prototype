// Product Scraping Types

export interface ScrapedProductData {
  // Basic Information
  name?: string;
  description?: string;
  price?: number;
  currency?: string;
  category?: string;
  imageUrl?: string;
  
  // Reviews & Ratings
  averageRating?: number; // 0-5 scale
  reviewCount?: number;
  ratingDistribution?: {
    five: number;
    four: number;
    three: number;
    two: number;
    one: number;
  };
  
  // Performance Metrics (for affiliate products)
  conversionRate?: number; // Percentage
  averageCommission?: number;
  totalSales?: number;
  activeAffiliates?: number;
  clickThroughRate?: number; // CTR percentage
  
  // Market Data
  marketPosition?: 'leader' | 'strong' | 'moderate' | 'weak' | 'new';
  competitorCount?: number;
  marketShare?: number; // Percentage
  
  // Trust Signals
  trustScore?: number; // 0-100
  hasSSL?: boolean;
  hasPrivacyPolicy?: boolean;
  hasTermsOfService?: boolean;
  domainAge?: number; // Days
  socialMediaPresence?: {
    twitter?: string;
    facebook?: string;
    linkedin?: string;
    instagram?: string;
  };
  
  // Technical Metrics
  websiteSpeed?: number; // Page load time in seconds
  mobileFriendly?: boolean;
  seoScore?: number; // 0-100
  
  // Source Information
  scrapedFrom?: string; // URL where data was scraped
  scrapedAt?: string; // ISO timestamp
  dataQuality?: 'high' | 'medium' | 'low';
  confidence?: number; // 0-100, confidence in scraped data
}

export interface ProductGradingFactors {
  // Performance Metrics (40% weight)
  conversionRate: number; // 0-100 score
  averageCommission: number; // 0-100 score
  clickThroughRate: number; // 0-100 score
  totalSales: number; // 0-100 score
  
  // Quality Metrics (30% weight)
  averageRating: number; // 0-100 score (rating * 20)
  reviewCount: number; // 0-100 score (normalized)
  trustScore: number; // 0-100 score
  
  // Market Position (20% weight)
  marketPosition: number; // 0-100 score
  marketShare: number; // 0-100 score
  
  // Technical Quality (10% weight)
  websiteSpeed: number; // 0-100 score (inverse of load time)
  mobileFriendly: number; // 0 or 100
  seoScore: number; // 0-100 score
  
  // Overall Score
  overallScore: number; // 0-100, calculated weighted average
}

export interface ScrapingJob {
  id: string;
  productId: string;
  productUrl?: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  startedAt?: string;
  completedAt?: string;
  error?: string;
  scrapedData?: ScrapedProductData;
  gradeCalculated?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ScrapingConfig {
  // Scraping Sources
  sources: {
    enableGoogleSearch?: boolean;
    enableReviewSites?: boolean;
    enableSocialMedia?: boolean;
    enableMarketplace?: boolean;
  };
  
  // Rate Limiting
  rateLimit?: {
    requestsPerMinute: number;
    delayBetweenRequests: number; // milliseconds
  };
  
  // Data Quality
  minConfidence?: number; // Minimum confidence to use scraped data
  requireMultipleSources?: boolean;
  
  // Timeouts
  timeout?: number; // milliseconds
  maxRetries?: number;
}



