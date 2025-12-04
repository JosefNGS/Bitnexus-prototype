// Product Grading Algorithm
// Calculates product grades based on scraped data and performance metrics

import { ScrapedProductData, ProductGradingFactors } from '@/react-app/types/scraping';
import { ProductGrade } from '@/react-app/types';

/**
 * Normalize a value to a 0-100 score
 */
function normalizeScore(value: number, min: number, max: number): number {
  if (max === min) return 50; // Default to middle if no range
  const normalized = ((value - min) / (max - min)) * 100;
  return Math.max(0, Math.min(100, normalized));
}

/**
 * Calculate grading factors from scraped product data
 */
export function calculateGradingFactors(
  scrapedData: ScrapedProductData,
  existingMetrics?: {
    conversionRate?: number;
    averageCommission?: number;
    clickThroughRate?: number;
    totalSales?: number;
  }
): ProductGradingFactors {
  // Use scraped data, fallback to existing metrics
  const conversionRate = scrapedData.conversionRate ?? existingMetrics?.conversionRate ?? 0;
  const averageCommission = scrapedData.averageCommission ?? existingMetrics?.averageCommission ?? 0;
  const clickThroughRate = scrapedData.clickThroughRate ?? existingMetrics?.clickThroughRate ?? 0;
  const totalSales = scrapedData.totalSales ?? existingMetrics?.totalSales ?? 0;
  const averageRating = scrapedData.averageRating ?? 0;
  const reviewCount = scrapedData.reviewCount ?? 0;
  const trustScore = scrapedData.trustScore ?? 0;
  const websiteSpeed = scrapedData.websiteSpeed ?? 10; // Default to slow
  const mobileFriendly = scrapedData.mobileFriendly ? 100 : 0;
  const seoScore = scrapedData.seoScore ?? 0;

  // Performance Metrics (40% weight)
  const performanceScore =
    normalizeScore(conversionRate, 0, 10) * 0.3 + // Conversion rate 0-10%
    normalizeScore(averageCommission, 0, 1000) * 0.25 + // Commission 0-$1000
    normalizeScore(clickThroughRate, 0, 5) * 0.25 + // CTR 0-5%
    normalizeScore(totalSales, 0, 10000) * 0.2; // Sales 0-10k

  // Quality Metrics (30% weight)
  const qualityScore =
    (averageRating / 5) * 100 * 0.4 + // Rating 0-5 stars
    normalizeScore(reviewCount, 0, 1000) * 0.3 + // Review count 0-1000
    trustScore * 0.3; // Trust score 0-100

  // Market Position (20% weight)
  const marketPositionScores: Record<string, number> = {
    leader: 100,
    strong: 80,
    moderate: 60,
    weak: 40,
    new: 20,
  };
  const marketPositionScore =
    (marketPositionScores[scrapedData.marketPosition ?? 'new'] ?? 20) * 0.7 +
    normalizeScore(scrapedData.marketShare ?? 0, 0, 50) * 0.3; // Market share 0-50%

  // Technical Quality (10% weight)
  const technicalScore =
    normalizeScore(websiteSpeed, 0, 5) * 0.4 + // Speed 0-5 seconds (inverse)
    mobileFriendly * 0.3 + // Mobile friendly
    seoScore * 0.3; // SEO score

  // Calculate overall weighted score
  const overallScore =
    performanceScore * 0.4 +
    qualityScore * 0.3 +
    marketPositionScore * 0.2 +
    technicalScore * 0.1;

  return {
    conversionRate: normalizeScore(conversionRate, 0, 10),
    averageCommission: normalizeScore(averageCommission, 0, 1000),
    clickThroughRate: normalizeScore(clickThroughRate, 0, 5),
    totalSales: normalizeScore(totalSales, 0, 10000),
    averageRating: (averageRating / 5) * 100,
    reviewCount: normalizeScore(reviewCount, 0, 1000),
    trustScore,
    marketPosition: marketPositionScores[scrapedData.marketPosition ?? 'new'] ?? 20,
    marketShare: normalizeScore(scrapedData.marketShare ?? 0, 0, 50),
    websiteSpeed: normalizeScore(websiteSpeed, 0, 5),
    mobileFriendly,
    seoScore,
    overallScore,
  };
}

/**
 * Convert overall score to product grade
 */
export function scoreToGrade(overallScore: number): ProductGrade {
  if (overallScore >= 95) return 'S';
  if (overallScore >= 90) return 'A+';
  if (overallScore >= 85) return 'A';
  if (overallScore >= 80) return 'A-';
  if (overallScore >= 75) return 'B+';
  if (overallScore >= 70) return 'B';
  if (overallScore >= 65) return 'B-';
  if (overallScore >= 60) return 'C+';
  if (overallScore >= 55) return 'C';
  if (overallScore >= 50) return 'C-';
  if (overallScore >= 40) return 'D';
  return 'F';
}

/**
 * Calculate product grade from scraped data
 */
export function calculateProductGrade(
  scrapedData: ScrapedProductData,
  existingMetrics?: {
    conversionRate?: number;
    averageCommission?: number;
    clickThroughRate?: number;
    totalSales?: number;
  }
): {
  grade: ProductGrade;
  factors: ProductGradingFactors;
  confidence: number;
} {
  const factors = calculateGradingFactors(scrapedData, existingMetrics);
  const grade = scoreToGrade(factors.overallScore);

  // Calculate confidence based on data completeness
  const dataPoints = [
    scrapedData.conversionRate !== undefined,
    scrapedData.averageCommission !== undefined,
    scrapedData.averageRating !== undefined,
    scrapedData.reviewCount !== undefined,
    scrapedData.trustScore !== undefined,
    scrapedData.marketPosition !== undefined,
    scrapedData.websiteSpeed !== undefined,
  ];
  const confidence = (dataPoints.filter(Boolean).length / dataPoints.length) * 100;

  return {
    grade,
    factors,
    confidence: Math.round(confidence),
  };
}

/**
 * Get grade explanation based on factors
 */
export function getGradeExplanation(factors: ProductGradingFactors): string {
  const explanations: string[] = [];

  if (factors.performanceScore >= 80) {
    explanations.push('Excellent performance metrics');
  } else if (factors.performanceScore >= 60) {
    explanations.push('Good performance metrics');
  } else {
    explanations.push('Performance metrics need improvement');
  }

  if (factors.qualityScore >= 80) {
    explanations.push('High quality and trust');
  } else if (factors.qualityScore >= 60) {
    explanations.push('Moderate quality');
  } else {
    explanations.push('Quality concerns');
  }

  if (factors.marketPosition >= 80) {
    explanations.push('Strong market position');
  } else if (factors.marketPosition >= 60) {
    explanations.push('Moderate market position');
  } else {
    explanations.push('Weak market position');
  }

  return explanations.join('. ') + '.';
}



