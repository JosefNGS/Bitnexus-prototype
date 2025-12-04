# BitNexus Prototype – Development Rules

**Version**: 1.3  
**Framework**: React + TypeScript + Vite + Tailwind CSS  
**Design Philosophy**: Mobile-First, Cyber-Wealth Aesthetic  
**Primary Purpose**: Educational Guide & Onboarding Platform  
**Key Features**: Multi-Tenant Architecture, User Profiles, Comprehensive Activity Tracking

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

## 0. CRITICAL: Agent OS Integration & Development Guide

### 0.0 Agent OS as Primary Development Guide

**CRITICAL**: Agent OS (located in `.agent-os/` directory) is the **primary guide** for building and operating the BitNexus prototype system. All development, planning, and execution must follow Agent OS principles and workflows.

### 0.0.1 Agent OS Documentation Structure

The `.agent-os/` directory contains:
- **`product/`**: Product mission, tech stack, and roadmap
- **`instructions/`**: Core workflows for planning, spec creation, task management, and execution
- **`standards/`**: Code style guides, best practices, security rules, and deployment requirements
- **`specs/`**: Feature specifications with technical details and task breakdowns
- **`recaps/`**: Completion summaries for delivered features

### 0.0.2 Required Agent OS Workflows

**All feature development must follow Agent OS workflows:**

1. **Product Planning**: Use `@.agent-os/instructions/core/plan-product.md` for new products or major features
2. **Spec Creation**: Use `@.agent-os/instructions/core/create-spec.md` to create detailed feature specifications
3. **Task Creation**: Use `@.agent-os/instructions/core/create-tasks.md` to break specs into executable tasks
4. **Task Execution**: Use `@.agent-os/instructions/core/execute-tasks.md` to implement features following TDD approach
5. **Post-Execution**: Use `@.agent-os/instructions/core/post-execution-tasks.md` for completion, testing, and delivery

### 0.0.3 Agent OS Standards Compliance

**All code must comply with Agent OS standards:**

- **Code Style**: Follow `.agent-os/standards/code-style/` guides (JavaScript, CSS, HTML)
- **Best Practices**: Adhere to `.agent-os/standards/best-practices.md` principles
- **Security Rules**: Enforce `.agent-os/standards/security-rules/` requirements:
  - Core security principles
  - Dangerous flow prevention
  - SQL injection prevention
  - SSRF prevention
  - XXE prevention
  - MCP security (if applicable)
- **Deployment**: Follow `.agent-os/standards/deployment-requirements.md` for deployment configuration

### 0.0.4 Agent OS Product Documentation

**Product context is defined in `.agent-os/product/`:**

- **`mission.md`**: Product vision, users, problems, differentiators, and key features
- **`mission-lite.md`**: Condensed mission for AI context efficiency
- **`tech-stack.md`**: Technical architecture, frameworks, dependencies, and infrastructure
- **`roadmap.md`**: Development phases, features, and progress tracking

**Before starting any feature:**
- Read relevant sections from `.agent-os/product/mission-lite.md` and `.agent-os/product/tech-stack.md`
- Check `.agent-os/product/roadmap.md` for feature placement and dependencies
- Ensure feature aligns with product mission and technical constraints

### 0.0.5 Agent OS Development Process

**Standard development flow:**

1. **Plan/Review**: Review product mission and roadmap
2. **Create Spec**: Generate detailed specification using Agent OS spec template
3. **Create Tasks**: Break spec into testable tasks with subtasks
4. **Execute Tasks**: Implement following TDD (Test-Driven Development):
   - Write tests first
   - Implement functionality
   - Verify tests pass
   - Refactor as needed
5. **Post-Execution**: Run full test suite, create git commit/PR, update roadmap, create recap

### 0.0.6 Agent OS Commands Reference

**Available Agent OS commands (via instructions):**

- `plan-product.md`: Plan new product and install Agent OS
- `analyze-product.md`: Analyze existing codebase and install Agent OS
- `create-spec.md`: Create detailed feature specification
- `create-tasks.md`: Create task list from approved spec
- `execute-tasks.md`: Execute tasks following TDD workflow

### 0.0.7 Integration with Existing Prototype Rules

**Agent OS rules complement and enhance these prototype rules:**

- Agent OS provides the **workflow and process structure**
- Prototype rules (this document) provide **BitNexus-specific requirements**
- Both must be followed: Agent OS for process, prototype rules for domain-specific needs
- When conflicts arise, Agent OS security and best practices take precedence

