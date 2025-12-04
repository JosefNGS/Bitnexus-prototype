# Technical Stack - BitNexus Command Center

## Context

Project-specific tech stack for BitNexus Command Center - An AI-powered affiliate marketing operating system with multi-product integration, network management, and automated workflows.

## Architecture Overview

BitNexus Command Center is built on a modern, highly concurrent architecture leveraging Go's lightweight goroutines and channels for scalable, fault-tolerant services. The stack combines:

- Go for core backend services and real-time APIs
- n8n for visual workflow automation and integrations
- PostgreSQL for relational data with TimescaleDB for time-series
- Redis for caching and real-time state management
- Modern AI APIs for content generation capabilities

**Architecture Priorities**

- ✅ Massive concurrency (hundreds of thousands of lightweight goroutines)
- ✅ Fault tolerance (supervised worker processes & health checks)
- ✅ Real-time capabilities (WebSockets & event streams)
- ✅ Developer productivity (Go's simplicity & tooling)
- ✅ Business agility (n8n visual workflows)

## Technology Stack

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

## Frontend Framework

- **Framework**: React 18.2+ (or Phoenix LiveView)
- **Language**: TypeScript 5.3+ (if React)
- **Build Tool**: Vite 5.0+ (if React)
- **CSS Framework**: TailwindCSS 3.4+
- **Design System**: Nexus OS (Cyber-Wealth / Future-Industrial theme)

## Backend Architecture

### Go Application Structure

```
bitnexus-go/
├── cmd/
│   └── api/              # Main API server entry point
├── internal/
│   ├── api/              # HTTP handlers & routes
│   ├── domain/           # Business logic (users, products, alliances, etc.)
│   ├── services/         # Service layer (auth, content, tracking)
│   ├── workers/          # Background job workers
│   ├── websocket/        # WebSocket hub & handlers
│   └── storage/          # Database & cache abstractions
├── pkg/
│   ├── auth/             # Authentication & authorization
│   ├── n8n/              # n8n integration client
│   └── ai/               # AI API clients (OpenAI, Anthropic)
└── go.mod
```

### Concurrency & Real-time Architecture

**Goroutine-Based Workers**

- Each active bot/product runs as a dedicated goroutine with supervisor-like managers
- Redis-backed job queues and worker pools for background processing
- Health checks and automatic recovery for fault tolerance

**WebSocket Hubs**

- Gorilla WebSocket for dashboard, leaderboard, messaging, and notifications
- Channel-based pub/sub for real-time updates
- Presence tracking for online users and active sessions

**Message Flows**

- Dashboard updates: Real-time KPI updates via WebSocket
- Leaderboard updates: Live rank changes and event feeds
- Messaging: Real-time chat with typing indicators and read receipts
- Notifications: Push notifications for important events

## n8n Automation Workflows

### Communication Patterns

**BitNexus API (Go) → n8n (Trigger)**
```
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
```
n8n Workflow Node → HTTP Request → BitNexus API /webhooks/* endpoint
     ↓
BitNexus API verifies signature
     ↓
Process result & update state
     ↓
Broadcast to WebSocket channels if needed
```

### Workflow Types

- **Social Media Post Scheduler**: Schedule and post content to multiple platforms
- **AI Content Generation**: Generate scripts, captions, thumbnails via AI APIs
- **Email Marketing Automation**: Automated email sequences and follow-ups
- **Commission Processing**: Calculate and process affiliate commissions
- **Lifecycle Campaigns**: Onboarding, retention, and re-engagement workflows
- **Contact Syncing**: Sync contacts from multiple sources (social, email, CRM)

## Database Architecture

### PostgreSQL Schema Design

**Core Tables**

- `users`: User accounts, profiles, gamification (rank, tier, NXC balance)
- `products`: Marketplace products with performance grades (S-F)
- `affiliate_links`: Generated affiliate links with tracking
- `clicks`: Click tracking with attribution
- `conversions`: Conversion tracking with commission data
- `alliances`: Network structure and team hierarchies
- `messages`: Secure messaging (1:1, team channels)
- `courses`: Academy courses, modules, lessons
- `leaderboard_entries`: Arena leaderboard data

### TimescaleDB Extensions

- Time-series tables for metrics and analytics
- Continuous aggregates for performance dashboards
- Retention policies for data management

### Redis Usage

- Session storage and management
- Real-time state caching (presence, active sessions)
- Job queue backend for background workers
- Rate limiting and throttling

## Security Architecture

### Authentication & Authorization

- **JWT Tokens**: Stateless authentication with refresh tokens
- **OAuth Providers**: Google, Facebook, Twitter (for social platform connections)
- **RBAC**: Role-based access control (Admin, Team Leader, Affiliate Marketer)
- **Multi-Tenant**: Tenant-based data isolation

### Security Measures

- **HTTPS**: Enforced via load balancer SSL termination
- **CORS**: Configured for API access
- **Input Validation**: All user inputs validated and sanitized
- **SQL Injection Prevention**: Parameterized queries, ORM usage
- **XSS Prevention**: Content Security Policy, input sanitization
- **Rate Limiting**: Redis-based rate limiting for API endpoints
- **Encryption**: TLS for transport, encryption at rest for sensitive data

## Deployment & Infrastructure

### Infrastructure

- **Load Balancer**: AWS ALB with SSL termination and WAF
- **Compute**: AWS ECS/EKS for containerized Go applications
- **Database**: AWS RDS PostgreSQL with TimescaleDB extension
- **Cache**: AWS ElastiCache Redis
- **Storage**: AWS S3 for media and assets
- **CDN**: CloudFront for global content delivery
- **Monitoring**: DataDog/New Relic/ELK for logging and metrics

### CI/CD

- **Version Control**: GitHub
- **CI/CD Pipeline**: GitHub Actions or similar
- **Deployment**: Automated deployments to staging and production
- **Environment Management**: Separate environments for dev, staging, production

## Development Tools

- **Package Manager**: Go modules
- **Linting**: golangci-lint
- **Formatting**: gofmt
- **Testing**: Go testing framework, testify for assertions
- **Documentation**: Go doc comments, Markdown docs

## API Integration

- **Backend API**: Go REST APIs with JSON responses
- **WebSocket**: Gorilla WebSocket for real-time features
- **Multi-Product APIs**: Integration with various affiliate product APIs
- **Social Media APIs**: Twitter, Instagram, TikTok, Facebook, LinkedIn, YouTube
- **AI APIs**: OpenAI, Anthropic for content generation
- **Payment APIs**: Stripe, PayPal for subscription and payments

## Documentation

- **Format**: Markdown (.md)
- **Location**: `/docs` directory for general docs, `.agent-os/` for Agent OS structure
- **Structure**: Feature-based documentation with Agent OS product docs

## Testing

- **Unit Testing**: Go testing framework
- **Integration Testing**: Test containers for database and Redis
- **E2E Testing**: Planned (Playwright or similar)
- **Test Coverage**: Target 80%+ coverage for critical paths

## Version Control

- **Repository**: GitHub
- **Branching**: main branch with feature branches
- **Commit Style**: Conventional commits (recommended)
- **CI/CD**: Automated testing and deployment

## Environment Configuration

- **Development**: `GO_ENV=development`
- **Production**: `GO_ENV=production`
- **Config Files**: Environment-specific settings via environment variables
- **Secrets**: AWS Secrets Manager or similar (never in code)

## Monitoring & Logging

- **Logging**: Structured logging with log levels
- **Error Tracking**: Sentry or similar for error monitoring
- **Performance**: APM tools for performance monitoring
- **Metrics**: Prometheus metrics with Grafana dashboards
