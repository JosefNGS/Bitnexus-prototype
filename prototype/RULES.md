# BitNexus Prototype – Development Rules

**Version**: 1.1  
**Framework**: React + TypeScript + Vite + Tailwind CSS  
**Design Philosophy**: Mobile-First, Cyber-Wealth Aesthetic  
**Primary Purpose**: Educational Guide & Onboarding Platform

This document defines the rules and guidelines for building the BitNexus Command Center prototype as a React application.

## Prototype Purpose & Vision

### First Deployment Purpose
The **first deployment** of the prototype serves as a **comprehensive guide and educational platform** for users to learn:
- How to use the BitNexus system and its tools
- Different methods and strategies to generate passive income
- Step-by-step workflows to become economically free
- Best practices for affiliate marketing, network building, and content creation

### Future Applications
- **Multiple applications will follow**: The prototype is the foundation for a suite of applications
- **Each application** will build upon the knowledge and workflows established in the prototype
- **Critical focus**: Teaching users the fundamentals of passive income generation and economic freedom

### Educational Mission
- **Empower users**: Provide clear, actionable guidance on generating passive income
- **Tool education**: Explain each tool, its purpose, and how to use it effectively
- **Workflow guidance**: Step-by-step tutorials for complete workflows
- **Economic freedom path**: Guide users through the journey to financial independence
- **Academy system**: Live Zoom meetings, courses, and learning content for users to come and learn
  - Regular scheduled workshops and training sessions
  - Interactive learning with instructors and peers
  - Recorded sessions available for on-demand viewing
  - Structured courses for self-paced learning
  - Community events and peer-to-peer education

---

## 0. Architecture & Separation Rules

### 0.1 Prototype and Elixir Apps Separation
- **CRITICAL**: The `prototype/` directory and any Elixir/Phoenix applications must maintain **fully separated folder structures**.
- **No shared code, dependencies, or folder structures** between prototype and Elixir apps.
- The prototype is a **standalone React application** that communicates with the Elixir backend via REST APIs or WebSockets only.

### 0.2 Independent Project Structure
The prototype must be completely self-contained:
- **Own build system**: Vite (not Mix)
- **Own dependencies**: `package.json` (not `mix.exs`)
- **Own deployment**: Netlify configuration (separate from Elixir deployment)
- **Own source code**: `prototype/src/` (no imports from Elixir apps)
- **Own configuration**: `vite.config.ts`, `tailwind.config.js`, `netlify.toml`

### 0.3 Communication with Backend
- **API-based only**: All communication with Elixir backend must be via:
  - REST API endpoints
  - WebSocket connections (Phoenix Channels)
  - GraphQL (if implemented)
- **No direct code dependencies**: Never import Elixir modules, Mix dependencies, or Phoenix code.
- **API contracts**: Define and document API contracts separately; prototype consumes these contracts.

### 0.4 Folder Structure Boundaries
```
BitNexus/
├── prototype/              # React prototype (THIS PROJECT)
│   ├── src/                # React/TypeScript source
│   ├── package.json        # Node.js dependencies
│   ├── vite.config.ts      # Vite configuration
│   ├── netlify.toml        # Netlify deployment
│   └── RULES.md            # Prototype-specific rules
│
├── apps/                   # Elixir/Phoenix apps (SEPARATE)
│   ├── bitnexus_web/       # Phoenix web app
│   ├── bitnexus_core/      # Core domain logic
│   └── mix.exs             # Elixir dependencies
│
└── docs/                   # Shared documentation only
```

### 0.5 Development Workflow
- **Independent development**: Prototype can be developed and deployed independently of Elixir apps.
- **Production-ready**: **NO MOCK DATA** - All features must connect to real Elixir backend APIs.
- **API integration**: All services must use real API calls to Elixir backend.
- **No build coupling**: Prototype builds do not depend on Elixir builds or vice versa.
- **Multi-tenant**: Prototype must support multi-tenant architecture with tenant isolation.

### 0.6 Version Control
- If using a monorepo, maintain clear boundaries:
  - Prototype changes do not affect Elixir apps
  - Elixir changes do not affect prototype
  - Shared documentation in `docs/` is the only cross-project dependency

---

## 1. Mobile-First Design Principles

