## BitNexus Command Center – Technical Stack Specification

### Part 1: Architecture Overview & Core Services

**Version**: 1.1  
**Date**: December 2025  
**Architecture**: Go API + n8n Automation

---

### Executive Summary

BitNexus Command Center is built on a modern, highly concurrent architecture leveraging Go’s lightweight goroutines and channels for scalable, fault-tolerant services. The stack combines:

- Go for core backend services and real-time APIs  
- n8n for visual workflow automation and integrations  
- PostgreSQL for relational data with TimescaleDB for time-series  
- Redis for caching and real-time state management  
- Modern AI APIs for content generation capabilities

**Architecture Priorities**

- ✅ Massive concurrency (hundreds of thousands of lightweight goroutines)  
- ✅ Fault tolerance (supervised worker processes & health checks)  
- ✅ Real-time capabilities (WebSockets & event streams)  
- ✅ Developer productivity (Go’s simplicity & tooling)  
- ✅ Business agility (n8n visual workflows)

---

### Technology Stack Overview

| Layer        | Technology         | Version | Purpose                               |
|-------------|--------------------|---------|---------------------------------------|
| Backend     | Go                 | 1.22+   | Core business logic & services        |
| HTTP/API    | Fiber / Chi        | Latest  | REST/JSON & internal APIs             |
| Real-time   | Gorilla WebSocket  | Latest  | WebSocket connections                 |
| Automation  | n8n                | Latest  | Workflow orchestration                |
| Database    | PostgreSQL         | 15+     | Primary data store                    |
| Time-Series | TimescaleDB        | -       | Analytics & metrics extension         |
| Cache       | Redis              | 7+      | Session & performance cache           |
| Queue       | Redis + Go workers | -       | Background job processing             |
| Search      | Meilisearch        | Latest  | Fast product/user search              |
| Storage     | AWS S3             | -       | Media & asset storage                 |
| CDN         | CloudFront         | -       | Global content delivery               |
| AI/ML       | OpenAI, Anthropic  | Latest  | Content generation                    |

---

### High-Level System Architecture

```text
┌─────────────────────────────────────────────────────────────────┐
│                     Mobile/Web Clients                          │
│              (iOS, Android, Progressive Web App)                │
└────────────────────────┬────────────────────────────────────────┘
                         │ HTTPS/WSS
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                   Load Balancer (AWS ALB)                       │
│                    SSL Termination + WAF                        │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│              Go API Application Cluster (ECS/EKS)               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐        │
│  │ Node 1   │  │ Node 2   │  │ Node 3   │  │ Node N   │        │
│  │ bitnexus │  │ bitnexus │  │ bitnexus │  │ bitnexus │        │
│  │ API      │  │ API      │  │ API      │  │ API      │        │
│  │ WS/Jobs  │  │ WS/Jobs  │  │ WS/Jobs  │  │ WS/Jobs  │        │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘        │
└────────┬────────────┬─────────────┬────────────┬────────────────┘
         │            │             │            │
         ▼            ▼             ▼            ▼
    ┌────────┐  ┌────────┐   ┌──────────┐  ┌─────────┐
    │Postgres│  │ Redis  │   │   n8n    │  │   S3    │
    │   +    │  │ Cluster│   │Workflows │  │ Storage │
    │TimeScal│  │        │   │          │  │         │
    └────────┘  └────────┘   └──────────┘  └─────────┘
         │            │             │
         │            │             ▼
         │            │      ┌──────────────┐
         │            │      │External APIs │
         │            │      │ (AI, Social, │
         │            │      │  Payments)   │
         │            │      └──────────────┘
         │            │
         └────────────┴──────────────────────────┐
                                                  │
                      ┌───────────────────────────▼──┐
                      │   Monitoring & Logging       │
                      │ (DataDog/New Relic/ELK)      │
                      └──────────────────────────────┘
```

---

### Go Application Structure

> **Note**: This supersedes the earlier Elixir/Phoenix umbrella layout. The functional domains (auth, users, bots, marketplace, AI, alliance, messaging, payments, analytics, notifications) are preserved, but implemented in Go.

