## BitNexus Command Center – Technical Stack Specification

### Part 4: Database Schema, Security & DevOps

**Version**: 1.1  
**Date**: December 2025  

> **Note**  
> All database, caching, and security designs in this file remain valid for the Go implementation.  
> Elixir-specific examples (e.g. Redis helpers, security plugs, Dockerfile base image) should be treated as **reference patterns** and adapted to idiomatic Go (e.g. `go-redis`, HTTP middleware, Go multi-stage builds).

---

## 1. Database Architecture

### 1.1 PostgreSQL Schema Design

#### Core Tables

##### `users`

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,

  -- Profile
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  avatar_url TEXT,
  bio TEXT,

  -- Gamification
  rank VARCHAR(50) DEFAULT 'Novice',
  tier INTEGER DEFAULT 1,
  nxc_balance DECIMAL(15, 2) DEFAULT 0.00,
  total_earnings DECIMAL(15, 2) DEFAULT 0.00,

  -- Alliance/MLM
  referrer_id UUID REFERENCES users(id),
  referral_code VARCHAR(20) UNIQUE NOT NULL,
  alliance_position VARCHAR(20), -- 'left' or 'right' for binary tree

  -- Settings
  timezone VARCHAR(50) DEFAULT 'UTC',
  language VARCHAR(10) DEFAULT 'en',
  notifications_enabled BOOLEAN DEFAULT true,

  -- Security
  two_factor_enabled BOOLEAN DEFAULT false,
  two_factor_secret VARCHAR(255),
  email_verified BOOLEAN DEFAULT false,
  email_verified_at TIMESTAMP,

  -- Status
  status VARCHAR(20) DEFAULT 'active', -- active, suspended, dormant
  last_login_at TIMESTAMP,
  last_activity_at TIMESTAMP,

  -- Timestamps
  inserted_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_referrer ON users(referrer_id);
CREATE INDEX idx_users_referral_code ON users(referral_code);
CREATE INDEX idx_users_tier ON users(tier);
CREATE INDEX idx_users_last_activity ON users(last_activity_at);
```

---

##### `bots`

```sql
CREATE TABLE bots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  -- Bot details
  name VARCHAR(100) NOT NULL,
  type VARCHAR(50) NOT NULL, -- 'affiliate', 'content', 'trading'
  status VARCHAR(20) DEFAULT 'active', -- active, paused, stopped

  -- Configuration
  config JSONB DEFAULT '{}',
  deployment_config JSONB DEFAULT '{}',

  -- Performance
  daily_roi DECIMAL(5, 2) DEFAULT 0.00,
  total_revenue DECIMAL(15, 2) DEFAULT 0.00,
  uptime_percentage DECIMAL(5, 2) DEFAULT 0.00,

  -- Timestamps
  deployed_at TIMESTAMP,
  last_active_at TIMESTAMP,
  inserted_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_bots_user ON bots(user_id);
CREATE INDEX idx_bots_status ON bots(status);
CREATE INDEX idx_bots_deployed ON bots(deployed_at);
```

---

##### `products`

```sql
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Product info
  name VARCHAR(200) NOT NULL,
  description TEXT,
  long_description TEXT,
  category VARCHAR(50),

  -- Pricing
  price DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',

  -- Affiliate
  commission_percentage DECIMAL(5, 2) NOT NULL,
  commission_levels JSONB, -- Multi-level commission structure

  -- Grading
  grade VARCHAR(5), -- 'A+', 'A', 'B+', 'B', 'C'
  grade_criteria JSONB,

  -- Metrics
  total_sales INTEGER DEFAULT 0,
  active_promoters INTEGER DEFAULT 0,
  average_conversion_rate DECIMAL(5, 2),

  -- Media
  images JSONB DEFAULT '[]',
  video_url TEXT,

  -- Vendor
  vendor_id UUID REFERENCES users(id),
  vendor_type VARCHAR(20), -- 'partner', 'internal', 'user_submitted'

  -- Status
  status VARCHAR(20) DEFAULT 'active',
  approved BOOLEAN DEFAULT false,

  -- Timestamps
  inserted_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_grade ON products(grade);
CREATE INDEX idx_products_status ON products(status, approved);
CREATE INDEX idx_products_vendor ON products(vendor_id);
```

---

##### `tracking_links`

```sql
CREATE TABLE tracking_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,

  -- Link details
  short_code VARCHAR(20) UNIQUE NOT NULL,
  full_url TEXT NOT NULL,
  custom_slug VARCHAR(100),

  -- Tracking
  clicks INTEGER DEFAULT 0,
  unique_clicks INTEGER DEFAULT 0,
  conversions INTEGER DEFAULT 0,
  total_earned DECIMAL(15, 2) DEFAULT 0.00,

  -- Configuration
  utm_source VARCHAR(100),
  utm_medium VARCHAR(100),
  utm_campaign VARCHAR(100),
  custom_params JSONB DEFAULT '{}',

  -- Status
  active BOOLEAN DEFAULT true,
  expires_at TIMESTAMP,

  -- Timestamps
  inserted_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_links_user ON tracking_links(user_id);