### 1.1 Layout Priority
- **Primary**: Design and build for mobile screens first (320px–768px).
- **Secondary**: Enhance for tablet (768px–1024px) and desktop (1024px+) using responsive breakpoints.
- **Desktop Interface**: Desktop (1024px+) must have a **distinctly different interface** adapted for computer screens:
  - **Navigation**: Left sidebar with full menu (collapsible), top bar with NXC balance, notifications, user menu
  - **Layout**: Multi-column layouts, side-by-side panels, expanded information density
  - **Interactions**: Hover states, keyboard navigation, right-click context menus
  - **Components**: Desktop-optimized components (tables, data grids, split views)
- **Mobile Navigation**: Sticky bottom navigation bar with 5 core tabs (Arena, Fortuna, Creator, Alliance, Comms).
- **Responsive Switching**: Interface should adapt significantly between mobile and desktop, not just scale.

### 1.2 Touch Targets & Spacing
- Minimum tap target: **44×44px** on mobile.
- Use generous padding: `p-4` (16px) minimum for interactive elements.
- Maintain consistent spacing scale: `space-y-4`, `space-y-6`, `gap-4`, `gap-6`.

### 1.3 Responsive Breakpoints
- Use Tailwind's default breakpoints:
  - `sm`: 640px
  - `md`: 768px
  - `lg`: 1024px
  - `xl`: 1280px
- Prefer mobile-first utility classes: `p-4 md:p-6 lg:p-8`.

---

## 2. Design System (Nexus OS)

### 2.1 Color Palette
Use Tailwind config colors defined in `tailwind.config.js`:

**Backgrounds**:
- `bg-deep`: `#030712` (main app background)
- `bg-card`: `#111827` (cards, panels)
- `bg-elevated`: `#1f2937` (elevated surfaces)

**Primary Brand**:
- `nexus-purple`: `#7c3aed` (primary CTAs, active states)
- `nexus-glow`: `#8b5cf6` (glow effects, highlights)

**Functional Accents**:
- `wealth-gold`: `#fbbf24` (earnings, high-value items)
- `signal-green`: `#10b981` (success, online status)
- `alert-red`: `#ef4444` (errors, warnings)
- `tech-cyan`: `#06b6d4` (AI, automation, data streams)

**Usage Rules**:
- Use backgrounds consistently: Deep for canvas, Card/Elevated for surfaces.
- Primary colors for CTAs and active navigation states.
- Accents sparingly for status and meaning, not decoration.

### 2.2 Typography
- **Headings**: Use `font-heading` (Space Grotesk/Syne) for titles and key metrics.
- **Body**: Use `font-body` (Inter/Plus Jakarta Sans) for forms, descriptions, content.
- **Scale**: 
  - H1: `text-3xl` to `text-4xl` (32–36px)
  - H2: `text-2xl` to `text-3xl` (24–28px)
  - H3: `text-xl` to `text-2xl` (18–20px)
  - Body: `text-base` to `text-lg` (14–16px)
  - Caption: `text-sm` to `text-xs` (12–13px)

### 2.3 Visual Effects
- **Glassmorphism**: 
  - Apply to sidebars, modals, overlay cards.
  - Use: `backdrop-blur-xl bg-gray-900/80 border border-purple-500/20`.
- **Neon Glow**:
  - Apply to primary buttons and active tabs.
  - Use: `shadow-[0_0_15px_rgba(124,58,237,0.4)]` or similar.
  - Use sparingly for focus and interaction.
- **Motion**:
  - Short transitions: `transition-all duration-200`.
  - Hover effects: `hover:scale-[1.02] active:scale-[0.98]`.
  - Avoid large blocking animations.

---

## 3. React Component Structure

### 3.1 Component Organization
```
src/react-app/
  ├── components/     # Reusable UI components
  ├── pages/         # Route-level page components
  ├── services/      # API, auth, state management
  └── hooks/         # Custom React hooks (if needed)
```

### 3.2 Component Patterns
- **Functional Components**: Use function components with TypeScript.
- **Props Interface**: Define explicit TypeScript interfaces for props.
- **State Management**: 
  - Use `useState` for local component state.
  - Use Context API for global state (auth, theme, user data).
  - Avoid prop drilling beyond 2–3 levels.

### 3.3 Page Component Structure
Each page should follow this structure:
```tsx
export default function PageName() {
  // 1. State declarations
  // 2. Hooks (useAuth, useNavigate, etc.)
  // 3. Event handlers
  // 4. Render
  return (
    <div className="p-4 pb-24 space-y-6">
      {/* Header */}
      {/* Main content sections */}
      {/* Action buttons */}
      {/* Help/How-To button */}
    </div>
  );
}
```

