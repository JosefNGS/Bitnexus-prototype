# Folder Structure

## Overview

This document describes the complete folder structure of the BitNexus prototype application.

## Root Directory

```
prototype/
├── docs/                   # Documentation (this folder)
├── public/                 # Static assets (images, favicons)
├── src/                    # Source code
├── .gitignore             # Git ignore rules
├── .nvmrc                 # Node version specification
├── index.html             # HTML entry point
├── netlify.toml           # Netlify deployment configuration
├── package.json           # Dependencies and npm scripts
├── postcss.config.js      # PostCSS configuration
├── README.md              # Project readme
├── RULES.md               # Development rules
├── tailwind.config.js     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
├── tsconfig.node.json     # TypeScript config for Node scripts
└── vite.config.ts         # Vite build tool configuration
```

## Source Directory (`src/`)

### Main Files

```
src/
├── App.tsx                 # Main application component
│                          # - Sets up routing
│                          # - Wraps app in AuthProvider
│                          # - Defines all routes
│
├── main.tsx               # React entry point
│                          # - Renders App component
│                          # - Imports global styles
│
└── index.css              # Global CSS styles
                          # - Tailwind directives
                          # - Custom CSS variables
                          # - Base styles
```

### React App Directory (`src/react-app/`)

```
src/react-app/
├── components/            # Reusable UI components
│   ├── MainLayout.tsx     # Main layout wrapper
│   └── SystemHelpModal.tsx # Help modal component
│
├── pages/                 # Route-level page components
│   ├── Academy.tsx
│   ├── AffiliateManager.tsx
│   ├── Alliance.tsx
│   ├── AllianceForum.tsx
│   ├── AuthCallback.tsx
│   ├── CreatorCommand.tsx
│   ├── Dashboard.tsx
│   ├── Friends.tsx
│   ├── GlobalArena.tsx
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Marketplace.tsx
│   ├── Profile.tsx
│   ├── SecureComms.tsx
│   └── UserProfile.tsx
│
└── services/              # API clients and business logic
    └── auth.tsx           # Authentication service
                          # - AuthProvider context
                          # - useAuth hook
                          # - Login/logout functions
```

## Component Organization

### Pages (`src/react-app/pages/`)

Each page component:
- Represents a route in the application
- Handles data fetching for that route
- Manages local state for the page
- Renders page-specific UI

**Naming Convention**: `[PageName].tsx` (PascalCase)

**Example Structure**:
```tsx
export default function PageName() {
  // 1. State declarations
  // 2. Hooks (useAuth, useNavigate, etc.)
  // 3. Event handlers
  // 4. Effects (data fetching)
  // 5. Render
  return (
    <div className="p-4 pb-24 space-y-6">
      {/* Page content */}
    </div>
  );
}
```

### Components (`src/react-app/components/`)

Reusable UI components that can be used across multiple pages.

**Naming Convention**: `[ComponentName].tsx` (PascalCase)

**Examples**:
- `MainLayout.tsx` - Layout wrapper with navigation
- `SystemHelpModal.tsx` - Help modal dialog
- `MetricCard.tsx` - Reusable metric display card (future)
- `Button.tsx` - Custom button component (future)

### Services (`src/react-app/services/`)

Service modules handle:
- API communication
- Business logic
- Data transformation
- Error handling

**Naming Convention**: `[service-name].tsx` or `[service-name].ts` (kebab-case)

**Current Services**:
- `auth.tsx` - Authentication context and functions

**Future Services** (examples):
- `api.ts` - Base API client configuration
- `products.ts` - Product/Marketplace API calls
- `alliance.ts` - Alliance/Team API calls
- `analytics.ts` - Analytics data fetching
- `websocket.ts` - WebSocket connection management

## Configuration Files

### `vite.config.ts`
- Vite build configuration
- Path aliases (`@/` → `./src/`)
- Plugin configuration
- Build optimizations

### `tsconfig.json`
- TypeScript compiler options
- Path mapping for imports
- Strict type checking
- JSX configuration

### `tailwind.config.js`
- Tailwind CSS theme configuration
- Custom colors (Nexus OS palette)
- Custom fonts
- Plugin configuration

### `netlify.toml`
- Netlify deployment settings
- Build commands
- Redirect rules (SPA routing)
- Security headers
- Caching headers

### `package.json`
- Dependencies and dev dependencies
- npm scripts (dev, build, preview, lint)
- Project metadata

## Public Directory (`public/`)