CREATE INDEX idx_links_product ON tracking_links(product_id);
CREATE INDEX idx_links_short_code ON tracking_links(short_code);
CREATE UNIQUE INDEX idx_links_custom_slug ON tracking_links(custom_slug) WHERE custom_slug IS NOT NULL;
```

---

##### `sales`

```sql
CREATE TABLE sales (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Transaction
  order_id VARCHAR(100) UNIQUE NOT NULL,
  product_id UUID NOT NULL REFERENCES products(id),
  tracking_link_id UUID REFERENCES tracking_links(id),

  -- Buyer
  buyer_id UUID REFERENCES users(id),
  buyer_email VARCHAR(255),

  -- Amounts
  amount DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  commission_amount DECIMAL(10, 2) NOT NULL,

  -- Status
  status VARCHAR(20) DEFAULT 'pending', -- pending, completed, failed, refunded
  payment_status VARCHAR(20),

  -- Commission tracking
  commissions_distributed BOOLEAN DEFAULT false,
  commissions_distributed_at TIMESTAMP,

  -- Timestamps
  sale_date TIMESTAMP NOT NULL DEFAULT NOW(),
  inserted_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_sales_product ON sales(product_id);
CREATE INDEX idx_sales_link ON sales(tracking_link_id);
CREATE INDEX idx_sales_buyer ON sales(buyer_id);
CREATE INDEX idx_sales_status ON sales(status);
CREATE INDEX idx_sales_date ON sales(sale_date);
```

---

##### `commissions`

```sql
CREATE TABLE commissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Recipient
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  -- Source
  sale_id UUID NOT NULL REFERENCES sales(id) ON DELETE CASCADE,
  referral_level INTEGER NOT NULL, -- 1-10 for MLM depth

  -- Amount
  amount DECIMAL(10, 2) NOT NULL,
  percentage DECIMAL(5, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',

  -- Status
  status VARCHAR(20) DEFAULT 'pending', -- pending, approved, paid, reversed
  paid_at TIMESTAMP,

  -- Timestamps
  earned_at TIMESTAMP NOT NULL DEFAULT NOW(),
  inserted_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_commissions_user ON commissions(user_id);
CREATE INDEX idx_commissions_sale ON commissions(sale_id);
CREATE INDEX idx_commissions_status ON commissions(status);
CREATE INDEX idx_commissions_earned ON commissions(earned_at);
```

---

##### `alliance_structure`

```sql
CREATE TABLE alliance_structure (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  upline_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  level INTEGER NOT NULL, -- 1 = direct, 2-10 = indirect

  -- Position in binary tree (if using binary plan)
  position VARCHAR(10), -- 'left', 'right'

  -- Path for efficient queries
  path LTREE,

  -- Timestamps
  joined_at TIMESTAMP NOT NULL DEFAULT NOW(),
  inserted_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_alliance_user ON alliance_structure(user_id);
CREATE INDEX idx_alliance_upline ON alliance_structure(upline_id);
CREATE INDEX idx_alliance_level ON alliance_structure(level);
CREATE INDEX idx_alliance_path ON alliance_structure USING GIST(path);
```

---

##### `conversations`

```sql
CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Type
  type VARCHAR(20) DEFAULT 'direct', -- direct, group, support

  -- Participants (for quick lookup)
  participant_ids UUID[] NOT NULL,

  -- Metadata
  name VARCHAR(100),
  avatar_url TEXT,

  -- Last activity
  last_message_at TIMESTAMP,

  -- Timestamps
  inserted_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_conversations_participants ON conversations USING GIN(participant_ids);
CREATE INDEX idx_conversations_last_message ON conversations(last_message_at);
```

---

##### `messages`

```sql
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES users(id),

  -- Content (E2E encrypted)
  encrypted_content TEXT NOT NULL,
  encryption_key_id VARCHAR(100),

  -- Type
  message_type VARCHAR(20) DEFAULT 'text', -- text, image, file, system

  -- Metadata
  metadata JSONB DEFAULT '{}',

  -- Status
  read_by UUID[] DEFAULT '{}',
  delivered_at TIMESTAMP,

  -- Timestamps
  sent_at TIMESTAMP NOT NULL DEFAULT NOW(),
  inserted_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_messages_conversation ON messages(conversation_id, sent_at DESC);
CREATE INDEX idx_messages_sender ON messages(sender_id);
```

---

##### `ai_generated_content`

```sql
CREATE TABLE ai_generated_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),

  -- Content details
  content_type VARCHAR(20) NOT NULL, -- text, image, video
  format VARCHAR(50), -- tweet, email, script, jpg, mp4, etc.

  -- Storage
  content_text TEXT,
  content_url TEXT,
  thumbnail_url TEXT,

  -- Generation details
  provider VARCHAR(50), -- openai, anthropic, stability, runway
  model VARCHAR(50),
  prompt TEXT,
  parameters JSONB,

  -- Metrics
  quality_score DECIMAL(3, 2),
  generation_time_ms INTEGER,

  -- Usage
  times_used INTEGER DEFAULT 0,
  clicks_generated INTEGER DEFAULT 0,
  conversions_generated INTEGER DEFAULT 0,

  -- Timestamps
  generated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  inserted_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_ai_content_user ON ai_generated_content(user_id);
CREATE INDEX idx_ai_content_product ON ai_generated_content(product_id);
CREATE INDEX idx_ai_content_type ON ai_generated_content(content_type);
```

---

### 1.2 TimescaleDB for Time-Series Data

```sql
-- Enable TimescaleDB extension
CREATE EXTENSION IF NOT EXISTS timescaledb;

-- Bot performance metrics
CREATE TABLE bot_metrics (
  time TIMESTAMPTZ NOT NULL,
  bot_id UUID NOT NULL REFERENCES bots(id) ON DELETE CASCADE,

  -- Performance
  roi DECIMAL(10, 2),
  revenue DECIMAL(10, 2),
  sales_count INTEGER,
  click_count INTEGER,

  -- Status
  uptime_seconds INTEGER,
  is_active BOOLEAN
);

SELECT create_hypertable('bot_metrics', 'time');

CREATE INDEX idx_bot_metrics_bot ON bot_metrics(bot_id, time DESC);

-- User activity metrics
CREATE TABLE user_activity_metrics (
  time TIMESTAMPTZ NOT NULL,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  -- Activity
  logins INTEGER DEFAULT 0,
  page_views INTEGER DEFAULT 0,
  actions_taken INTEGER DEFAULT 0,

  -- Earnings
  commissions_earned DECIMAL(10, 2) DEFAULT 0,
  nxc_spent DECIMAL(10, 2) DEFAULT 0,

  -- Content
  content_generated INTEGER DEFAULT 0,
  posts_published INTEGER DEFAULT 0
);

SELECT create_hypertable('user_activity_metrics', 'time');

CREATE INDEX idx_activity_user ON user_activity_metrics(user_id, time DESC);

-- Leaderboard snapshots
CREATE TABLE leaderboard_snapshots (
  time TIMESTAMPTZ NOT NULL,
  timeframe VARCHAR(20) NOT NULL, -- daily, weekly, monthly

  -- Rankings (JSONB array of {user_id, rank, earnings, growth})
  rankings JSONB NOT NULL
);

SELECT create_hypertable('leaderboard_snapshots', 'time');

CREATE INDEX idx_leaderboard_timeframe ON leaderboard_snapshots(timeframe, time DESC);
```

---

## 2. Redis Caching Strategy

### 2.1 Cache Key Structure

```text
# User sessions
session:{user_id} -> User session data
session:token:{jwt_token} -> Session lookup by token

# User data
user:{user_id} -> Full user object
user:{user_id}:balance -> NXC balance (frequently accessed)
user:{user_id}:tier -> Current tier
user:{user_id}:rank -> Current rank

# Bot performance
bot:{bot_id}:metrics -> Current performance metrics
bot:{bot_id}:status -> Active/inactive status
user:{user_id}:bots -> List of user's bot IDs

# Leaderboard
leaderboard:global:weekly -> Top 100 weekly earners
leaderboard:global:monthly -> Top 100 monthly earners
leaderboard:tier:{tier}:weekly -> Tier-specific leaderboard

# Product data
product:{product_id} -> Product details
products:featured -> List of featured product IDs
products:category:{category} -> Products by category

# Tracking links
link:{short_code} -> Tracking link data
link:{short_code}:clicks -> Click counter

# Real-time counters
counter:global:active_users -> Current active users
counter:global:active_bots -> Current running bots
counter:sales:today -> Today's sale count

# Rate limiting
rate_limit:api:{user_id}:{endpoint} -> API rate limit counter
rate_limit:n8n:{workflow} -> n8n workflow rate limit

# Pub/Sub channels
user:{user_id} -> User-specific events
leaderboard:updates -> Leaderboard change events
bot:{bot_id} -> Bot-specific events
conversation:{conversation_id} -> Chat messages
```

### 2.2 Redis Operations (Reference Pattern)

_The following is an Elixir example; for Go, the same key strategy applies using `go-redis` or an equivalent client._

---

## 3. Security Architecture

### 3.1 Authentication Security

_Example below is in Elixir; in Go you would implement the same rules using packages such as `golang.org/x/crypto/argon2` and HTTP middleware._

---

### 3.2 API Security

_Example below is in Elixir; in Go the same concepts map to HTTP middleware wrapping handlers (rate limits, request signing, IP allowlists)._

---

### 3.3 End-to-End Encryption for Messaging

_Example below is in Elixir; in Go you would use `crypto/ed25519`, `crypto/ecdh`, and an AEAD cipher (e.g. `chacha20poly1305`) to implement the same key agreement and encryption scheme._

---

## 4. DevOps & Deployment

### 4.1 Docker Configuration

#### Dockerfile (Go API)

```dockerfile
# Build stage
FROM golang:1.22-alpine AS build

RUN apk add --no-cache build-base git

WORKDIR /app

ENV CGO_ENABLED=0 GOOS=linux GOARCH=amd64

COPY go.mod go.sum ./ 
RUN go mod download

COPY . .

RUN go build -o /app/bin/bitnexus-api ./cmd/bitnexus-api

# Runtime stage
FROM alpine:3.18

RUN addgroup -g 1000 bitnexus && \
    adduser -D -u 1000 -G bitnexus bitnexus

WORKDIR /app

COPY --from=build /app/bin/bitnexus-api /app/bitnexus-api

USER bitnexus

ENV HOME=/app

EXPOSE 4000

CMD ["/app/bitnexus-api"]
```

---

#### `docker-compose.yml`

```yaml
version: '3.8'

services:
  postgres:
    image: timescale/timescaledb:latest-pg15
    environment:
      POSTGRES_USER: bitnexus
      POSTGRES_PASSWORD: ${DB_PASSWORD}
      POSTGRES_DB: bitnexus_prod
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"
    healthcheck:
      test: ["CMD", "pg_isready", "-U", "bitnexus"]
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    command: redis-server --requirepass ${REDIS_PASSWORD}
    volumes:
      - redis_data:/data
    ports:
      - "6379:6379"
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 3s
      retries: 5

  api:
    build: .
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy
    environment:
      DATABASE_URL: postgres://bitnexus:${DB_PASSWORD}@postgres:5432/bitnexus_prod
      REDIS_URL: redis://:${REDIS_PASSWORD}@redis:6379/0
      SECRET_KEY_BASE: ${SECRET_KEY_BASE}
      APP_HOST: ${DOMAIN}
      PORT: 4000
    ports:
      - "4000:4000"
    restart: unless-stopped

  n8n:
    image: n8nio/n8n:latest
    environment:
      N8N_BASIC_AUTH_ACTIVE: "true"
      N8N_BASIC_AUTH_USER: ${N8N_USER}
      N8N_BASIC_AUTH_PASSWORD: ${N8N_PASSWORD}
      WEBHOOK_URL: https://${DOMAIN}/n8n/
      EXECUTIONS_DATA_PRUNE: "true"
      EXECUTIONS_DATA_MAX_AGE: 168 # 1 week
    volumes:
      - n8n_data:/home/node/.n8n
    ports:
      - "5678:5678"
    restart: unless-stopped

volumes:
  postgres_data:
  redis_data:
  n8n_data:
```

---

### 4.2 Kubernetes Deployment (Go API)

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: bitnexus-api
  labels:
    app: bitnexus
    component: api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: bitnexus
      component: api
  template:
    metadata:
      labels:
        app: bitnexus
        component: api
    spec:
      containers:
        - name: api
          image: bitnexus/api:latest
          ports:
            - containerPort: 4000
              name: http
          env:
            - name: DATABASE_URL
              valueFrom:
                secretKeyRef:
                  name: bitnexus-secrets
                  key: database-url
            - name: REDIS_URL
              valueFrom:
                secretKeyRef:
                  name: bitnexus-secrets
                  key: redis-url
            - name: APP_HOST
              valueFrom:
                secretKeyRef:
                  name: bitnexus-secrets
                  key: app-host
            - name: POD_IP
              valueFrom:
                fieldRef:
                  fieldPath: status.podIP
```

---

## Next Steps

- Wire these schemas into Ecto migrations.  
- Implement infra-as-code (Terraform or similar) for PostgreSQL, Redis, n8n, and Kubernetes resources.  
- Add monitoring/observability (DataDog/New Relic/ELK, Prometheus/Grafana) using the metrics tables and Phoenix telemetry.