### 3.4 Mobile Layout Pattern
- Use `p-4` for page padding.
- Use `pb-24` or `pb-20` to account for bottom navigation.
- Use `space-y-6` for vertical spacing between sections.
- Use card pattern: `bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-{color}-500/20`.

---

## 4. Navigation & Routing

### 4.1 Routing Structure
- Use React Router v6 with nested routes.
- Protected routes wrapped in `<ProtectedRoute>` component.
- Route paths match page names (kebab-case): `/dashboard`, `/creator`, `/alliance`.

### 4.2 Navigation Components
- **Mobile**: Bottom navigation bar (sticky, 5 core tabs).
- **Desktop**: Left sidebar (collapsible, full menu).
- Navigation should be consistent across all pages.

### 4.3 Page Transitions
- Use React Router's `<Navigate>` for programmatic navigation.
- Avoid full-page reloads; use client-side routing.

---

## 5. Key Features & Pages

### 5.1 Core Pages (12 Total)
1. **Login** (`/login`) – Authentication gateway
2. **Global Arena** (`/`) – Network status, leaderboards
3. **Dashboard** (`/dashboard`) – Fortuna Command, NXC balance, performance
4. **Creator Command** (`/creator`) – AI content generation studio
5. **Marketplace** (`/marketplace`) – Product catalog, grade-based filtering
6. **Alliance Command** (`/alliance`) – Downline management, team metrics
7. **Affiliate Manager** (`/affiliate`) – Link tracking, QR codes
8. **Academy** (`/academy`) – Courses, learning paths
9. **Alliance Forum** (`/forum`) – Community discussions
10. **Friends** (`/friends`) – Contact list
11. **Secure Comms** (`/comms`) – E2E messaging
12. **Profile** (`/profile`) – User settings, identity

### 5.2 Common Patterns Across Pages
- **Help/How-To Button**: Every major page should have a "How-To Guide" button that opens `SystemHelpModal`.
- **Analytics/Metrics Cards**: Use consistent metric display cards with gradient backgrounds.
- **Action Buttons**: Primary actions use gradient purple buttons, secondary use outlined cyan buttons.

### 5.3 Full Functionality Requirements
- **ALL pages must be fully functional**: No placeholder buttons, no mock data, all features must work.
- **ALL buttons must be functional**: Every button must perform its intended action via API calls.
- **CRITICAL: Affiliate Link Management & Tracking**: 
  - **MUST** generate unique affiliate links for each product/user combination
  - **MUST** track all clicks, conversions, and commissions per link
  - **MUST** provide real-time analytics for each affiliate link
  - **MUST** support link customization (UTMs, vanity URLs, etc.)
  - **MUST** generate QR codes for affiliate links
  - **MUST** maintain complete link history and performance data
  - **MUST** support link management (edit, pause, delete)
  - This is a **CORE FUNCTIONALITY** - not optional
- **Real-time updates**: Where applicable, use WebSocket connections for live data.
- **Error handling**: All API calls must have proper error handling and user feedback.
- **Loading states**: All async operations must show loading indicators.
- **Form validation**: All forms must validate input and provide feedback.

---

## 6. User Experience Guidelines

### 6.1 Zero-Friction Loop
The core user flow should be seamless:
1. Select product (Marketplace)
2. Generate content (Creator Command)
3. Deploy/Track (Affiliate Manager)
4. Optimize (Dashboard analytics)

### 6.2 Feedback & Status
- Use loading states: `isGenerating`, `isLoading` with visual indicators.
- Show success/error toasts or inline messages.
- Use terminal-style logs for AI operations (Creator Command).
- Real-time updates should feel smooth (subtle pulses, not jarring reloads).

### 6.3 Help System
- **How-To Button**: Present on every major page.
- **Help Bot**: Accessible from Dashboard (Fortuna Command).
- **Contextual Guidance**: Tooltips and inline help where appropriate.

---

## 7. Data & State Management

### 7.1 Authentication
- Use Context API for auth state (`AuthProvider`, `useAuth`).
- Protect routes with `<ProtectedRoute>` wrapper.
- Handle OAuth callbacks via `/auth/callback`.

### 7.2 API Integration
- Create service modules in `src/react-app/services/`.
- Use async/await for API calls.
- Handle loading, error, and success states.

### 7.3 Production Data (NO MOCK DATA)
- **CRITICAL**: This is a production-ready prototype - **NO MOCK DATA ALLOWED**.
- All data must come from real Elixir backend APIs.
- All API calls must be implemented and functional.
- Use proper error handling when APIs are unavailable (show error messages, not mock data).
- Structure TypeScript types to match actual API responses.

