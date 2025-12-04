## BitNexus Command Center – Technical Stack Specification

### Part 3: n8n Automation Workflows

**Version**: 1.0  
**Date**: December 2025  

---

### n8n Integration Architecture

#### Communication Patterns

**BitNexus API (Go) → n8n (Trigger)**

```text
BitNexus Go API → HTTP POST → n8n Webhook URL
     ↓
Background worker queues the request
     ↓
n8n workflow executes
     ↓
n8n calls back to BitNexus webhook
     ↓
BitNexus API updates database & broadcasts to clients
```

**n8n → BitNexus API (Callback)**

```text
n8n Workflow Node → HTTP Request → BitNexus API /webhooks/* endpoint
     ↓
BitNexus API verifies signature
     ↓
Process result & update state
     ↓
Broadcast to WebSocket channels if needed
```

---

## 1. Marketing Automation Workflows

### 1.1 Social Media Post Scheduler

**Trigger**: HTTP Webhook from BitNexus API  
**Workflow**: `social_post_scheduler`

**Input**

```json
{
  "user_id": "user_123",
  "content": {
    "text": "Check out this amazing product!",
    "image_url": "https://cdn.bitnexus.io/...",
    "video_url": null
  },
  "platforms": ["twitter", "instagram", "tiktok"],
  "schedule_time": "2025-01-15T14:00:00Z",
  "product_id": "prod_456"
}
```

**Workflow Steps**

1. **Webhook** – Receive post request.  
2. **Set Node** – Format timestamp & validate data.  
3. **Function** – Check user's connected social accounts.  
4. **Switch** – Route by platform.

- **Twitter Path**
  5a. **HTTP Request** – Twitter API v2  
      - Endpoint: `POST /2/tweets`  
      - Body: `{"text": content.text}` + media if `image_url` present.  
  6a. **Store** – Save `tweet_id` to response.

- **Instagram Path**
  5b. **Function** – Validate image requirements.  
  6b. **HTTP Request** – Instagram Graph API  
      - Create media container, then publish to feed.  
  7b. **Store** – Save `instagram_post_id`.

- **TikTok Path**
  5c. **Validate** – Require `video_url`.  
  6c. **HTTP Request** – TikTok API  
      - Upload video, set caption & hashtags.  
  7c. **Store** – Save `tiktok_video_id`.

8. **Merge** – Combine all results.  
9. **HTTP Request** – Callback to BitNexus API:

```json
POST /webhooks/n8n/post_scheduled
{
  "user_id": "user_123",
  "post_ids": {...},
  "status": "success"
}
```

10. **Send Email** – Confirmation to user.

**Output to BitNexus API**

```json
{
  "success": true,
  "post_ids": {
    "twitter": "1234567890",
    "instagram": "abc123",
    "tiktok": "video_xyz"
  },
  "scheduled_for": "2025-01-15T14:00:00Z"
}
```

---

### 1.2 Campaign Performance Tracker

**Trigger**: Cron (Every hour)  
**Workflow**: `campaign_performance_tracker`

**Workflow Steps**

1. **Cron Trigger** – Runs at `:00` of every hour.  
2. **HTTP Request** – `GET /api/internal/campaigns/active` from BitNexus API (all active campaigns).  
3. **Loop** – For each campaign:
   4. **Switch** – Route by platform.

- **Twitter Analytics**
  5a. **HTTP Request** – Twitter Analytics API (impressions, engagements, clicks).  
  6a. **Function** – Calculate engagement rate.

- **Instagram Analytics**
  5b. **HTTP Request** – Instagram Insights API (reach, impressions, saves).  
  6b. **Function** – Calculate save rate.

- **TikTok Analytics**
  5c. **HTTP Request** – TikTok Analytics API (views, likes, shares, comments).  
  6c. **Function** – Calculate viral score.

7. **Merge** – Combine platform metrics.  
8. **Function** – Detect anomalies:
   - Compare to 7-day average.  
   - Flag if > 50% deviation.

9. **If Anomaly Detected**
   - 10a. **HTTP Request** – Alert BitNexus API.  
   - 10b. **Send Push Notification** – To user.  
   - 10c. **Post to Slack** – `#alerts` channel.