### 0.0.8 Agent OS Configuration

**Agent OS configuration is in `.agent-os/config.yml`:**

- Version: 1.4.1
- Default project type: `default`
- Instructions location: `~/.agent-os/instructions` (or project-specific)
- Standards location: `~/.agent-os/standards` (or project-specific)

**For BitNexus prototype:**
- Use project-specific `.agent-os/` directory structure
- Follow Agent OS workflows for all feature development
- Maintain Agent OS documentation alongside prototype documentation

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
- **Own development server**: `prototype/server/` for local testing (optional, uses mock data)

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
│   ├── server/             # Development server (optional, mock APIs)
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
- **Development Server**: Optional `prototype/server/` for local testing with mock APIs (development only).
- **API integration**: All services must use real API calls to Elixir backend.
- **No build coupling**: Prototype builds do not depend on Elixir builds or vice versa.
- **Multi-tenant**: Prototype must support multi-tenant architecture with tenant isolation.
- **User Profiles**: Every user must have a profile automatically created on login.
- **Activity Tracking**: All user actions must be tracked and associated with their profile.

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
  - **Layout**: Multi-column layouts, side-by-side panels, expanded data tables
  - **Interactions**: Hover states, keyboard shortcuts, context menus
  - **Visual Design**: More spacious, information-dense, optimized for mouse/keyboard

### 1.2 Responsive Breakpoints
- **Mobile**: < 768px (primary focus)
- **Tablet**: 768px–1023px
- **Desktop**: 1024px+ (distinct interface)

### 1.3 Touch Targets
- Minimum 44×44px for all interactive elements on mobile.
- Adequate spacing between touch targets (8px minimum).

---

## 2. Nexus OS Design System

### 2.1 Color Palette
- **Background**: Deep dark (`bg-bg-deep`: `#0a0e1a`)
- **Cards**: Dark with glassmorphism (`bg-bg-card`)
- **Primary**: Purple gradient (`from-purple-600 to-purple-500`)
- **Accent**: Cyan (`cyan-400`, `cyan-500`)
- **Neon Glow**: Use `text-shadow` and `box-shadow` for glow effects

### 2.2 Typography
- **Headings**: Bold, gradient text (`bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent`)
- **Body**: `text-white` or `text-gray-400` for secondary text
- **Font**: System fonts (sans-serif stack)

### 2.3 Visual Effects
- **Glassmorphism**: `backdrop-blur-xl` with semi-transparent backgrounds
- **Neon Glow**: Subtle glow on interactive elements
- **Gradients**: Purple-to-cyan gradients for primary actions

---

## 3. Component Structure

### 3.1 Component Organization
- **Pages**: `src/react-app/pages/` (one file per page)
- **Components**: `src/react-app/components/` (reusable UI components)
- **Services**: `src/react-app/services/` (API clients, business logic)
- **Hooks**: `src/react-app/hooks/` (custom React hooks)
- **Types**: `src/react-app/types/` (TypeScript interfaces and types)
- **Contexts**: `src/react-app/contexts/` (React Context providers)
- **Utils**: `src/react-app/utils/` (utility functions)
- **Constants**: `src/react-app/constants/` (application constants)

### 3.2 Component Patterns
- Use functional components with hooks.
- Keep components focused and single-purpose.
- Extract reusable logic into custom hooks.
- **State Management**: 
  - Use `useState` for local component state.
  - Use Context API for global state (auth, theme, user data, tenant).
  - Avoid prop drilling beyond 2–3 levels.