### 7.4 Multi-Tenant Architecture
- **Tenant Context**: Use React Context for current tenant management.
- **Tenant Isolation**: All API calls must include tenant context/headers.
- **Tenant Switching**: Users must be able to switch between tenants (if they have access).
- **Tenant-Aware Services**: All services must be tenant-aware.
- **Data Isolation**: Ensure UI shows only data for current tenant.

---

## 8. Performance & Optimization

### 8.1 Code Splitting
- Use React.lazy() for route-level code splitting if needed.
- Keep initial bundle size small.

### 8.2 Image Optimization
- Use appropriate image formats (WebP when possible).
- Lazy load images below the fold.
- Use placeholder images for loading states.

### 8.3 Mobile Performance
- Minimize re-renders with `useMemo` and `useCallback` where appropriate.
- Avoid heavy computations on the main thread.
- Use CSS transforms for animations (GPU-accelerated).

---

## 9. Accessibility

### 9.1 Basic Requirements
- Maintain WCAG AA color contrast (even with neon/glow effects).
- Use semantic HTML (`<button>`, `<nav>`, `<main>`, etc.).
- Provide alt text for images.
- Support keyboard navigation on desktop.

### 9.2 Focus States
- Use visible focus outlines: `focus:outline-none focus:ring-2 focus:ring-{color}-500/20`.
- Match focus style to Nexus OS aesthetic (glow ring).

---

## 10. Code Style & Conventions

### 10.1 TypeScript
- Use explicit types for props, state, and function parameters.
- Avoid `any`; use `unknown` if type is truly unknown.
- Use interfaces for object shapes, types for unions/primitives.

### 10.2 Naming Conventions
- Components: PascalCase (`CreatorCommandPage.tsx`).
- Files: Match component name.
- Functions/variables: camelCase.
- Constants: UPPER_SNAKE_CASE or camelCase with `const`.

### 10.3 Imports
- Use path aliases (`@/react-app/...`) for cleaner imports.
- Group imports: React, third-party, local components, types.

### 10.4 Formatting
- Use Prettier or similar for consistent formatting.
- 2-space indentation.
- Trailing commas in multi-line objects/arrays.

---

## 11. Testing & Quality

### 11.1 Component Testing
- Test user interactions (clicks, form submissions).
- Test responsive behavior at key breakpoints.
- Test error states and loading states.

### 11.2 Visual Testing
- Verify design system consistency (colors, spacing, typography).
- Check mobile-first layout on actual devices or emulators.

---

## 12. Future Considerations

### 12.1 Real-Time Features
- When implementing real-time updates (leaderboards, Arena), use WebSockets or Server-Sent Events.
- Consider Phoenix Channels for production backend integration.

### 12.2 State Management
- If state becomes complex, consider Zustand or Redux Toolkit.
- Keep it simple for prototype; Context API is sufficient initially.

### 12.3 Backend Integration
- Structure API calls to be easily replaceable with real backend.
- Use consistent error handling patterns.
- Mock API responses match expected backend schema.

---

## 13. Mobile-First Checklist

Before considering a page/feature complete, verify:
- [ ] Works on 320px width (smallest mobile).
- [ ] Touch targets are at least 44×44px.
- [ ] Text is readable without zooming.
- [ ] Navigation is accessible (bottom nav on mobile).
- [ ] Forms are usable on mobile keyboards.
- [ ] Images scale appropriately.
- [ ] No horizontal scrolling.
- [ ] Loading states are clear.
- [ ] Error messages are visible and actionable.

---

## 14. Design System Reference

### 14.1 Button Styles
- **Primary**: `bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-4 rounded-xl transition-all`
- **Secondary**: `bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-500/50 text-cyan-400 font-semibold py-3 rounded-xl transition-all`
- **Tertiary**: `bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 text-cyan-400 font-medium py-3 rounded-xl transition-all`

### 14.2 Card Styles
- **Standard Card**: `bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/20 shadow-xl`
- **Metric Card**: `bg-gray-800/50 rounded-xl p-4 text-center`

### 14.3 Input Styles
- **Text Input**: `w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all`

---

## 15. Multi-Tenant Architecture

### 15.1 Tenant Management
- **Tenant Context**: Create `TenantProvider` context for managing current tenant.
- **Tenant Selection**: Users can switch tenants if they have access to multiple.
- **Tenant Storage**: Store current tenant ID in localStorage/sessionStorage.
- **Tenant API Headers**: All API calls must include tenant context in headers.