11. **HTTP Request** – Update campaign stats in BitNexus API:  
    `POST /api/internal/campaigns/:id/update_stats`

12. **Aggregate** – Calculate platform-wide averages.  
13. **Store in Redis** – Cache for dashboard display.

---

### 1.3 Content Amplification Bot

**Trigger**: Backend PubSub subscription (BitNexus events)  
**Workflow**: `content_amplification`

**Input (from PubSub)**

```json
{
  "event": "new_post_created",
  "user_id": "user_123",
  "post_id": "post_456",
  "content": "...",
  "product_id": "prod_789"
}
```

**Workflow Steps**

1. **Webhook** – Receive new post notification.  
2. **HTTP Request** – Get user's amplification settings.  
3. **HTTP Request** – Get alliance downline (top 10 active).

4. **Function** – Generate personalized share message for each ally:
   - Add unique tracking link.  
   - Customize call-to-action.

5. **Loop** – For each alliance member:
   6. **Send Push Notification**  
      - Title: `"New content to share!"`  
      - Body: `"Earn commission by sharing this post"`  
      - Deep link to content.

   7. **If `auto_share` enabled**  
      8. **HTTP Request** – Repost to their accounts.  
      9. **Track** – Log auto-share in database.

10. **HTTP Request** – Update post metrics:
    - `amplification_reach`: X users notified  
    - `auto_shares`: Y automatic reposts

11. **Callback** – Notify original poster:
    - `"Your content reached X allies"`

---

## 2. Commission Processing Workflows

### 2.1 Multi-Level Commission Calculator

**Trigger**: Backend PubSub event `sale_completed`  
**Workflow**: `commission_calculator`

**Input**

```json
{
  "sale_id": "sale_12345",
  "buyer_id": "user_abc",
  "amount": 1000.00,
  "product_id": "prod_xyz",
  "timestamp": "2025-01-10T15:30:00Z"
}
```

**Workflow Steps**

1. **Webhook** – Receive `sale_completed` event.  
2. **HTTP Request** – `GET /api/internal/alliance/tree/:buyer_id` (full upline, up to 10 levels).  
3. **Function Node** – Calculate commission splits:

```javascript
const sale_amount = $input.item.json.amount;
const tree = $input.item.json.upline_tree;

const commission_plan = {
  1: 0.40,  // Level 1: 40%
  2: 0.20,  // Level 2: 20%
  3: 0.10,  // Level 3: 10%
  4: 0.05,  // Levels 4-10: 5% each
  5: 0.05,
  6: 0.05,
  7: 0.05,
  8: 0.05,
  9: 0.05,
  10: 0.05
};

const commissions = tree.map(({ level, user_id, username }) => ({
  user_id,
  username,
  level,
  percentage: commission_plan[level] || 0,
  amount: sale_amount * (commission_plan[level] || 0),
  sale_id: $input.item.json.sale_id
}));

return commissions;
```

4. **Split Into Batches** – Process 50 at a time for rate limiting.  
5. **Loop** – For each batch:
   - **HTTP Request** – `POST /api/internal/commissions/bulk_create` (array of commission objects).  
   - If successful:
     - **Loop** – For each user in batch:  
       - **WebSocket / PubSub** – Trigger real-time notification.  
       - **Send Push Notification** – `"💰 You earned $X.XX!"`

6. **Merge** – Collect all results.  
7. **HTTP Request** – Update sale record:
   - Mark `commissions_distributed: true`.  
   - `total_commissions_paid: sum(amounts)`.

8. **HTTP Request** – Trigger leaderboard update:  
   - `POST /api/internal/leaderboard/recalculate`.

9. **If total > $100**
   - **Post to Alliance Forum** – Auto-generate celebration post, tag all recipients.

**Output**

```json
{
  "success": true,
  "sale_id": "sale_12345",
  "total_distributed": 950.0,
  "recipients": 8,
  "company_retention": 50.0
}
```

---

### 2.2 Automated Payout Processor

**Trigger**: Cron (Daily at 00:00 UTC)  
**Workflow**: `daily_payout_processor`

**Workflow Steps**