### 3.3 Page Component Structure
Each page should follow this structure:
```tsx
export default function PageName() {
  // 1. State declarations
  // 2. Hooks (useAuth, useNavigate, useTenant, etc.)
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
1. **Login** (`/login`) – Multi-tenant authentication gateway with tenant selection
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
12. **Profile** (`/profile`) – User settings, identity, activity log, profile management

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
- **Multi-Tenant Login**: Users must select a tenant during login (email/password or OAuth).
- **User Profiles**: Every user automatically gets a profile created on first login.
- **Profile Data**: Profiles include username, bio, social links, wallet address, 2FA settings.
- **Activity Tracking**: All authentication events are tracked (login, logout, token refresh).
- Protect routes with `<ProtectedRoute>` wrapper.
- Handle OAuth callbacks via `/auth/callback` with tenant context.

### 7.2 API Integration
- Create service modules in `src/react-app/services/`.
- Use async/await for API calls.
- Handle loading, error, and success states.

### 7.3 Production Data (NO MOCK DATA)
- **CRITICAL**: This is a production-ready prototype - **NO MOCK DATA ALLOWED in production**.
- **Development Server Exception**: The `prototype/server/` development server uses mock data for local testing. This is acceptable for development but must be replaced with real APIs in production.
- All data must come from real Elixir backend APIs in production.
- All API calls must be implemented and functional.
- Use proper error handling when APIs are unavailable (show error messages, not mock data).
- Structure TypeScript types to match actual API responses.

### 7.4 Multi-Tenant Architecture
- **Tenant Context**: Use React Context for current tenant management (`TenantProvider`).
- **Tenant Selection**: Users must select a tenant during login.
- **Tenant Isolation**: All API calls must include tenant context/headers.
- **Tenant Verification**: Backend validates tenant access for authenticated users.
- **Tenant Switching**: Users must be able to switch between tenants (if they have access).
- **Tenant-Aware Services**: All services must be tenant-aware.
- **Data Isolation**: Ensure UI shows only data for current tenant.
- **User Profiles**: All user profiles are scoped to specific tenants.
- **Activity Tracking**: All user actions are tracked with tenant context.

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
- Development server (`prototype/server/`) provides mock API responses that match expected backend schema.
- All API calls must support multi-tenant context and user profile association.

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
- **Tenant Selection**: Users must select a tenant during login. Users can switch tenants if they have access to multiple.
- **Tenant Storage**: Store current tenant ID in localStorage/sessionStorage.
- **Tenant API Headers**: All API calls must include tenant context in headers.
- **JWT Tokens**: Include tenant ID and profile ID in JWT tokens.
- **Tenant Verification**: Authentication middleware verifies tenant access.

### 15.2 Tenant-Aware Services
- **API Client**: Base API client must include tenant header automatically.
- **Data Isolation**: All data fetching must be scoped to current tenant.
- **Tenant Switching**: When tenant changes, refresh all data and clear caches.
- **Profile Association**: All user actions are associated with their profile and tenant.

### 15.3 User Profiles
- **Automatic Creation**: Every user gets a profile automatically created on first login.
- **Profile Data**: Profiles include username, bio, social links, wallet address, 2FA settings.
- **Profile Updates**: Users can update their profile via `/api/v1/profile`.
- **Profile Access**: Profiles are accessible via authenticated endpoints.
- **Tenant-Scoped**: Profiles are scoped to specific tenants.

### 15.4 Activity Tracking
- **Comprehensive Logging**: All user actions must be tracked and logged.
- **Activity Types**: Login, profile views/updates, link creation/management, content generation, etc.
- **User Activity Log**: Each user has their own activity log (last 1000 entries).
- **Global Activity Log**: System-wide activity tracking for analytics.
- **Activity Access**: Users can view their activity via `/api/v1/profile/activity`.
- **Activity Data**: Includes user ID, tenant ID, action type, details, timestamp, IP, user agent.
- **Profile Association**: All activities are linked to user profiles.

### 15.5 Tenant Context Implementation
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

### 15.6 Multi-Tenant API Pattern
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

### 17.1 No Mock Data Policy (Production)
- **ALL features must use real APIs**: No mock data, no placeholder responses in production.
- **Error Handling**: When APIs fail, show proper error messages, not fallback mock data.
- **Loading States**: Show loading indicators while fetching real data.
- **Development Server Exception**: The `prototype/server/` development server uses mock data for local testing only. This is acceptable for development but must be replaced with real APIs in production.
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

### 18.1 Hosting Platform
- **Primary Hosting**: All deployments must be hosted on **Netlify** (www.netlify.com).
- **Deployment Target**: Build a **fully functional system** that works in production on Netlify.
- **Domain**: Use Netlify's default domain or configure custom domain as needed.
- **Production-Ready**: The prototype must be deployable and fully functional on Netlify's platform, not just a static demo.

### 18.1.1 Fully Functional System Requirements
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

### 18.2 Netlify Configuration

#### 18.2.1 Build Settings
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

#### 18.2.2 Required Files
- **`netlify.toml`**: Netlify configuration file (build settings, redirects, headers).
- **`_redirects`** (optional): Alternative to netlify.toml redirects, placed in `public/` folder.
- **`.nvmrc`** (recommended): Node version specification for consistent builds.

### 18.3 Build Configuration

#### 18.3.1 Vite Build Output
- Ensure `vite.config.ts` outputs to `dist/` directory (default).
- Verify build command: `npm run build` produces optimized production bundle.
- Check that `index.html` is in the root of the build output.

#### 18.3.2 Environment Variables
- Use Netlify's environment variables for:
  - API endpoints (if connecting to backend)
  - Feature flags
  - Third-party service keys (securely stored)
- Prefix client-side variables with `VITE_` for Vite to expose them.
- Set variables in Netlify dashboard: Site settings → Environment variables.

### 18.4 Redirects & Routing
- **SPA Routing**: Configure redirects so all routes serve `index.html`.
- **Netlify Redirects**: Use `netlify.toml` or `_redirects` file:
  ```toml
  [[redirects]]
    from = "/*"
    to = "/index.html"
    status = 200
  ```

### 18.5 Headers & Security
- Configure security headers in `netlify.toml`:
  ```toml
  [[headers]]
    for = "/*"
    [headers.values]
      X-Frame-Options = "DENY"
      X-XSS-Protection = "1; mode=block"
      X-Content-Type-Options = "nosniff"
      Referrer-Policy = "strict-origin-when-cross-origin"
  ```

### 18.6 Continuous Deployment

#### 18.6.1 Continuous Deployment
- Connect GitHub/GitLab/Bitbucket repository to Netlify.
- Enable automatic deployments on push to main/master branch.
- Use branch deploys for preview deployments (PRs, feature branches).

#### 18.6.2 Build Process
1. Netlify detects changes in connected repository.
2. Runs `npm install` (or `npm ci` for faster, reliable installs).
3. Runs build command: `npm run build`.
4. Deploys `dist/` folder to CDN.
5. Site is live at `https://[site-name].netlify.app`.