### 15.2 Tenant-Aware Services
- **API Client**: Base API client must include tenant header automatically.
- **Data Isolation**: All data fetching must be scoped to current tenant.
- **Tenant Switching**: When tenant changes, refresh all data and clear caches.

### 15.3 Tenant Context Implementation
```typescript
// Example structure
interface Tenant {
  id: string;
  name: string;
  slug: string;
  // ... other tenant properties
}

interface TenantContextType {
  currentTenant: Tenant | null;
  availableTenants: Tenant[];
  switchTenant: (tenantId: string) => void;
  isLoading: boolean;
}
```

### 15.4 Multi-Tenant API Pattern
- All API endpoints must accept tenant context (via header or subdomain).
- Tenant ID should be included in all API requests: `X-Tenant-ID` header.
- Backend validates tenant access for authenticated user.

---

## 16. Desktop Interface Requirements

### 16.1 Desktop Layout (1024px+)
- **Left Sidebar**: Collapsible command sidebar with full navigation menu.
- **Top Bar**: NXC balance, notifications, search, user menu.
- **Content Area**: Multi-column layouts, side-by-side panels, expanded views.
- **Right Panel**: Optional context panel for details/actions.

### 16.2 Desktop Navigation
- **Sidebar Menu**: Icons + labels for all commands (Arena, Fortuna, Creator, Marketplace, Alliance, Comms, Academy, Profile).
- **Collapsible**: Sidebar can collapse to icon-only mode.
- **Active State**: Clear indication of current page.
- **Keyboard Shortcuts**: Support keyboard navigation (future enhancement).

### 16.3 Desktop Components
- **Data Tables**: Full-featured tables with sorting, filtering, pagination.
- **Split Views**: Side-by-side panels for detail views.
- **Hover States**: Rich hover interactions for better UX.
- **Context Menus**: Right-click menus for actions (future enhancement).

### 16.4 Responsive Breakpoints
- **Mobile**: < 768px - Bottom navigation, single column
- **Tablet**: 768px - 1023px - Hybrid navigation, 2-column layouts
- **Desktop**: 1024px+ - Sidebar navigation, multi-column layouts

### 16.5 Desktop-Specific Features
- **Keyboard Navigation**: Tab through interactive elements, Enter to activate.
- **Hover Tooltips**: Rich tooltips on hover for additional context.
- **Drag & Drop**: Support drag and drop for file uploads, reordering (where applicable).
- **Multi-Select**: Support multi-select for bulk actions.

---

## 17. Production-Ready Requirements

### 17.1 No Mock Data Policy
- **ALL features must use real APIs**: No mock data, no placeholder responses.
- **Error Handling**: When APIs fail, show proper error messages, not fallback mock data.
- **Loading States**: Show loading indicators while fetching real data.
- **Empty States**: Show appropriate empty states when no data exists.

### 17.2 Full Functionality
- **All Buttons Functional**: Every button must perform its intended action.
- **All Forms Functional**: All forms must submit to real APIs.
- **All Links Functional**: All navigation links must work correctly.
- **All Features Complete**: No "coming soon" or placeholder features.

### 17.3 API Integration
- **Complete API Coverage**: All backend endpoints must be integrated.
- **Error Handling**: Comprehensive error handling for all API calls.
- **Retry Logic**: Implement retry logic for failed requests where appropriate.
- **Optimistic Updates**: Use optimistic updates for better UX where applicable.

### 17.4 Real-Time Features
- **WebSocket Integration**: Real-time features must use WebSocket connections.
- **Live Updates**: Leaderboards, Arena, Alliance must update in real-time.
- **Presence**: Show online/offline status for users.
- **Notifications**: Real-time notifications for important events.

---

## 18. Netlify Deployment & Hosting

### 15.1 Hosting Platform
- **Primary Hosting**: All deployments must be hosted on **Netlify** (www.netlify.com).
- **Deployment Target**: Build a **fully functional system** that works in production on Netlify.
- **Domain**: Use Netlify's default domain or configure custom domain as needed.
- **Production-Ready**: The prototype must be deployable and fully functional on Netlify's platform, not just a static demo.

### 15.1.1 Fully Functional System Requirements
- **CRITICAL**: The prototype must be built as a **production-ready, fully functional application** on Netlify.
- All features must work end-to-end in the Netlify-hosted environment:
  - Authentication and user sessions
  - API integrations (via Netlify Functions or external APIs)
  - Real-time features (WebSockets via Netlify or external services)
  - Data persistence (via Netlify Storage, external databases, or APIs)
  - Form submissions and user interactions
  - File uploads and media handling