Static assets served directly:
- `favicon.ico` - Site favicon
- `robots.txt` - Search engine rules
- `_redirects` - Netlify redirects (alternative to netlify.toml)
- Images, fonts, etc.

## Documentation Directory (`docs/`)

All prototype-specific documentation:
- `index.md` - Documentation index (complete list of all documentation)
- `architecture.md` - System architecture, design patterns, and technical decisions
- `folder-structure.md` - This file (project structure and organization)
- `component-guide.md` - Component patterns, structure, and best practices
- `development-guide.md` - Setup, workflow, and development practices
- `state-management.md` - State management patterns and Context API usage
- `styling-guide.md` - Design system, Tailwind usage, and Nexus OS styling
- `api-integration.md` - Backend API communication patterns and contracts
- `api-integrations.md` - External API integrations (multi-product, multi-platform, social media, etc.)
- `deployment-guide.md` - Netlify deployment and production setup
- `development-server.md` - Self-hosting server with mock APIs for testing
- `n8n-integrations.md` - n8n workflow automation integration guide
- `educational-guide.md` - Educational mission, content structure, and onboarding flows
- `academy-system.md` - Academy features, Zoom meetings, courses, and learning content
- `multi-tenant.md` - Multi-tenant support, tenant management, user profiles, and roles
- `desktop-interface.md` - Desktop-specific layouts and interactions
- `alliance-system.md` - Product-focused groups with team leaders, member management, forums, and metrics
- `forum-system.md` - Fully functional forum with threads, replies, tags, search, and alliance integration
- `permissions-system.md` - Role-based access control with granular permissions for all features
- `product-scraping.md` - Automated product information scraping and grading system
- `affiliate-links.md` - **CRITICAL**: Complete affiliate link generation, tracking, and analytics system
- `user-profiles.md` - Comprehensive user profiles with contact info, addresses, payment methods, and preferences
- `potential-repos.md` - GitHub repositories and libraries for forum, chat, and alliance features
- `build-plan.md` - Comprehensive production build plan with all phases and requirements

**Note**: For a complete categorized list with descriptions, see `index.md`.

## Path Aliases

The project uses path aliases for cleaner imports:

```typescript
// Instead of:
import Component from '../../../components/Component'

// Use:
import Component from '@/react-app/components/Component'
```

**Alias Configuration**:
- `@/` → `./src/`
- Configured in `vite.config.ts` and `tsconfig.json`

## File Naming Conventions

### TypeScript/React Files
- **Components**: `PascalCase.tsx` (e.g., `Dashboard.tsx`)
- **Utilities**: `camelCase.ts` (e.g., `apiClient.ts`)
- **Types**: `camelCase.ts` or `types.ts` (e.g., `userTypes.ts`)

### Configuration Files
- **kebab-case**: `vite.config.ts`, `tailwind.config.js`
- **dotfiles**: `.gitignore`, `.nvmrc`

### Documentation
- **kebab-case**: `api-integration.md`, `component-guide.md`

## Import Organization

Organize imports in this order:

```typescript
// 1. React and React-related
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';

// 2. Third-party libraries
import { Sparkles, Copy } from 'lucide-react';

// 3. Local components (using path aliases)
import MainLayout from '@/react-app/components/MainLayout';
import SystemHelpModal from '@/react-app/components/SystemHelpModal';

// 4. Local services/utilities
import { useAuth } from '@/react-app/services/auth';

// 5. Types (if separate)
import type { User } from '@/react-app/types/user';
```

## Future Structure Considerations

### When Adding New Features

**New Page**:
1. Create file in `src/react-app/pages/[PageName].tsx`
2. Add route in `src/App.tsx`
3. Update navigation if needed

**New Component**:
1. Create file in `src/react-app/components/[ComponentName].tsx`
2. Export component
3. Import where needed

**New Service**:
1. Create file in `src/react-app/services/[service-name].ts`
2. Export functions/types
3. Import in pages/components that need it

**New Hook**:
1. Create `src/react-app/hooks/use[HookName].ts`
2. Export hook
3. Use in components

### Potential Future Folders

```
src/react-app/
├── hooks/                 # Custom React hooks
├── types/                 # TypeScript type definitions
├── utils/                 # Utility functions
├── constants/             # Constants and configuration
└── contexts/              # Additional React contexts
```

---

**Related Documentation**:
- [Architecture](./architecture.md)
- [Component Guide](./component-guide.md)
- [Development Guide](./development-guide.md)

---

**Last Updated**: December 4, 2025