```text
bitnexus/
├── cmd/
│   └── bitnexus-api/          # Main API binary (entrypoint)
│       └── main.go
│
├── internal/
│   ├── http/                  # HTTP server, routing, middleware, WS hub
│   │   ├── router.go
│   │   ├── middleware.go
│   │   ├── handlers/
│   │   │   ├── auth.go
│   │   │   ├── users.go
│   │   │   ├── bots.go
│   │   │   ├── marketplace.go
│   │   │   ├── alliance.go
│   │   │   ├── analytics.go
│   │   │   └── webhooks.go
│   │   └── websocket/
│   │       ├── hub.go         # Hub for dashboard/leaderboard/messaging
│   │       └── client.go
│   │
│   ├── auth/                  # Authentication & authorization
│   │   ├── jwt.go
│   │   ├── passwords.go
│   │   ├── permissions.go
│   │   └── sessions.go
│   │
│   ├── users/                 # User profiles, rankings, tiers
│   │   ├── repository.go
│   │   ├── service.go
│   │   └── leaderboard.go
│   │
│   ├── bots/                  # Bot management & performance
│   │   ├── manager.go         # Goroutine-based supervisor
│   │   ├── worker.go          # Per-bot worker
│   │   └── metrics.go
│   │
│   ├── marketplace/           # Product listings & transactions
│   │   ├── repository.go
│   │   ├── service.go
│   │   └── grading.go
│   │
│   ├── ai/                    # NexusAI orchestration
│   │   ├── provider_openai.go
│   │   ├── provider_anthropic.go
│   │   ├── templates.go
│   │   └── quality.go
│   │
│   ├── alliance/              # MLM structure, downlines
│   │   ├── tree.go
│   │   ├── referrals.go
│   │   └── compensation.go
│   │
│   ├── messaging/             # E2E comms (paired with client-side crypto)
│   │   ├── conversations.go
│   │   ├── messages.go
│   │   └── crypto.go
│   │
│   ├── payments/              # NXC token & commissions
│   │   ├── wallet.go
│   │   ├── commissions.go
│   │   └── payouts.go
│   │
│   ├── analytics/             # Metrics & ROI calculations
│   │   ├── dashboards.go
│   │   └── leaderboard.go
│   │
│   ├── notifications/         # Real-time alerts & push
│   │   └── service.go
│   │
│   ├── db/                    # DB access (pgx/sqlc)
│   │   ├── pgx.go
│   │   └── migrations/
│   │
│   ├── cache/                 # Redis caching & rate limiting
│   │   └── redis.go
│   │
│   └── jobs/                  # Background workers (Redis-backed)
│       ├── dispatcher.go
│       └── workers/
│           ├── commissions.go
│           ├── ai_generation.go
│           ├── reports.go
│           └── healthcheck.go
│
├── pkg/                       # Shared libraries (optional)
├── configs/                   # App configuration
├── scripts/                   # Dev / ops scripts
└── Makefile
```

---

### Core Responsibilities (Go Services)

- **HTTP/API Layer (`internal/http`)**
  - Exposes REST/JSON endpoints for all modules.
  - Manages WebSocket connections for dashboard, Arena, Secure Comms, and notifications.
  - Applies auth, rate limiting, logging, and tracing middleware.

- **Domain Packages (`internal/auth`, `internal/users`, `internal/bots`, etc.)**
  - Encapsulate business logic per domain.
  - Are framework-agnostic and called from handlers and background jobs.

- **Background Jobs (`internal/jobs`)**
  - Redis-backed workers handling commission distribution, AI generation triggers, leaderboard recalculations, and health checks.
  - Coordinate with n8n workflows via HTTP webhooks and callbacks.

- **Data & Cache Layers (`internal/db`, `internal/cache`)**
  - PostgreSQL/TimescaleDB access via `pgx` / `sqlc`.
  - Redis-based caching, counters, pub/sub, and rate limiting.

---

### Next Steps

Continue to Part 2 for:

- Detailed concurrency and worker patterns (reference Elixir/OTP patterns, mirrored in Go with goroutines and worker pools)  
- Real-time architecture (WebSockets & presence)  
- Authentication & authorization flows  
- Background job processing patterns

Continue to Part 3 for:

- Complete n8n workflow specifications  
- AI content generation pipelines  
- Marketing automation workflows  
- Commission processing flows

Continue to Part 4 for:

- Database schema design  
- Performance optimization strategies  
- Deployment & DevOps configuration  
- Monitoring & observability setup