- **No Mock-Only Features**: While mock data is acceptable during development, production builds must connect to real services or Netlify primitives.
- **Platform Integration**: Leverage Netlify's platform features when appropriate:
  - Netlify Functions for serverless backend logic
  - Netlify AI Gateway for AI/ML integrations
  - Netlify Storage (Blobs/DB) for data persistence
  - Netlify Forms for form handling
  - Netlify Image CDN for image optimization

### 15.2 Netlify Configuration

#### 15.2.1 Build Settings
Create `netlify.toml` in the project root:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### 15.2.2 Required Files
- **`netlify.toml`**: Netlify configuration file (build settings, redirects, headers).
- **`_redirects`** (optional): Alternative to netlify.toml redirects, placed in `public/` folder.
- **`.nvmrc`** (recommended): Node version specification for consistent builds.

### 15.3 Build Configuration

#### 15.3.1 Vite Build Output
- Ensure `vite.config.ts` outputs to `dist/` directory (default).
- Verify build command: `npm run build` produces optimized production bundle.
- Check that `index.html` is in the root of the build output.

#### 15.3.2 Environment Variables
- Use Netlify's environment variables for:
  - API endpoints (if connecting to backend)
  - OAuth client IDs/secrets
  - Feature flags
  - Any sensitive configuration
- Set environment variables in Netlify dashboard: Site settings → Environment variables.
- Use `.env.production` for local testing, but rely on Netlify's env vars in production.

### 15.4 Routing & SPA Configuration

#### 15.4.1 Client-Side Routing
- React Router uses client-side routing (no server-side rendering).
- Configure Netlify redirects to handle all routes:
  - All routes (`/*`) should redirect to `/index.html` with 200 status.
  - This ensures React Router handles routing correctly.

#### 15.4.2 Redirect Rules
In `netlify.toml`:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

Or in `public/_redirects`:
```
/*    /index.html   200
```

### 15.5 Deployment Workflow

#### 15.5.1 Continuous Deployment
- Connect GitHub/GitLab/Bitbucket repository to Netlify.
- Enable automatic deployments on push to main/master branch.
- Use branch deploys for preview deployments (PRs, feature branches).

#### 15.5.2 Build Process
1. Netlify detects changes in connected repository.
2. Runs `npm install` (or `npm ci` for faster, reliable installs).
3. Runs build command: `npm run build`.
4. Deploys `dist/` folder to CDN.
5. Site is live at `https://[site-name].netlify.app`.

#### 15.5.3 Pre-deployment Checklist
Before deploying to production:
- [ ] Build completes without errors locally: `npm run build`
- [ ] All environment variables are set in Netlify dashboard
- [ ] Redirect rules are configured for SPA routing
- [ ] No console errors in production build
- [ ] All routes are accessible (test navigation)
- [ ] Mobile responsiveness verified
- [ ] Authentication flow works (if applicable)

### 15.6 Performance Optimization for Netlify

#### 15.6.1 Build Optimization
- Enable Vite's production optimizations:
  - Minification
  - Tree shaking
  - Code splitting
- Use `vite.config.ts` to optimize bundle size:
  ```ts
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router'],
        },
      },
    },
  }
  ```

#### 15.6.2 Asset Optimization
- Netlify automatically optimizes images via Netlify Image Optimization (if enabled).
- Use WebP format for images when possible.
- Lazy load images and components below the fold.

#### 15.6.3 Caching Headers
Configure caching in `netlify.toml`:
```toml
[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
```

### 15.7 Environment-Specific Configuration

#### 15.7.1 Development vs Production
- Use environment variables to switch between dev and production APIs.
- Example in code:
  ```ts
  const API_URL = import.meta.env.VITE_API_URL || 'https://api.bitnexus.com';
  ```
- Set `VITE_API_URL` in Netlify environment variables.

#### 15.7.2 Feature Flags
- Use environment variables for feature flags:
  ```ts
  const ENABLE_FEATURE = import.meta.env.VITE_ENABLE_FEATURE === 'true';
  ```

### 15.8 Netlify Functions & Backend Logic

#### 15.8.1 Serverless Functions
- **Required for Production**: Use Netlify Functions for any server-side logic needed for a fully functional system.
- Create functions in `netlify/functions/` directory.
- Functions are accessible at `/.netlify/functions/[function-name]`.
- Functions can be written in TypeScript/JavaScript and support Node.js runtime.

