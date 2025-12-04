# Technical Stack - BitNexus Prototype

## Context

Project-specific tech stack for BitNexus Command Center Prototype - An AI-powered affiliate marketing operating system with multi-product integration, alliance management, and automated workflows.

## Frontend Framework
- **Framework**: React 18.2+
- **Language**: TypeScript 5.3+
- **Build Tool**: Vite 5.0+
- **CSS Framework**: TailwindCSS 3.4+
- **CSS Typography**: @tailwindcss/typography 0.5.10+
- **Styling**: PostCSS 8.4+ with Autoprefixer

## Backend & Serverless
- **Hosting Platform**: Netlify
- **Serverless Functions**: Netlify Functions (Node.js 18+)
- **Workflow Automation**: n8n (triggered via Netlify Functions)
- **API Integration**: REST APIs for multi-product and multi-platform metrics
- **WebSocket**: Phoenix Channels for real-time updates

## Development Server
- **Local Server**: Express.js (Node.js 18+)
- **Purpose**: Mock APIs for local testing and development
- **Location**: `prototype/server/`
- **Port**: 3001

## UI Components & Libraries
- **Markdown Rendering**: react-markdown 9.0+
- **Routing**: React Router v6
- **State Management**: React Context API
- **Icons**: SVG-based custom icons
- **Theme**: Dark theme with Cyber-Wealth aesthetic (Nexus OS design system)
- **Responsive**: Mobile-first responsive design

## Data Storage
- **Primary Database**: PostgreSQL + TimescaleDB (via Elixir backend)
- **Local Storage**: Browser localStorage for session management
- **Cache**: Redis (via Elixir backend)
- **File Storage**: S3 + CloudFront (via Elixir backend)

## API Integration
- **Backend API**: Elixir/Phoenix REST APIs
- **WebSocket**: Phoenix Channels for real-time features
- **Multi-Product APIs**: Integration with various affiliate product APIs
- **Social Media APIs**: Twitter, Instagram, TikTok, Facebook, LinkedIn, YouTube
- **Contact Sync APIs**: Google Contacts, Outlook, CRM systems
- **Calendar APIs**: Google Calendar, Outlook Calendar
- **Email APIs**: SendGrid, Mailgun, or similar

## Automation & Workflows
- **n8n Integration**: Trigger workflows via Netlify Functions
- **Workflow Types**:
  - Social media content generation
  - Email composition with video embedding
  - Automated outreach and follow-ups
  - Affiliate link generation
  - Contact syncing
  - Event invitations
- **Trigger Methods**: Frontend button clicks → Netlify Functions → n8n webhooks

## Authentication & Authorization
- **Authentication**: JWT tokens
- **OAuth Providers**: Google, Facebook, Twitter (for social platform connections)
- **Multi-Tenant**: Tenant-based data isolation
- **User Roles**: Team Leader, Affiliate Marketer, Network Builder, Admin

## Deployment
- **Primary Platform**: Netlify
- **Build Command**: `npm run build`
- **Publish Directory**: `dist`
- **Functions Directory**: `netlify/functions/`
- **Environment Variables**: Netlify dashboard configuration
- **CI/CD**: Netlify automatic deployments from Git

## Development Tools
- **Package Manager**: npm
- **Node Version**: 18 LTS+
- **Linting**: ESLint 9+ with TypeScript support
- **Formatting**: Prettier 3.6+
- **Type Checking**: TypeScript compiler (tsc)
- **Git Hooks**: Husky 9.1+ with lint-staged 16.2+ (if configured)

## Code Quality
- **ESLint Plugins**:
  - @typescript-eslint/eslint-plugin 8.45+
  - eslint-plugin-react 7.37+
  - eslint-plugin-react-hooks 6.1+
  - eslint-plugin-jsx-a11y 6.10+
  - eslint-plugin-security 3.0+
  - eslint-plugin-prettier 5.5+
- **Pre-commit Hooks**: Automatic linting and formatting (if configured)

## Platform Support
- **Operating Systems**: Windows 10+, macOS 10.15+, Linux (Ubuntu 20.04+)
- **Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile**: iOS Safari, Chrome Mobile, Samsung Internet

## Security
- **API Keys**: Environment variables (never in frontend code)
- **HTTPS**: Enforced via Netlify SSL
- **CORS**: Configured for API access
- **Content Security**: Error boundaries and input validation
- **Multi-Tenant Isolation**: Tenant-based data separation

## Documentation
- **Format**: Markdown (.md)
- **Location**: `/prototype/docs` directory
- **Structure**: Feature-based documentation
- **Agent OS**: `.agent-os/` directory for Agent OS documentation

## Testing
- **Framework**: Planned (Jest/Vitest)
- **E2E Testing**: Planned (Playwright)
- **Test Coverage**: Planned

## Version Control
- **Repository**: GitHub
- **Branching**: main branch
- **Commit Style**: Conventional commits (recommended)
- **CI/CD**: Netlify automatic deployments

## Environment Configuration
- **Development**: `NODE_ENV=development`
- **Production**: `NODE_ENV=production`
- **Config Files**: Environment-specific settings
- **Secrets**: Netlify environment variables (gitignored locally)

## Build System
- **Frontend Build**: Vite with TypeScript
- **Output**: `dist/` directory
- **Assets**: Optimized and bundled
- **Functions**: `netlify/functions/` directory

## Monitoring & Logging
- **Logging**: Console logging with debug mode
- **Error Tracking**: Error boundaries in React
- **Performance**: Vite build analytics
- **Netlify Analytics**: Built-in Netlify analytics

## Folder Structure
```
prototype/
├── .agent-os/              # Agent OS documentation
│   └── product/            # Product mission, tech stack, roadmap
├── netlify/                 # Netlify-specific files
│   └── functions/           # Netlify Functions (serverless)
├── server/                  # Development server (mock APIs)
├── src/                     # React/TypeScript source
├── docs/                    # Prototype documentation
├── netlify.toml             # Netlify configuration
└── package.json             # Dependencies
```



