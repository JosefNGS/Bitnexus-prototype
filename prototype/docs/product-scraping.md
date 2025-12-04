# Product Scraping & Grading System

## Overview

The BitNexus prototype includes a comprehensive product scraping and grading system that automatically gathers product information from the internet and calculates product grades based on multiple factors including performance metrics, quality indicators, market position, and technical quality.

## Purpose

The scraping system serves to:

1. **Automate Product Grading**: Automatically calculate product grades (S through F) based on real-world data
2. **Data Collection**: Gather comprehensive product information from multiple sources
3. **Quality Assessment**: Evaluate products based on reviews, ratings, performance metrics, and market position
4. **Transparency**: Provide detailed grading factors so users understand why products receive specific grades

## Architecture

### Components

1. **Scraping Service** (`src/react-app/services/scraping.ts`)
   - Frontend service for initiating scraping jobs
   - Polling for job completion
   - Retrieving calculated grades

2. **Grading Algorithm** (`src/react-app/utils/grading.ts`)
   - Calculates product grades from scraped data
   - Normalizes metrics to 0-100 scores
   - Applies weighted scoring system

3. **Scraping Utility** (`server/scraping.js`)
   - Server-side scraping implementation
   - Simulates web scraping (mock data in development)
   - In production, would use Puppeteer, Cheerio, or API services

4. **API Endpoints** (`server/index.js`)
   - `POST /api/v1/products/scrape` - Start scraping job
   - `GET /api/v1/products/scrape/:jobId` - Get job status
   - `GET /api/v1/products/:id/grade` - Get calculated grade
   - `PUT /api/v1/products/:id/grade` - Manually update grade (admin only)

## Grading Algorithm

### Weight Distribution

The grading algorithm uses a weighted scoring system:

- **Performance Metrics (40%)**
  - Conversion Rate (30% of performance)
  - Average Commission (25% of performance)
  - Click-Through Rate (25% of performance)
  - Total Sales (20% of performance)

- **Quality Metrics (30%)**
  - Average Rating (40% of quality)
  - Review Count (30% of quality)
  - Trust Score (30% of quality)

- **Market Position (20%)**
  - Market Position (70% of market)
  - Market Share (30% of market)

- **Technical Quality (10%)**
  - Website Speed (40% of technical)
  - Mobile Friendly (30% of technical)
  - SEO Score (30% of technical)

### Grade Scale

Grades are assigned based on overall score (0-100):

- **S**: 95-100
- **A+**: 90-94
- **A**: 85-89
- **A-**: 80-84
- **B+**: 75-79
- **B**: 70-74
- **B-**: 65-69
- **C+**: 60-64
- **C**: 55-59
- **C-**: 50-54
- **D**: 40-49
- **F**: 0-39

## Scraped Data Structure

The system collects the following information:

### Basic Information
- Product name, description, price, currency
- Category and image URL

### Reviews & Ratings
- Average rating (0-5 scale)
- Review count
- Rating distribution (1-5 stars)

### Performance Metrics
- Conversion rate (percentage)
- Average commission
- Total sales
- Active affiliates count
- Click-through rate (CTR)

### Market Data
- Market position (leader, strong, moderate, weak, new)
- Competitor count
- Market share (percentage)

### Trust Signals
- Trust score (0-100)
- SSL certificate presence
- Privacy policy availability
- Terms of service availability
- Domain age (days)
- Social media presence

### Technical Metrics
- Website speed (page load time in seconds)
- Mobile-friendly status
- SEO score (0-100)

## Usage

### Frontend Usage

```typescript
import { scrapeProduct, waitForScrapingJob, getProductGrade } from '@/react-app/services/scraping';

// Start scraping job
const { jobId } = await scrapeProduct({
  productId: 'product-123',
  productUrl: 'https://example.com/product',
  productName: 'Example Product',
});

// Wait for completion
const job = await waitForScrapingJob(jobId, (progress) => {
  console.log('Scraping progress:', progress.status);
});

// Get calculated grade
const gradeData = await getProductGrade('product-123');
console.log('Grade:', gradeData.grade);
console.log('Confidence:', gradeData.confidence);
console.log('Factors:', gradeData.factors);
```