#### 15.8.2 When to Use Functions
- OAuth token exchange (secure client secret handling)
- API proxy (hide API keys from client)
- Webhook handlers
- Scheduled tasks (via Netlify Scheduled Functions)
- Data processing and transformations
- Server-side validation
- Integration with external services (databases, third-party APIs)

#### 15.8.3 Function Examples
```typescript
// netlify/functions/api-auth.ts
import type { Context } from "@netlify/functions";

export default async (req: Request, context: Context) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    const { code } = await req.json();
    // Exchange OAuth code for token
    const token = await exchangeCodeForToken(code);
    return Response.json({ token });
  } catch (error) {
    return new Response("Error", { status: 500 });
  }
};
```

### 15.8.4 Netlify AI Gateway Integration
- **Use AI Gateway for AI Features**: When implementing AI-powered features (content generation, chatbots, etc.), use Netlify's AI Gateway.
- Benefits:
  - Unified API for multiple AI providers (OpenAI, Anthropic, Gemini)
  - Usage tracking and cost monitoring
  - Built-in rate limiting and safeguards
  - No need to manage API keys in client code
- Example usage:
  ```typescript
  // In Netlify Function
  import OpenAI from "openai";
  
  const client = new OpenAI();
  const response = await client.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: "user", content: prompt }],
  });
  ```

### 15.8.5 Netlify Storage for Data Persistence
- **Use Netlify Storage for Full-Stack Features**: When building features that require data storage:
  - **Netlify Blobs**: For file storage, key-value data, or lightweight databases
  - **Netlify DB**: For relational database needs (PostgreSQL-compatible)
- Example Blob storage:
  ```typescript
  import { getStore } from "@netlify/blobs";
  
  const store = getStore("user-data");
  await store.set(userId, userData);
  const data = await store.get(userId);
  ```
- **Alternative**: Connect to external databases (PostgreSQL, MongoDB, etc.) via Netlify Functions if needed.

### 15.8.6 Real-Time Features
- **WebSocket Support**: For real-time features (chat, live updates, notifications):
  - Use external WebSocket services (Pusher, Ably, Socket.io cloud) or
  - Implement polling via Netlify Functions as fallback
  - Consider Server-Sent Events (SSE) for one-way real-time updates
- **Phoenix Channels Integration**: If connecting to Elixir/Phoenix backend:
  - Connect to Phoenix WebSocket endpoint from client
  - Use secure WebSocket (WSS) in production
  - Handle reconnection logic in React components

### 15.9 Monitoring & Analytics

#### 15.9.1 Netlify Analytics
- Enable Netlify Analytics in dashboard for:
  - Page views
  - Bandwidth usage
  - Build times
  - Error tracking

#### 15.9.2 Error Tracking
- Monitor build failures in Netlify dashboard.
- Check deploy logs for runtime errors.
- Use browser console and error tracking services (Sentry, etc.) for client-side errors.

### 15.10 Security Considerations

#### 15.10.1 Environment Variables
- Never commit sensitive keys to repository.
- Use Netlify's environment variables for all secrets.
- Rotate keys regularly.