1. **Cron Trigger** – Midnight UTC.  
2. **HTTP Request** – `GET /api/internal/users/pending_payouts`:
   - Filters: `balance >= $50`, `payout_enabled: true`.
3. **Loop** – For each user:
   - **HTTP Request** – Get user payment details (preferred: bank, crypto, PayPal).  
   - **Function** – Calculate net payout:
     - Deduct platform fee (2%).  
     - Deduct withholding tax.
   - **Switch** – Route by payment method.

- **Crypto Path**
  7a. **HTTP Request** – Blockchain API (e.g., Coinbase Commerce) to send USDT/USDC.  
  8a. **Wait** – 60 seconds for confirmation.  
  9a. **HTTP Request** – Verify transaction on chain.

- **Bank Transfer Path**
  7b. **HTTP Request** – Stripe API payout to connected account.  
  8b. **Store** – Transaction ID.

- **PayPal Path**
  7c. **HTTP Request** – PayPal Payouts API.  
  8c. **Error Handling** – Retry up to 3 times.

10. **If Success**
    - **HTTP Request** – Update user balance in BitNexus API (deduct payout, log transaction).  
    - **Send Email** – Payout receipt (amount, method, transaction ID).  
    - **Generate PDF** – Receipt document.

11. **If Failure**
    - **HTTP Request** – Flag for manual review.  
    - **Send Email** – Support team alert.  
    - **Send User Email** – Payout delayed notice.

5. **Aggregate** – Calculate daily totals.  
6. **Generate Report** – CSV of all payouts.  
7. **Upload to S3** – Archive for compliance.  
8. **Send Email** – Admin summary report.

---

### 2.3 Commission Reclaim (Failed Sales)

**Trigger**: Webhook from payment processor  
**Workflow**: `commission_reclaim`

**Input**

```json
{
  "event": "payment_failed" | "refund_issued" | "chargeback",
  "sale_id": "sale_12345",
  "reason": "Insufficient funds"
}
```

**Workflow Steps**

1. **Webhook** – Receive failure notification.  
2. **HTTP Request** – Get sale details from BitNexus API.  
3. **HTTP Request** – Get all commissions for this sale.  
4. **Function** – Calculate reclaim amounts:
   - If within 30 days: reclaim 100%.  
   - 31–60 days: reclaim 50%.  
   - >60 days: no reclaim (platform absorbs).

5. **Loop** – For each commission recipient:
   - **HTTP Request** – Deduct from user balance:
     - `POST /api/internal/users/:id/adjust_balance`  
       - `amount: -commission_amount`  
       - `reason: "Sale reversal: sale_12345"`
   - If balance goes negative:
     - **HTTP Request** – Mark account as `"balance_recovery"`.  
     - **Send Email** – Explain situation.  
     - **Hold** future commissions until recovered.
   - **Send Push Notification** – `"A sale was reversed: -$X.XX"`.

6. **HTTP Request** – Update sale record:
   - `status: "reversed"`  
   - `commissions_reclaimed: true`

7. **Post to Admin Dashboard** – Alert finance team.

---

## 3. AI Content Generation Pipelines

### 3.1 Text Content Generator

**Trigger**: HTTP Webhook from BitNexus API  
**Workflow**: `ai_text_generation`

**Input**

```json
{
  "user_id": "user_123",
  "product_id": "prod_456",
  "format": "tweet" | "email" | "script" | "blog_post",
  "tone": "professional" | "casual" | "energetic" | "persuasive",
  "length": "short" | "medium" | "long",
  "target_audience": "business_owners" | "consumers" | "tech_enthusiasts"
}
```

**Workflow Steps**

1. **Webhook** – Receive generation request.  
2. **HTTP Request** – `GET /api/v1/products/:id` (name, description, features, benefits, price).  
3. **HTTP Request** – `GET /api/v1/users/:id/brand_settings` (voice profile, example content, forbidden words).  
4. **Function Node** – Build AI prompt:

```javascript
const product = $input.item.json.product;
const format = $input.item.json.format;
const tone = $input.item.json.tone;

let prompt = "";

if (format === "tweet") {
  prompt = `Write a viral tweet about ${product.name}.