### API Usage

#### Start Scraping Job

```bash
POST /api/v1/products/scrape
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "product-123",
  "productUrl": "https://example.com/product",
  "productName": "Example Product",
  "config": {
    "sources": {
      "enableGoogleSearch": true,
      "enableReviewSites": true
    },
    "rateLimit": {
      "requestsPerMinute": 60,
      "delayBetweenRequests": 1000
    }
  }
}
```

#### Get Scraping Job Status

```bash
GET /api/v1/products/scrape/:jobId
Authorization: Bearer <token>
```

#### Get Product Grade

```bash
GET /api/v1/products/:id/grade
Authorization: Bearer <token>
```

#### Update Grade Manually (Admin Only)

```bash
PUT /api/v1/products/:id/grade
Authorization: Bearer <token>
Content-Type: application/json

{
  "grade": "A+",
  "reason": "Manual review and adjustment"
}
```

## Production Implementation

### Web Scraping Libraries

For production, the scraping system should use:

1. **Puppeteer** - For dynamic content and JavaScript-rendered pages
   ```bash
   npm install puppeteer
   ```

2. **Cheerio** - For static HTML parsing
   ```bash
   npm install cheerio
   ```

3. **Axios** - For API requests
   ```bash
   npm install axios
   ```

### Example Production Scraper

```javascript
import puppeteer from 'puppeteer';
import cheerio from 'cheerio';

async function scrapeProductPage(url) {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  await page.goto(url, { waitUntil: 'networkidle2' });
  
  const content = await page.content();
  const $ = cheerio.load(content);
  
  // Extract product information
  const productData = {
    name: $('h1.product-title').text(),
    price: parseFloat($('.product-price').text().replace(/[^0-9.]/g, '')),
    rating: parseFloat($('.rating').attr('data-rating')),
    // ... more extraction
  };
  
  await browser.close();
  return productData;
}
```

### Rate Limiting & Ethics

When implementing production scraping:

1. **Respect robots.txt**: Check and follow robots.txt rules
2. **Rate Limiting**: Implement delays between requests
3. **User-Agent**: Use proper user-agent strings
4. **Terms of Service**: Review and comply with website ToS
5. **Legal Compliance**: Ensure scraping is legal in your jurisdiction
6. **API Alternatives**: Prefer official APIs when available

## Data Quality & Confidence

The system calculates confidence scores based on:

- **Data Completeness**: Percentage of available data points
- **Source Reliability**: Quality of data sources
- **Data Freshness**: How recent the data is
- **Cross-Validation**: Agreement between multiple sources

Confidence scores range from 0-100, with higher scores indicating more reliable grades.

## Integration with Product System

Scraped data is stored in the `Product` interface:

```typescript
interface Product {
  // ... existing fields
  scrapedData?: ScrapedProductData;
  gradeCalculatedAt?: string;
  gradeConfidence?: number;
  gradeFactors?: ProductGradingFactors;
}
```

## Activity Tracking

All scraping operations are tracked:

- `product_scrape_initiated` - When scraping job starts
- `product_scrape_completed` - When scraping job completes
- `product_scrape_failed` - When scraping job fails
- `product_grade_updated` - When grade is manually updated

## Future Enhancements

1. **Real Web Scraping**: Implement actual web scraping with Puppeteer
2. **Multiple Sources**: Scrape from multiple review sites and marketplaces
3. **Machine Learning**: Use ML to improve grade predictions
4. **Historical Tracking**: Track grade changes over time
5. **Automated Re-scraping**: Schedule periodic re-scraping for active products
6. **API Integrations**: Integrate with review APIs (Google Reviews, Trustpilot, etc.)

## Related Documentation

- [Product Types](../src/react-app/types/index.ts)
- [Grading Algorithm](../src/react-app/utils/grading.ts)
- [Scraping Service](../src/react-app/services/scraping.ts)
- [API Integration](./api-integration.md)

---

**Last Updated**: December 4, 2025