#### 15.10.2 HTTPS
- Netlify provides free SSL certificates (Let's Encrypt).
- HTTPS is enabled by default on all Netlify sites.
- Ensure all API calls use HTTPS.

#### 15.10.3 Content Security Policy
Add CSP headers in `netlify.toml`:
```toml
[[headers]]
  for = "/*"
  [headers.values]
    Content-Security-Policy = "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline';"
```

### 15.11 Custom Domain Setup

#### 15.11.1 Domain Configuration
- Add custom domain in Netlify dashboard: Site settings → Domain management.
- Follow Netlify's DNS configuration instructions.
- SSL certificate is automatically provisioned.

### 15.12 Deployment Best Practices

#### 15.12.1 Branch Deploys
- Use branch deploys for preview environments.
- Test feature branches before merging to main.
- Use Netlify's deploy previews for pull requests.

#### 15.12.2 Rollback Strategy
- Netlify keeps deployment history.
- Rollback to previous deployment via dashboard if issues occur.
- Tag releases in Git for easy rollback reference.

#### 15.12.3 Build Time Optimization
- Use `.npmrc` with `package-lock.json` for faster installs.
- Consider using `npm ci` instead of `npm install` in build command.
- Cache `node_modules` if build times are slow (Netlify handles this automatically).

### 15.13 Netlify-Specific File Structure

```
prototype/
├── netlify.toml          # Netlify configuration
├── public/
│   ├── _redirects        # Alternative redirect rules
│   └── index.html        # HTML entry point
├── netlify/
│   └── functions/        # Serverless functions (if needed)
├── dist/                 # Build output (gitignored)
└── package.json
```

### 15.14 Troubleshooting

#### 15.14.1 Common Issues
- **404 on routes**: Ensure redirect rules are configured.
- **Build failures**: Check Node version compatibility, verify `package.json` scripts.
- **Environment variables not working**: Verify variable names start with `VITE_` for Vite.
- **Slow builds**: Optimize dependencies, use `npm ci`, check for unnecessary files.

#### 15.14.2 Debugging
- Check Netlify deploy logs in dashboard.
- Test build locally: `npm run build && npm run preview`.
- Use Netlify CLI for local testing: `netlify dev`.

### 15.15 Netlify CLI (Required for Full-Stack Development)

#### 15.15.1 Local Development
- **Install Netlify CLI**: `npm install -g netlify-cli` (or `npm install --save-dev netlify-cli`)
- **Run local dev server**: `netlify dev` (starts local server with Functions support)
- **Test functions locally**: Functions run locally at `http://localhost:8888/.netlify/functions/[name]`
- **Environment variables**: Use `.env` file for local development (gitignored)

#### 15.15.2 Testing Production Build Locally
- Build production bundle: `npm run build`
- Preview production build: `npm run preview` or `netlify dev --prod`
- Verify all features work in production mode before deploying

### 15.16 Full-Stack Application Patterns

#### 15.16.1 API Integration Strategy
- **Client-Side API Calls**: Make API calls from React components to:
  - Netlify Functions (`/.netlify/functions/[name]`)
  - External backend APIs (Elixir/Phoenix backend)
  - Third-party services
- **Error Handling**: Implement proper error handling for all API calls:
  ```typescript
  try {
    const response = await fetch('/.netlify/functions/api-endpoint');
    if (!response.ok) throw new Error('API error');
    const data = await response.json();
  } catch (error) {
    // Handle error in UI
  }
  ```

#### 15.16.2 Authentication Flow
- **OAuth/SSO**: Use Netlify Functions for secure OAuth token exchange
- **Session Management**: Store session tokens securely (httpOnly cookies via Functions or localStorage with proper security)
- **Protected Routes**: Implement route guards that check authentication status
- **Token Refresh**: Implement token refresh logic in Functions or client

#### 15.16.3 Form Handling
- **Netlify Forms**: Use Netlify Forms for simple contact/feedback forms (automatic handling)
- **Custom Forms**: For complex forms, use Netlify Functions to process submissions
- **File Uploads**: Use Netlify Functions with Blobs storage or external storage (S3, Cloudinary)

#### 15.16.4 State Management
- **Client State**: Use React Context, Zustand, or Redux for client-side state
- **Server State**: Use React Query or SWR for server state management and caching
- **Real-Time State**: Use WebSocket connections or polling for real-time updates

### 15.17 Production Readiness Checklist

Before deploying to production on Netlify, ensure:

- [ ] **Build succeeds**: `npm run build` completes without errors
- [ ] **All routes work**: Test all React Router routes in production build
- [ ] **API endpoints functional**: All Netlify Functions work correctly
- [ ] **Environment variables set**: All required env vars configured in Netlify dashboard
- [ ] **Authentication works**: Login/logout flows function correctly
- [ ] **Data persistence**: Storage/API connections work in production
- [ ] **Real-time features**: WebSocket/polling connections work
- [ ] **Error handling**: Graceful error handling for all API calls
- [ ] **Loading states**: Loading indicators for async operations
- [ ] **Mobile responsive**: All pages work on mobile devices
- [ ] **Performance**: Lighthouse score > 80 for performance
- [ ] **Security**: HTTPS enforced, no exposed secrets in client code
- [ ] **Analytics**: Error tracking and analytics configured (if applicable)
- [ ] **Monitoring**: Deploy logs monitored, error alerts configured

---

## 16. Documentation Updates

When adding new features or patterns:
- Update this RULES.md file if patterns change.
- Document component props in JSDoc comments.
- Keep README.md updated with setup instructions.
- Update Netlify configuration if deployment requirements change.

---

**Last Updated**: 2024  
**Maintained By**: Development Team  
**Reference Docs**: `docs/bitnexus-master-spec.md`, `docs/bitnexus-prd.md`, `docs/bitnexus-ui-ux-spec.md`  
**Hosting**: Netlify (www.netlify.com)