Product details:
- Description: ${product.description}
- Key benefit: ${product.benefits[0]}
- Price: ${product.price}

Tone: ${tone}
Requirements:
- Max 280 characters
- Include 2-3 relevant hashtags
- Include a clear CTA
- Make it engaging and shareable

Output only the tweet text, no explanations.`;
}

// Similar logic for email, script, blog_post...

return { prompt };
```

5. **Switch** – Select AI provider based on format:

- **OpenAI Path** (marketing copy):  
  - **HTTP Request** – OpenAI API (model: `gpt-4`, temperature: 0.8).

- **Anthropic Path** (long-form):  
  - **HTTP Request** – Claude API (model: `claude-3.5-sonnet` or similar, temperature: 0.7).

6. **Receive** – AI response.  
7. **Function** – Quality check:
   - Sentiment analysis.  
   - Brand compliance (no forbidden words).  
   - Length validation.  
   - Readability score.

8. **If Fails Quality Check**
   - Increment retry counter.  
   - If retries < 3:
     - Adjust prompt with more constraints and retry.  
   - Else:
     - Flag for manual review and notify user.

9. **If Passes Quality Check**
   - Store in S3:
     - `users/:user_id/ai_content/:timestamp.txt`  
   - **HTTP Request** – Save to BitNexus DB.  
   - Generate metadata: word count, hashtags, sentiment score.

10. **HTTP Request** – Callback to BitNexus API:

```json
POST /webhooks/n8n/ai_generation_complete
{
  "user_id": "user_123",
  "content_url": "https://s3...",
  "metadata": { ... }
}
```

11. **WebSocket Broadcast** – BitNexus API broadcasts to user's channel; frontend displays content.

**Output**

```json
{
  "success": true,
  "content": "Generated text here...",
  "metadata": {
    "word_count": 250,
    "sentiment": "positive",
    "readability": 8.2,
    "hashtags": ["#ProductName", "#Innovation"]
  }
}
```

---

### 3.2 Image Generation Pipeline

**Trigger**: HTTP Webhook  
**Workflow**: `ai_image_generation`

**Input**

```json
{
  "user_id": "user_123",
  "product_id": "prod_456",
  "style": "modern" | "minimalist" | "vibrant" | "corporate",
  "dimensions": "1080x1080" | "1920x1080" | "1080x1920",
  "elements": ["product_shot", "background", "text_overlay"]
}
```

**Workflow Steps**

1. **Webhook** – Receive request.  
2. **HTTP Request** – Get product images and data.  
3. **Function** – Build image generation prompt:

```javascript
const product = $input.item.json.product;
const style = $input.item.json.style;

const prompt = `Create a professional ${style} product marketing image.

Product: ${product.name}
Description: ${product.description}

Composition:
- Feature the product prominently
- ${style} aesthetic
- High-quality, professional lighting
- Marketing-ready

Style: photorealistic, 8k, professional photography
`;

return { prompt };
```

4. **HTTP Request** – DALL·E 3 (or similar) API:
   - Prompt: generated prompt.  
   - Size: input dimensions.  
   - Quality: `"hd"`.

5. **Receive** – Temporary image URL.  
6. **HTTP Request** – Download image from AI provider CDN.  
7. **Cloudinary (or similar) Node** – Process image:
   - Optimize for web.  
   - Create thumbnails (e.g., `200x200`, `400x400`).  
   - Add watermark if configured.  
   - Convert to WebP.

8. **Upload to S3**
   - Original: `/users/:user_id/images/original/:id.png`  
   - Optimized: `/users/:user_id/images/optimized/:id.webp`  
   - Thumbs: `/users/:user_id/images/thumbs/:id_small.webp`

9. **Generate CDN URLs** – Via CloudFront.  
10. **If `text_overlay` requested**
    - Use ImageMagick (or similar) to add overlay.  
    - Re-upload composite version.

11. **HTTP Request** – Save to BitNexus API:  
    `POST /api/v1/ai_assets` (dimensions, file_size, URLs).  
12. **Callback** – `POST /webhooks/n8n/image_ready` with all URLs.

**Output**