### 18.7 Environment Configuration

#### 18.7.1 Development vs Production
- Use environment variables to switch between dev and production APIs.
- Example in code:
  ```ts
  const API_URL = import.meta.env.VITE_API_URL || 'https://api.bitnexus.com';
  ```
- Set `VITE_API_URL` in Netlify environment variables.

#### 18.7.2 Feature Flags
- Use environment variables for feature flags:
  ```ts
  const ENABLE_FEATURE = import.meta.env.VITE_ENABLE_FEATURE === 'true';
  ```

### 18.8 Netlify Functions & Backend Logic

#### 18.8.1 Serverless Functions
- **Required for Production**: Use Netlify Functions for any server-side logic needed for a fully functional system.
- Create functions in `netlify/functions/` directory.
- Functions are accessible at `/.netlify/functions/[function-name]`.
- Functions can be written in TypeScript/JavaScript and support Node.js runtime.

#### 18.8.2 When to Use Functions
- OAuth token exchange (secure client secret handling)
- Server-side API calls (hiding API keys)
- Form processing
- File uploads
- Webhook handlers
- Scheduled tasks (via Netlify Scheduled Functions)

### 18.9 Deployment Checklist

Before deploying to Netlify:
- [ ] `netlify.toml` configured correctly
- [ ] Build command works locally: `npm run build`
- [ ] All environment variables set in Netlify dashboard
- [ ] Redirects configured for SPA routing
- [ ] Security headers configured
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate active (automatic with Netlify)
- [ ] Authentication flow works (if applicable)
- [ ] API integrations functional
- [ ] Real-time features working (if applicable)

### 18.10 Security Considerations

#### 18.10.1 Environment Variables
- Never commit sensitive keys to repository.
- Use Netlify's environment variables for all secrets.
- Rotate keys regularly.

