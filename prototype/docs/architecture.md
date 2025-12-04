# Prototype Architecture

## Overview

The BitNexus prototype is a **standalone React Single Page Application (SPA)** that communicates with the Elixir/Phoenix backend exclusively through APIs. It is built with a mobile-first approach and follows modern React patterns.

## Architecture Principles

### 1. Separation of Concerns
- **Frontend Only**: The prototype contains no backend code
- **API Communication**: All data operations go through REST APIs or WebSockets
- **Independent Deployment**: Can be deployed separately from backend (Netlify)

### 2. Component-Based Architecture
- **Pages**: Route-level components (`/src/react-app/pages/`)
- **Components**: Reusable UI components (`/src/react-app/components/`)
- **Services**: API clients and business logic (`/src/react-app/services/`)

### 3. State Management
- **Local State**: `useState` for component-specific state
- **Global State**: React Context API for auth, theme, user data
- **Server State**: Fetch on mount, or use service layer for API calls

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    React Prototype                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   Pages      │  │  Components  │  │   Services   │ │
│  │  (Routes)    │  │  (Reusable)  │  │  (API/Logic) │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
│         │                  │                  │         │
│         └──────────────────┼──────────────────┘         │
│                            │                            │
│                    ┌───────▼────────┐                   │
│                    │  React Router  │                   │
│                    │  Context API   │                   │
│                    └───────┬────────┘                   │
└────────────────────────────┼────────────────────────────┘
                             │
                    ┌────────▼────────┐
                    │  REST API /     │
                    │  WebSocket      │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │ Elixir/Phoenix  │
                    │    Backend      │
                    └─────────────────┘
```

## Application Flow

### 1. Entry Point
```
index.html
  └── main.tsx
      └── App.tsx
          └── AuthProvider
              └── Router
                  └── AppRoutes
                      └── ProtectedRoute / Pages
```

### 2. Authentication Flow
1. User visits `/login`
2. OAuth redirect or email/password login
3. Auth callback at `/auth/callback`
4. Token stored in localStorage
5. User context provided via `AuthProvider`
6. Protected routes check auth status

### 3. Page Rendering Flow
1. Route matches in `App.tsx`
2. `ProtectedRoute` checks authentication
3. Page component renders
4. Page fetches data via services
5. Components render with data
6. User interactions trigger API calls

## Folder Structure

```
prototype/
├── src/
│   ├── App.tsx              # Main app, routing, auth provider
│   ├── main.tsx            # React entry point
│   ├── index.css           # Global styles
│   └── react-app/
│       ├── pages/          # Route-level page components
│       ├── components/     # Reusable UI components
│       └── services/       # API clients, auth, utilities
├── public/                 # Static assets
├── docs/                   # Documentation (this folder)
├── netlify.toml            # Netlify deployment config
├── vite.config.ts          # Vite build configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── package.json            # Dependencies and scripts
```

## Key Design Patterns

### 1. Container/Presentational Pattern
- **Pages** act as containers (data fetching, state management)
- **Components** are presentational (display, user interaction)

### 2. Service Layer Pattern
- API calls abstracted into service modules
- Services handle error handling, data transformation
- Easy to swap mock data for real API calls

### 3. Context Pattern
- `AuthProvider` wraps app, provides auth state
- `useAuth` hook for accessing auth context
- Prevents prop drilling

### 4. Protected Route Pattern
- `ProtectedRoute` component wraps protected pages
- Checks auth status before rendering
- Redirects to login if not authenticated

## Data Flow

### Reading Data
```
User Action → Page Component → Service Function → API Call → Backend
                                                              ↓
User Sees Data ← Component Renders ← State Update ← Response
```

### Writing Data
```
User Action → Form Submit → Service Function → API Call → Backend
                                                              ↓
UI Feedback ← State Update ← Response Handling ← Response
```

## Routing Architecture

### Route Structure
- **Public Routes**: `/login`, `/auth/callback`
- **Protected Routes**: All other routes wrapped in `ProtectedRoute`
- **Nested Routes**: Main layout wraps all protected routes

### Route Configuration
```tsx
<Route path="/" element={<MainLayout />}>
  <Route index element={<GlobalArenaPage />} />
  <Route path="dashboard" element={<DashboardPage />} />
  <Route path="creator" element={<CreatorCommandPage />} />
  // ... more routes
</Route>
```

## Build & Deployment Architecture

### Development
- **Vite Dev Server**: Hot module replacement, fast refresh
- **TypeScript**: Type checking in real-time
- **Tailwind**: JIT compilation for styles

### Production
- **Vite Build**: Optimized bundle with code splitting
- **Netlify**: Static hosting with SPA routing
- **CDN**: Global content delivery

## Security Considerations

### Client-Side Security
- **No Secrets**: API keys only in environment variables
- **Token Storage**: JWT tokens in localStorage (consider httpOnly cookies for production)
- **XSS Protection**: React escapes content by default
- **CORS**: Backend must allow prototype domain

### API Security
- **HTTPS Only**: All API calls over HTTPS
- **Token Authentication**: Bearer tokens in Authorization header
- **CSRF Protection**: State parameter in OAuth flow

## Performance Optimizations

### Code Splitting
- Route-based code splitting (React.lazy when needed)
- Component lazy loading for heavy components

### Asset Optimization
- Image optimization (WebP format)
- Font subsetting
- CSS purging (Tailwind)

### Caching Strategy
- Static assets cached long-term
- API responses cached appropriately
- Service worker for offline support (future)

## Future Architecture Considerations

### State Management
- Consider Zustand or Redux Toolkit if Context API becomes insufficient
- React Query for server state management

### Real-Time Features
- Phoenix Channels via WebSocket client
- Presence tracking for online users
- Live updates for leaderboards, Arena

### Testing Architecture
- Unit tests for components (Vitest)
- Integration tests for pages
- E2E tests for critical flows (Playwright)

---

**Related Documentation**:
- [Folder Structure](./folder-structure.md)
- [Component Guide](./component-guide.md)
- [State Management](./state-management.md)
- [API Integration](./api-integration.md)

---

**Last Updated**: December 4, 2025