```json
{
  "success": true,
  "image_urls": {
    "original": "https://cdn.bitnexus.io/...",
    "optimized": "https://cdn.bitnexus.io/...",
    "thumbnail": "https://cdn.bitnexus.io/..."
  },
  "metadata": {
    "dimensions": "1080x1080",
    "file_size_kb": 245,
    "format": "webp"
  }
}
```

---

### 3.3 Video Generation Workflow

**Trigger**: HTTP Webhook  
**Workflow**: `ai_video_generation`

**Input**

```json
{
  "user_id": "user_123",
  "product_id": "prod_456",
  "duration": 15,
  "tone": "energetic",
  "include_voiceover": true,
  "include_music": true
}
```

**Workflow Steps**

1. **Webhook** – Receive request.  
2. **HTTP Request** – Get product data.  
3. **Function** – Generate video script:
   - Structure: Hook (3s) → Feature (10s) → CTA (2s).

4. **HTTP Request** – GPT-4 (or similar) API for script.  
5. **If `include_voiceover`**
   - **HTTP Request** – ElevenLabs (or similar) API:
     - Text: script, voice based on tone.  
     - Output: `voiceover.mp3`.

6. **HTTP Request** – Synthesia / Runway (or similar) API:
   - Script, duration, style, optional avatar.

7. **Wait Node** – 2–5 minutes.  
8. **HTTP Request** – Poll status every 30 seconds.  
9. **When complete** – Download video file.

10. **FFmpeg Node** – Video assembly:
    - Add voiceover track.  
    - Add background music (if requested).  
    - Insert product images as B-roll.  
    - Add text captions.  
    - Add CTA overlay at end.

11. **Export** – Multiple formats:
    - MP4 (H.264), WebM, MOV.

12. **Upload to S3** – All formats + thumbnail.  
13. **Generate Adaptive Streaming** – HLS playlist with multiple qualities.  
14. **HTTP Request** – Callback to BitNexus API with URLs & metadata.  
15. **Send Notification** – `"Your video is ready!"`

**Output**

```json
{
  "success": true,
  "video_urls": {
    "mp4": "https://cdn.bitnexus.io/...",
    "webm": "https://cdn.bitnexus.io/...",
    "hls_playlist": "https://cdn.bitnexus.io/..."
  },
  "thumbnail_url": "https://cdn.bitnexus.io/...",
  "duration_seconds": 30,
  "file_size_mb": 8.5
}
```

---

## 4. User Lifecycle Automation

### 4.1 New User Onboarding Sequence

**Trigger**: Webhook `user_registered`  
**Workflow**: `user_onboarding_sequence`

**Workflow Steps**

1. **Webhook** – User registered.  
2. **Wait** – 5 minutes.  
3. **HTTP Request** – Check if email confirmed:
   - If not: send reminder email.  
   - If yes: continue.

4. **Send Email** – Welcome email:
   - Template: `welcome_to_bitnexus`.  
   - Include quick start guide, video tutorial, referrer info.

5. **HTTP Request** – Create default bot:
   - `POST /api/v1/bots/create_starter`.

6. **Wait** – 2 hours.  
7. **HTTP Request** – Check activity:
   - `GET /api/v1/users/:id/activity` → `has_logged_in`, `has_viewed_dashboard`.

8. **If Active**
   - **Send Email** – “Great start! Here's what to do next”.  
   - **Assign** – “Early Adopter” badge.

9. **If Inactive**
   - **Send Email** – “Need help getting started?”.  
   - **Create Task** – Support follow-up.

10. **Wait** – 24 hours.  
11. **HTTP Request** – Check for first sale:
    - `GET /api/v1/users/:id/sales_count`.

12. **If `sales > 0`**
    - **Send Email** – “Congratulations on your first sale!”.  
    - **Award** – Bonus NXC tokens (e.g., 50).  
    - **Post to Forum** – Achievement announcement.

13. **If No Sales**
    - **Send Email** – Educational sequence:
      - Day 1: “How to choose your first product”.  
      - Day 3: “5 ways to promote effectively”.  
      - Day 5: “Success stories from our community”.

14. **Wait** – 7 days.  
15. **HTTP Request** – Check tier progression.  
16. **Generate** – Personalized onboarding report:
    - Activity summary, next milestones, suggested actions.