#### 18.10.2 HTTPS
- Netlify provides free SSL certificates (Let's Encrypt).
- HTTPS is enabled by default on all Netlify sites.
- Ensure all API calls use HTTPS.

#### 18.10.3 Content Security Policy
Add CSP headers in `netlify.toml`:
```toml
[[headers]]
  for = "/*"
  [headers.values]
    Content-Security-Policy = "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline';"
```

### 18.11 Custom Domain Setup

#### 18.11.1 Domain Configuration
- Add custom domain in Netlify dashboard: Site settings → Domain management.
- Follow Netlify's DNS configuration instructions.
- SSL certificate is automatically provisioned.

### 18.12 Deployment Best Practices

#### 18.12.1 Branch Deploys
- Use branch deploys for preview environments.
- Test feature branches before merging to main.
- Use Netlify's deploy previews for pull requests.

#### 18.12.2 Rollback Strategy
- Netlify keeps deployment history.
- Rollback to previous deployment via dashboard if issues occur.
- Tag releases in Git for easy rollback reference.

#### 18.12.3 Build Time Optimization
- Use `.npmrc` with `package-lock.json` for faster installs.
- Consider using `npm ci` instead of `npm install` in build command.
- Cache `node_modules` if build times are slow (Netlify handles this automatically).

### 18.13 Netlify-Specific File Structure

```
prototype/
├── netlify.toml          # Netlify configuration
├── public/
│   ├── _redirects        # Alternative redirect rules
│   └── index.html        # HTML entry point
├── netlify/
│   └── functions/        # Serverless functions (if needed)
├── dist/                 # Build output (gitignored)
└── ...
```

### 18.14 Troubleshooting

#### 18.14.1 Common Issues
- **404 on routes**: Ensure redirect rules are configured.
- **Build failures**: Check Node version compatibility, verify `package.json` scripts.
- **Environment variables not working**: Verify variable names start with `VITE_` for Vite.
- **Slow builds**: Optimize dependencies, use `npm ci`, check for unnecessary files.

#### 18.14.2 Debugging
- Check Netlify deploy logs in dashboard.
- Test build locally: `npm run build && npm run preview`.
- Use Netlify CLI for local testing: `netlify dev`.

### 18.15 Netlify CLI (Required for Full-Stack Development)

#### 18.15.1 Local Development
- **Install Netlify CLI**: `npm install -g netlify-cli` (or `npm install --save-dev netlify-cli`)
- **Run local dev server**: `netlify dev` (starts local server with Functions support)
- **Test functions locally**: Functions run locally at `http://localhost:8888/.netlify/functions/[name]`
- **Environment variables**: Use `.env` file for local development (gitignored)

#### 18.15.2 Testing Production Build Locally
- Build production bundle: `npm run build`
- Preview production build: `npm run preview` or `netlify dev --prod`
- Verify all features work in production mode before deploying

### 18.16 Full-Stack Application Patterns

#### 18.16.1 API Integration Strategy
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

#### 18.16.2 Authentication Flow
- **OAuth/SSO**: Use Netlify Functions for secure OAuth token exchange
- **Session Management**: Store session tokens securely (httpOnly cookies via Functions or localStorage with proper security)
- **Protected Routes**: Implement route guards that check authentication status
- **Token Refresh**: Implement token refresh logic in Functions or client
- **Multi-Tenant**: Include tenant selection in authentication flow

#### 18.16.3 Form Handling
- **Netlify Forms**: Use Netlify Forms for simple contact/feedback forms (automatic handling)
- **Custom Forms**: For complex forms, use Netlify Functions to process submissions
- **File Uploads**: Use Netlify Functions with Blobs storage or external storage (S3, Cloudinary)

#### 18.16.4 State Management
- **Client State**: Use React Context, Zustand, or Redux for client-side state
- **Server State**: Use React Query or SWR for server state management and caching
- **Real-Time State**: Use WebSocket connections or polling for real-time updates

### 18.17 Production Readiness Checklist

Before deploying to production on Netlify, ensure:

- [ ] **Build succeeds**: `npm run build` completes without errors
- [ ] **All routes work**: Test all React Router routes in production build
- [ ] **API endpoints functional**: All Netlify Functions work correctly
- [ ] **Environment variables set**: All required env vars configured in Netlify dashboard
- [ ] **Authentication works**: Login/logout flows function correctly with multi-tenant support
- [ ] **User profiles**: Profile creation and management works correctly
- [ ] **Activity tracking**: Activity logging is functional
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

## 19. Self-Hosting & Development Server

### 19.1 Server Folder Structure
- The `prototype/server/` directory contains a standalone development server
- This server provides mock API endpoints for testing the React prototype
- **Purpose**: Enable self-hosting and local testing without requiring the full Elixir backend
- **Separation**: Server code is independent and does not share code with Elixir apps

### 19.2 Server Features
- **Mock API Endpoints**: All endpoints required by the React prototype
- **JWT Authentication**: Token-based authentication for testing
- **Multi-Tenant Support**: Full multi-tenant authentication and data isolation
- **User Profiles**: Automatic profile creation and management
- **Activity Tracking**: Comprehensive tracking of all user actions
- **In-Memory Data**: Fast development with no database required
- **CORS Enabled**: Works seamlessly with React dev server
- **Production Mode**: Can serve the built React app

### 19.3 Multi-Tenant Authentication
- **Tenant Selection**: Users must select a tenant during login
- **Tenant Isolation**: All data is filtered by tenant ID
- **JWT Tokens**: Include tenant ID and profile ID
- **Tenant Verification**: Authentication middleware verifies tenant access
- **Profile Association**: Every user action is tracked with tenant context

### 19.4 User Profiles
- **Automatic Creation**: Profiles are created automatically on first login
- **Profile Data**: Includes username, bio, social links, wallet address, 2FA settings
- **Profile Updates**: Users can update their profile via `/api/v1/profile`
- **Profile Access**: Profiles are accessible via authenticated endpoints
- **Tenant-Scoped**: Profiles are scoped to specific tenants

### 19.5 Activity Tracking
- **Comprehensive Logging**: All user actions are automatically tracked
- **Activity Types**: Login, profile views/updates, link creation/management, content generation, etc.
- **User Activity Log**: Each user has their own activity log (last 1000 entries)
- **Global Activity Log**: System-wide activity tracking for analytics
- **Activity Access**: Users can view their activity via `/api/v1/profile/activity`
- **Activity Data**: Includes user ID, tenant ID, action type, details, timestamp, IP, user agent

### 19.6 Development Workflow
- **Local Testing**: Run `npm run dev` in `server/` directory
- **React Integration**: Configure React app to use `http://localhost:3001`
- **Mock Data**: Customize mock data in `server/index.js` for testing scenarios
- **No Persistence**: Data resets on server restart (development only)
- **Demo Credentials**: `demo@bitnexus.com` / `demo123` (tenant: Main Tenant)

### 19.7 Production Considerations
- **Environment Variables**: Use `.env` file for configuration
- **JWT Secret**: Must use strong secret in production
- **CORS**: Restrict origins in production
- **Static Serving**: Server can serve built React app in production mode
- **Activity Storage**: In production, activities should be stored in a database
- **Profile Persistence**: Profiles should be persisted to database

### 19.8 Server Requirements
- **Node.js**: Version 18 or higher
- **Dependencies**: Express, CORS, JWT, bcryptjs
- **Port**: Default 3001 (configurable via environment)

### 19.9 Usage
See `server/README.md` and `server/ACTIVITY_TRACKING.md` for detailed setup and usage instructions.

---

## 20. Affiliate Link Management & Tracking (CRITICAL)

### 20.1 Core Requirements
- **Generate Unique Links**: The system must be able to generate unique, trackable affiliate links for each product and user.
- **Comprehensive Tracking**: Track all clicks, conversions, and commissions associated with each link in real-time.
- **Real-time Analytics**: Provide real-time and historical performance data for all affiliate links.
- **Link Customization**: Allow users to customize links (e.g., UTM parameters, vanity URLs, tags).
- **QR Code Generation**: Generate downloadable QR codes for each affiliate link.
- **Full History**: Maintain a complete history of link performance.
- **Link Management**: Enable users to edit, pause, resume, archive, and delete their affiliate links.

### 20.2 Implementation Notes
- **Dedicated Service**: Implement a dedicated `AffiliateLinkService` to handle all link-related operations.
- **API Endpoints**: Backend must provide robust API endpoints for link generation, tracking data, and management.
- **Data Models**: Ensure clear data models for `AffiliateLink`, `ClickEvent`, `ConversionEvent`, and `Commission`.
- **Performance**: Tracking system must be highly performant and scalable to handle high traffic volumes.
- **Security**: Protect against fraud and ensure data integrity for tracking.
- **Activity Tracking**: All link operations (create, update, pause, etc.) must be tracked in user activity logs.

---

## 21. Documentation Updates

When adding new features or patterns:
- Update this RULES.md file if patterns change.
- Document component props in JSDoc comments.
- Keep README.md updated with setup instructions.
- Update Netlify configuration if deployment requirements change.
- Update server documentation if development server changes.

---

**Last Updated**: 2024  
**Maintained By**: Development Team  
**Reference Docs**: `docs/bitnexus-master-spec.md`, `docs/bitnexus-prd.md`, `docs/bitnexus-ui-ux-spec.md`  
**Hosting**: Netlify (www.netlify.com)  
**Development Server**: `prototype/server/` for local testing with mock APIs  
**Key Features**: Multi-tenant architecture, user profiles, comprehensive activity tracking