17. **Send Email** – Week 1 report + survey.  
18. **If survey completed**
    - **Award** – Survey completion bonus.

---

### 4.2 Tier Upgrade Celebration

**Trigger**: PubSub event `tier_upgraded`  
**Workflow**: `tier_upgrade_celebration`

**Input**

```json
{
  "user_id": "user_123",
  "old_tier": 2,
  "new_tier": 3,
  "timestamp": "2025-01-10T10:00:00Z"
}
```

**Workflow Steps**

1. **Webhook** – Tier upgraded event.  
2. **HTTP Request** – Get user details and new benefits.  
3. **Parallel Execution**:

- **Branch 1 – Push Notification**  
  - OneSignal API:  
    - Title: `"🎉 Tier Upgrade!"`  
    - Body: `"Congratulations! You're now Tier 3"`  
    - Deep link: `app://profile`

- **Branch 2 – Email**  
  - SendGrid template `tier_upgrade_celebration`:  
    - Include new benefits and next tier requirements.

- **Branch 3 – SMS (optional)**  
  - Twilio API: short congratulatory SMS.

- **Branch 4 – Alliance Forum**  
  - Create forum post:  
    - Title: `"Congratulations to @username on reaching Tier 3!"`  
    - Auto-tag user.

- **Branch 5 – Social Media (if connected & opted-in)**  
  - Twitter/X API: auto-tweet achievement.

4. **Merge** – Wait for all branches.  
5. **HTTP Request** – Award tier upgrade bonus:
   - `POST /api/v1/users/:id/award_bonus` (tier-specific NXC).  
6. **HTTP Request** – Update CRM (HubSpot/Salesforce tag).

7. **If `new_tier >= 5`**
   - **Send Email** – VIP concierge intro.  
   - **Create Task** – Assign dedicated account manager.

8. **Generate** – Achievement certificate PDF (user name, tier, date).  
9. **Upload to S3** – Certificate.  
10. **Send Email** – With certificate.  
11. **Analytics Event** – Track tier progression (Mixpanel/Amplitude).

---

### 4.3 Inactivity Re-engagement

**Trigger**: Cron (Daily at 10:00 AM)  
**Workflow**: `inactivity_reengagement`

**Workflow Steps**

1. **Cron Trigger** – Daily at 10 AM.  
2. **HTTP Request** – `GET /api/internal/users/inactive`:
   - Filters: `last_login > 14 days`, `status = "active"`.

3. **Loop** – For each inactive user:
   - **HTTP Request** – Get activity history.  
   - **Function** – Segment by inactivity type:
     - `never_started`: created account, never used.  
     - `started_stopped`: was active, then stopped.  
     - `was_earning`: had sales, now inactive.
   - **Switch** – Route by segment.

- **Never_started Path**
  - **Send Email** – “Let us help you get started” (step-by-step + 1:1 call offer).  
  - **Create** – Personalized getting-started checklist.

- **Started_stopped Path**
  - **Send Email** – “We noticed you stepped away” (new features, success stories).  
  - **Offer** – Discount on next bot purchase.

- **Was_earning Path**
  - **Send Email** – “We miss you!” (past earnings, missed opportunity, time-limited bonus).  
  - **Personalize** – Based on best-performing products.

5. **HTTP Request** – Update re-engagement campaign status:
   - `POST /api/internal/users/:id/update_campaign`

6. **Wait** – 7 days.  
7. **HTTP Request** – Check if user returned:
   - `GET /api/v1/users/:id/activity`.

8. **If Returned**
   - **Send Email** – “Welcome back!” with bonus.  
   - **Award** – Return bonus (e.g., 25 NXC).  
   - **Mark campaign** – `"successful"`.

9. **If Still Inactive**
   - **Send Final Email** – “Last chance” offer.  
   - If no response after 30 days:
     - **Mark account** – `"dormant"`.  
     - **Trigger** – Offboarding sequence.

---

## Continue to Part 4

Next document covers:

- Database schema & relationships  
- Redis caching strategies  
- Security & encryption  
- Deployment & DevOps  
- Monitoring & observability


