# BitNexus Prototype – Development Rules

**Version**: 1.6  
**Framework**: React + TypeScript + Vite + Tailwind CSS  
**Design Philosophy**: Mobile-First, Cyber-Wealth Aesthetic  
**Primary Purpose**: Educational Guide & Onboarding Platform  
**Key Features**: Multi-Tenant Architecture, User Profiles, Comprehensive Activity Tracking

This document defines the rules and guidelines for building the BitNexus Command Center prototype as a React application.

**⚠️ CRITICAL RULE**: When ANY changes have been made to code, features, or system behavior, agents MUST update rules and documentation. This is mandatory and not optional. See Section 0.0.0.3 and Section 30.2 for detailed requirements.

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

### 0.0.0 Agent Verification & Code Change Protocol

**MANDATORY**: Before any code can be built or changed, agents MUST complete the verification checklist below. This ensures all changes are properly documented, indexed, and aligned with system requirements.

#### 0.0.0.1 Pre-Change Verification Checklist

**CRITICAL**: Agents MUST verify ALL of the following before making ANY code changes:

1. **Documentation Index Updated**:
   - [ ] All new documentation files are added to `prototype/docs/index.md`
   - [ ] All new documentation files are added to `docs/index.md` (if applicable)
   - [ ] Documentation cross-references are updated
   - [ ] "Last Updated" dates are set to current date (December 4, 2025)

2. **Rules & Standards Compliance**:
   - [ ] Changes align with `prototype/RULES.md` requirements
   - [ ] Changes align with `docs/rules.md` requirements (if applicable)
   - [ ] Agent OS workflows are followed (if applicable)
   - [ ] Code style guidelines are followed

3. **Type Safety & Interfaces**:
   - [ ] All new types/interfaces are added to `src/react-app/types/index.ts`
   - [ ] Type definitions are complete and accurate
   - [ ] No `any` types are used (unless absolutely necessary)

4. **API Endpoints**:
   - [ ] All new API endpoints are added to `src/react-app/constants/index.ts`
   - [ ] API endpoints follow `/api/v1/` prefix convention
   - [ ] Server endpoints are implemented (if using development server)

5. **Permissions & Security**:
   - [ ] Permission checks are added to `src/react-app/utils/permissions.ts` (if applicable)
   - [ ] Role-based access control is implemented (if applicable)
   - [ ] Security best practices are followed

6. **Testing & Validation**:
   - [ ] Changes are tested locally
   - [ ] No linter errors are introduced
   - [ ] TypeScript compilation succeeds
   - [ ] Build process completes successfully

7. **Documentation Updates** (MANDATORY):
   - [ ] **CRITICAL**: Follow Section 0.0.0.3 "Mandatory Documentation Updates" for complete requirements
   - [ ] Feature documentation is created/updated
   - [ ] API documentation is updated
   - [ ] Code comments are added where necessary
   - [ ] README files are updated (if applicable)
   - [ ] All "Last Updated" dates will be updated after changes

**Verification Process**:

- Agent must explicitly state "VERIFICATION COMPLETE" with all checklist items marked
- Agent must list any exceptions or deviations from the checklist
- Agent must confirm that all documentation indexes are updated
- Agent must confirm understanding of mandatory documentation update requirements (Section 0.0.0.3)

**Failure to Complete Verification**:

- Code changes MUST NOT be implemented if verification is incomplete
- Agent must complete verification before proceeding
- All verification items must be explicitly checked

#### 0.0.0.3 Mandatory Documentation Updates

**CRITICAL RULE**: When ANY changes have been made to code, features, or system behavior, agents MUST update rules and documentation:

1. **Rules Updates**:
   - [ ] Update `prototype/RULES.md` if patterns, conventions, or requirements change
   - [ ] Update `docs/rules.md` if project-level rules change (if applicable)
   - [ ] Add new sections if new features or systems are introduced
   - [ ] Update existing sections if behavior or requirements change
   - [ ] Update "Last Updated" date to current date

2. **Documentation Updates**:
   - [ ] Update relevant documentation files in `prototype/docs/` directory
   - [ ] Update relevant documentation files in `docs/` directory (if applicable)
   - [ ] Create new documentation files if new features require documentation
   - [ ] Update documentation indexes (`prototype/docs/index.md` and `docs/index.md`)
   - [ ] Update cross-references between documentation files
   - [ ] Update "Last Updated" date in all modified documentation files

3. **Index Updates**:
   - [ ] Add new documentation files to appropriate index file
   - [ ] Update index entries if documentation structure changes
   - [ ] Ensure all documentation files are discoverable via index

4. **Code Comments & JSDoc**:
   - [ ] Update code comments if behavior changes
   - [ ] Update JSDoc comments for functions/components that change
   - [ ] Add comments for complex logic or non-obvious behavior

**When Changes Are Made**:

- **Code Changes**: Update relevant documentation immediately
- **Feature Additions**: Create/update documentation and add to index
- **API Changes**: Update API documentation and endpoint constants
- **Type Changes**: Update type definitions and related documentation
- **Rule Changes**: Update RULES.md and related documentation

**Documentation Update Checklist**:

- [ ] All affected documentation files are updated
- [ ] Documentation indexes are updated
- [ ] Cross-references are updated
- [ ] "Last Updated" dates are set to current date
- [ ] Code comments are updated (if applicable)
- [ ] README files are updated (if applicable)

**Failure to Update Documentation**:

- Documentation MUST be updated before considering changes complete
- Incomplete documentation updates are considered incomplete work
- Agents must update documentation as part of the change process, not as a separate step

#### 0.0.0.2 Post-Change Requirements

After code changes are made:

1. **Update Documentation Indexes**:
   - [ ] Add new files to `prototype/docs/index.md`
   - [ ] Add new files to `docs/index.md` (if applicable)
   - [ ] Update cross-references

2. **MANDATORY: Update Rules & Documentation**:
   - [ ] **CRITICAL**: Follow Section 0.0.0.3 "Mandatory Documentation Updates" for complete requirements
   - [ ] Update `prototype/RULES.md` if patterns, conventions, or requirements change
   - [ ] Update relevant documentation files in `prototype/docs/` directory
   - [ ] Update relevant documentation files in `docs/` directory (if applicable)
   - [ ] Create new documentation if new features require it
   - [ ] Update all "Last Updated" dates to current date
   - [ ] Update code comments and JSDoc if behavior changes

3. **Update Dates**:
   - [ ] Update "Last Updated" date in all modified documentation files
   - [ ] Update "Last Updated" date in RULES.md if rules change
   - [ ] Use format: "Month Day, Year" (e.g., "December 4, 2025")

4. **Run Verification**:
   - [ ] Run linter: `npm run lint`
   - [ ] Run type check: `npm run build` (or `tsc --noEmit`)
   - [ ] Verify no errors

5. **Document Changes**:

   - [ ] Document what was changed and why
   - [ ] Update relevant documentation files
   - [ ] Add code comments if needed
   - [ ] Ensure all changes are reflected in documentation

### 0.0.2 Agent OS Documentation Structure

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

## 1. Architecture & Separation Rules

### 1.1 Prototype and Elixir Apps Separation

- **CRITICAL**: The `prototype/` directory and any Elixir/Phoenix applications must maintain **fully separated folder structures**.
- **No shared code, dependencies, or folder structures** between prototype and Elixir apps.
- The prototype is a **standalone React application** that communicates with the Elixir backend via REST APIs or WebSockets only.

### 1.2 Independent Project Structure

The prototype must be completely self-contained:

- **Own build system**: Vite (not Mix)
- **Own dependencies**: `package.json` (not `mix.exs`)
- **Own deployment**: Netlify configuration (separate from Elixir deployment)
- **Own source code**: `prototype/src/` (no imports from Elixir apps)
- **Own configuration**: `vite.config.ts`, `tailwind.config.js`, `netlify.toml`
- **Own development server**: `prototype/server/` for local testing (optional, uses mock data)

### 1.3 Communication with Backend

- **API-based only**: All communication with Elixir backend must be via:
  - REST API endpoints
  - WebSocket connections (Phoenix Channels)
  - GraphQL (if implemented)
- **No direct code dependencies**: Never import Elixir modules, Mix dependencies, or Phoenix code.
- **API contracts**: Define and document API contracts separately; prototype consumes these contracts.

### 1.4 Folder Structure Boundaries

```text
BitNexus/
├── prototype/              # React prototype (THIS PROJECT)
│   ├── .agent-os/          # Agent OS documentation
│   │   └── product/        # Product mission, tech stack, roadmap
│   ├── src/                # React/TypeScript source
│   ├── server/             # Development server (optional, mock APIs)
│   ├── netlify/            # Netlify-specific files
│   │   └── functions/      # Netlify Functions (serverless, n8n integration)
│   ├── docs/               # Prototype documentation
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

### 1.5 Development Workflow

- **Independent development**: Prototype can be developed and deployed independently of Elixir apps.
- **Production-ready**: **NO MOCK DATA** - All features must connect to real Elixir backend APIs.
- **Development Server**: Optional `prototype/server/` for local testing with mock APIs (development only).
- **API integration**: All services must use real API calls to Elixir backend.
- **No build coupling**: Prototype builds do not depend on Elixir builds or vice versa.
- **Multi-tenant**: Prototype must support multi-tenant architecture with tenant isolation.
- **User Profiles**: Every user must have a profile automatically created on login.
- **Activity Tracking**: All user actions must be tracked and associated with their profile.

### 1.6 Version Control

- If using a monorepo, maintain clear boundaries:
  - Prototype changes do not affect Elixir apps
  - Elixir changes do not affect prototype
  - Shared documentation in `docs/` is the only cross-project dependency

---

## 2. Mobile-First Design Principles

### 2.1 Layout Priority

- **Primary**: Design and build for mobile screens first (320px–768px).
- **Secondary**: Enhance for tablet (768px–1024px) and desktop (1024px+) using responsive breakpoints.
- **Desktop Interface**: Desktop (1024px+) must have a **distinctly different interface** adapted for computer screens:
  - **Navigation**: Left sidebar with full menu (collapsible), top bar with NXC balance, notifications, user menu
  - **Layout**: Multi-column layouts, side-by-side panels, expanded data tables
  - **Interactions**: Hover states, keyboard shortcuts, context menus
  - **Visual Design**: More spacious, information-dense, optimized for mouse/keyboard

### 2.2 Responsive Breakpoints

- **Mobile**: < 768px (primary focus)
- **Tablet**: 768px–1023px
- **Desktop**: 1024px+ (distinct interface)

### 2.3 Touch Targets

- Minimum 44×44px for all interactive elements on mobile.
- Adequate spacing between touch targets (8px minimum).

---

## 3. Nexus OS Design System

### 3.1 Color Palette

- **Background**: Deep dark (`bg-bg-deep`: `#0a0e1a`)
- **Cards**: Dark with glassmorphism (`bg-bg-card`)
- **Primary**: Purple gradient (`from-purple-600 to-purple-500`)
- **Accent**: Cyan (`cyan-400`, `cyan-500`)
- **Neon Glow**: Use `text-shadow` and `box-shadow` for glow effects

### 3.2 Typography

- **Headings**: Bold, gradient text (`bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent`)
- **Body**: `text-white` or `text-gray-400` for secondary text
- **Font**: System fonts (sans-serif stack)

### 3.3 Visual Effects

- **Glassmorphism**: `backdrop-blur-xl` with semi-transparent backgrounds
- **Neon Glow**: Subtle glow on interactive elements
- **Gradients**: Purple-to-cyan gradients for primary actions

---

## 4. Component Structure

### 4.1 Component Organization

- **Pages**: `src/react-app/pages/` (one file per page)
- **Components**: `src/react-app/components/` (reusable UI components)
- **Services**: `src/react-app/services/` (API clients, business logic)
- **Hooks**: `src/react-app/hooks/` (custom React hooks)
- **Types**: `src/react-app/types/` (TypeScript interfaces and types)
- **Contexts**: `src/react-app/contexts/` (React Context providers)
- **Utils**: `src/react-app/utils/` (utility functions)
- **Constants**: `src/react-app/constants/` (application constants)

### 4.2 Component Patterns

- Use functional components with hooks.
- Keep components focused and single-purpose.
- Extract reusable logic into custom hooks.
- **State Management**:
  - Use `useState` for local component state.
  - Use Context API for global state (auth, theme, user data, tenant).
  - Avoid prop drilling beyond 2–3 levels.

### 4.3 Page Component Structure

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

### 4.4 Mobile Layout Pattern

- Use `p-4` for page padding.
- Use `pb-24` or `pb-20` to account for bottom navigation.
- Use `space-y-6` for vertical spacing between sections.
- Use card pattern: `bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-{color}-500/20`.

---

## 5. Navigation & Routing

### 5.1 Routing Structure

- Use React Router v6 with nested routes.
- Protected routes wrapped in `<ProtectedRoute>` component.
- Route paths match page names (kebab-case): `/dashboard`, `/creator`, `/alliance`.

### 5.2 Navigation Components

- **Mobile**: Bottom navigation bar (sticky, 5 core tabs).
- **Desktop**: Left sidebar (collapsible, full menu).
- Navigation should be consistent across all pages.

### 5.3 Page Transitions

- Use React Router's `<Navigate>` for programmatic navigation.
- Avoid full-page reloads; use client-side routing.

---

## 6. Key Features & Pages

### 6.1 Core Pages (12 Total)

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

### 6.2 Common Patterns Across Pages

- **Help/How-To Button**: Every major page should have a "How-To Guide" button that opens `SystemHelpModal`.
- **Analytics/Metrics Cards**: Use consistent metric display cards with gradient backgrounds.
- **Action Buttons**: Primary actions use gradient purple buttons, secondary use outlined cyan buttons.

### 6.3 Full Functionality Requirements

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

## 7. User Experience Guidelines

### 7.1 Zero-Friction Loop

The core user flow should be seamless:

1. Select product (Marketplace)
2. Generate content (Creator Command)
3. Deploy/Track (Affiliate Manager)
4. Optimize (Dashboard analytics)

### 7.2 Feedback & Status

- Use loading states: `isGenerating`, `isLoading` with visual indicators.
- Show success/error toasts or inline messages.
- Use terminal-style logs for AI operations (Creator Command).
- Real-time updates should feel smooth (subtle pulses, not jarring reloads).

### 7.3 Help System

- **How-To Button**: Present on every major page.
- **Help Bot**: Accessible from Dashboard (Fortuna Command).
- **Contextual Guidance**: Tooltips and inline help where appropriate.

---

## 8. Data & State Management

### 8.1 Authentication

- Use Context API for auth state (`AuthProvider`, `useAuth`).
- **Multi-Tenant Login**: Users must select a tenant during login (email/password or OAuth).
- **User Profiles**: Every user automatically gets a profile created on first login.
- **Profile Data**: Profiles include username, bio, social links, wallet address, 2FA settings.
- **Activity Tracking**: All authentication events are tracked (login, logout, token refresh).
- Protect routes with `<ProtectedRoute>` wrapper.
- Handle OAuth callbacks via `/auth/callback` with tenant context.

### 8.2 API Integration

- Create service modules in `src/react-app/services/`.
- Use async/await for API calls.
- Handle loading, error, and success states.

### 8.3 Production Data (NO MOCK DATA)

- **CRITICAL**: This is a production-ready prototype - **NO MOCK DATA ALLOWED in production**.
- **Development Server Exception**: The `prototype/server/` development server uses mock data for local testing. This is acceptable for development but must be replaced with real APIs in production.
- All data must come from real Elixir backend APIs in production.
- All API calls must be implemented and functional.
- Use proper error handling when APIs are unavailable (show error messages, not mock data).
- Structure TypeScript types to match actual API responses.

### 8.4 Multi-Tenant Architecture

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

## 9. Performance & Optimization

### 9.1 Code Splitting

- Use React.lazy() for route-level code splitting if needed.
- Keep initial bundle size small.

### 9.2 Image Optimization

- Use appropriate image formats (WebP when possible).
- Lazy load images below the fold.
- Use placeholder images for loading states.

### 9.3 Mobile Performance

- Minimize re-renders with `useMemo` and `useCallback` where appropriate.
- Avoid heavy computations on the main thread.
- Use CSS transforms for animations (GPU-accelerated).

---

## 10. Accessibility

### 10.1 Basic Requirements

- Maintain WCAG AA color contrast (even with neon/glow effects).
- Use semantic HTML (`<button>`, `<nav>`, `<main>`, etc.).
- Provide alt text for images.
- Support keyboard navigation on desktop.

### 10.2 Focus States

- Use visible focus outlines: `focus:outline-none focus:ring-2 focus:ring-{color}-500/20`.
- Match focus style to Nexus OS aesthetic (glow ring).

---

## 11. Code Style & Conventions

### 11.1 TypeScript

- Use explicit types for props, state, and function parameters.
- Avoid `any`; use `unknown` if type is truly unknown.
- Use interfaces for object shapes, types for unions/primitives.

### 11.2 Naming Conventions

- Components: PascalCase (`CreatorCommandPage.tsx`).
- Files: Match component name.
- Functions/variables: camelCase.
- Constants: UPPER_SNAKE_CASE or camelCase with `const`.

### 11.3 Imports

- Use path aliases (`@/react-app/...`) for cleaner imports.
- Group imports: React, third-party, local components, types.

### 11.4 Formatting

- Use Prettier or similar for consistent formatting.
- 2-space indentation.
- Trailing commas in multi-line objects/arrays.

---

## 12. Testing & Quality

### 12.1 Component Testing

- Test user interactions (clicks, form submissions).
- Test responsive behavior at key breakpoints.
- Test error states and loading states.

### 12.2 Visual Testing

- Verify design system consistency (colors, spacing, typography).
- Check mobile-first layout on actual devices or emulators.

---

## 13. Future Considerations

### 13.1 Real-Time Features

- When implementing real-time updates (leaderboards, Arena), use WebSockets or Server-Sent Events.
- Consider Phoenix Channels for production backend integration.

### 13.2 State Management

- If state becomes complex, consider Zustand or Redux Toolkit.
- Keep it simple for prototype; Context API is sufficient initially.

### 13.3 Backend Integration

- Structure API calls to be easily replaceable with real backend.
- Use consistent error handling patterns.
- Development server (`prototype/server/`) provides mock API responses that match expected backend schema.
- All API calls must support multi-tenant context and user profile association.

---

## 14. Mobile-First Checklist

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

## 15. Design System Reference

### 15.1 Button Styles

- **Primary**: `bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold py-4 rounded-xl transition-all`
- **Secondary**: `bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-500/50 text-cyan-400 font-semibold py-3 rounded-xl transition-all`
- **Tertiary**: `bg-gray-800/50 hover:bg-gray-800 border border-cyan-500/30 text-cyan-400 font-medium py-3 rounded-xl transition-all`

### 15.2 Card Styles

- **Standard Card**: `bg-gradient-to-br from-gray-900/80 to-gray-900/40 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/20 shadow-xl`
- **Metric Card**: `bg-gray-800/50 rounded-xl p-4 text-center`

### 15.3 Input Styles

- **Text Input**: `w-full bg-gray-800/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all`

---

## 16. Multi-Tenant Architecture

### 16.1 Tenant Management

- **Tenant Context**: Create `TenantProvider` context for managing current tenant.
- **Tenant Selection**: Users must select a tenant during login. Users can switch tenants if they have access to multiple.
- **Tenant Storage**: Store current tenant ID in localStorage/sessionStorage.
- **Tenant API Headers**: All API calls must include tenant context in headers.
- **JWT Tokens**: Include tenant ID and profile ID in JWT tokens.
- **Tenant Verification**: Authentication middleware verifies tenant access.

### 16.2 Tenant-Aware Services

- **API Client**: Base API client must include tenant header automatically.
- **Data Isolation**: All data fetching must be scoped to current tenant.
- **Tenant Switching**: When tenant changes, refresh all data and clear caches.
- **Profile Association**: All user actions are associated with their profile and tenant.

### 16.3 User Profiles

#### 16.3.1 Profile Structure

Every user has a comprehensive profile with the following fields:

**Basic Information:**

- `username`: Unique username within tenant
- `avatar`: Profile picture URL
- `bio`: User biography/description
- `email`: Contact email (can differ from user.email)
- `phoneNumber`: Contact phone number

**Address Information:**

- `address`: Complete address object with:
  - `street`: Street address
  - `city`: City
  - `state`: State/Province
  - `postalCode`: Postal/ZIP code
  - `country`: Country
  - `formatted`: Full formatted address string

**Professional Information:**

- `website`: Personal or business website
- `company`: Company name
- `jobTitle`: Job title or role

**Social & Financial:**

- `socialLinks`: Object with social media links (Twitter, LinkedIn, etc.)
- `walletAddress`: Cryptocurrency wallet address
- `paymentMethods`: Array of payment methods (bank accounts, PayPal, crypto wallets, Stripe, etc.)

**Security & Preferences:**

- `twoFactorEnabled`: 2FA status (required for Admin and Super Admin)
- `notificationsEnabled`: Global notification toggle
- `emailNotifications`: Email notification preference
- `smsNotifications`: SMS notification preference

**Localization:**

- `timezone`: User's timezone (e.g., 'America/New_York')
- `locale`: User's locale (e.g., 'en-US')

#### 16.3.2 Profile Management

- **Automatic Creation**: Every user gets a profile automatically created on first login with default values.
- **Profile Updates**: Users can update their profiles through the Profile page (`/profile`).
- **Tenant-Scoped**: Profiles are scoped to specific tenants.
- **Validation**: All profile fields are validated on update (phone format, email format, address completeness).
- **Privacy**: Users can control visibility of profile fields (public, tenant-only, private).

### 16.4 Activity Tracking

- **Comprehensive Logging**: All user actions must be tracked and logged.
- **Activity Types**: Login, profile views/updates, link creation/management, content generation, etc.
- **User Activity Log**: Each user has their own activity log (last 1000 entries).
- **Global Activity Log**: System-wide activity tracking for analytics.
- **Activity Access**: Users can view their activity via `/api/v1/profile/activity`.
- **Activity Data**: Includes user ID, tenant ID, action type, details, timestamp, IP, user agent.
- **Profile Association**: All activities are linked to user profiles.

### 16.5 Tenant Context Implementation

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

### 16.6 Multi-Tenant API Pattern

- All API endpoints must accept tenant context (via header or subdomain).
- Tenant ID should be included in all API requests: `X-Tenant-ID` header.
- Backend validates tenant access for authenticated user.

---

## 17. Desktop Interface Requirements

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

## 18. Production-Ready Requirements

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

## 19. Netlify Deployment & Hosting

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

```text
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

## 20. Self-Hosting & Development Server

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

## 21. Affiliate Link Management & Tracking (CRITICAL)

### 21.1 Core Requirements
- **Generate Unique Links**: The system must be able to generate unique, trackable affiliate links for each product and user.
- **Comprehensive Tracking**: Track all clicks, conversions, and commissions associated with each link in real-time.
- **Real-time Analytics**: Provide real-time and historical performance data for all affiliate links.
- **Link Customization**: Allow users to customize links (e.g., UTM parameters, vanity URLs, tags).
- **QR Code Generation**: Generate downloadable QR codes for each affiliate link.
- **Full History**: Maintain a complete history of link performance.
- **Link Management**: Enable users to edit, pause, resume, archive, and delete their affiliate links.

### 21.2 Base Affiliate Link System

**CRITICAL**: Products have system-level base affiliate links that users' links are derived from.

#### 21.2.1 Base Link Management

- **Super Admin Control**: Super Admins can create, update, delete, and manage all base affiliate links for all products.
- **Team Leader Control**: Team Leaders can create, update, delete, and manage base affiliate links for products in their alliances.
- **Product Association**: Each base link is associated with a specific product.
- **Invite Code Support**: Base links can include invite codes (e.g., XMEV: `https://www.xmev.io/ai?inviteCode=GJFRTAJE`).
- **Base URL Configuration**: Products define their base URL (e.g., `https://www.xmev.io/ai`).

#### 21.2.2 Link Rotation System

- **Rotation Enabled**: Base links can have rotation enabled with configurable parameters.
- **Max Uses**: Base links can have a maximum number of uses before rotation.
- **Rotation Threshold**: System can trigger new link creation at a percentage threshold (e.g., 80%).
- **Automatic Rotation**: When a base link reaches its threshold or max uses, the system automatically:
  1. Marks the current base link as `depleted`
  2. Selects the next available base link from the rotation pool
  3. If no base link is available, creates a new one (if auto-rotation is enabled)
  4. Updates all user links derived from the depleted base link to use the new base link
- **Usage Tracking**: System tracks `currentUses` for each base link (clicks or conversions).
- **Rotation Parameters**: Super Admins and Team Leaders can configure:
  - `maxUses`: Maximum number of uses (null = unlimited)
  - `rotationThreshold`: Percentage threshold (e.g., 80 = create new link at 80% usage)
  - `autoRotate`: Whether to automatically create new links when depleted

#### 21.2.3 User Link Generation from Base Links

- **Derived Links**: User affiliate links are derived from base affiliate links.
- **Base Link Selection**: When a user creates an affiliate link:
  1. System finds an active base link for the product
  2. If rotation is enabled, selects the base link with lowest usage
  3. Creates user link with `baseLinkId` reference
  4. User link inherits base URL and invite code from base link
- **Link Structure**: User links maintain reference to base link via `baseLinkId`.
- **Automatic Updates**: If base link rotates, user links automatically update to use new base link.

#### 21.2.4 Base Link API Endpoints

- `GET /api/v1/products/:id/base-links` - Get all base links for a product
- `POST /api/v1/products/:id/base-links` - Create new base link (Super Admin/Team Leader)
- `PUT /api/v1/base-links/:id` - Update base link (Super Admin/Team Leader)
- `DELETE /api/v1/base-links/:id` - Delete base link (Super Admin/Team Leader)
- `GET /api/v1/base-links/:id` - Get base link details
- `POST /api/v1/base-links/:id/rotate` - Manually trigger rotation (Super Admin/Team Leader)

### 21.3 Implementation Notes

- **Dedicated Service**: Implement a dedicated `AffiliateLinkService` to handle all link-related operations.
- **Base Link Service**: Implement `BaseAffiliateLinkService` for base link management.
- **Rotation Logic**: Implement automatic rotation logic that monitors base link usage and triggers rotation.
- **API Endpoints**: Backend must provide robust API endpoints for base link management, link generation, tracking data, and management.
- **Data Models**: Ensure clear data models for `BaseAffiliateLink`, `AffiliateLink`, `ClickEvent`, `ConversionEvent`, and `Commission`.
- **Performance**: Tracking system must be highly performant and scalable to handle high traffic volumes.
- **Security**: Protect against fraud and ensure data integrity for tracking.
- **Activity Tracking**: All link operations (create, update, pause, etc.) must be tracked in user activity logs.
- **Permission Checks**: Base link management requires Super Admin or Team Leader permissions.

---

## 22. Netlify Functions & n8n Integration

### 22.1 Netlify Functions Structure

**CRITICAL**: Netlify Functions enable serverless execution of n8n workflows triggered from frontend buttons.

#### 22.1.1 Folder Structure

```text
prototype/
├── netlify/
│   └── functions/
│       ├── generate-social-content.ts    # Generate social media content via n8n
│       ├── sync-contacts.ts               # Sync contacts from multiple sources
│       ├── compose-email.ts                # Compose email with video embedding
│       ├── generate-affiliate-link.ts     # Generate affiliate links
│       ├── send-outreach.ts               # Automated outreach and follow-ups
│       └── trigger-event.ts               # Event invitations and management
```

#### 22.1.2 Function Requirements

- **TypeScript**: All functions must be written in TypeScript
- **Error Handling**: Comprehensive error handling with proper HTTP status codes
- **Authentication**: Verify JWT tokens from requests
- **Multi-Tenant**: Include tenant context in all function calls
- **Activity Tracking**: Log all function executions to user activity logs
- **Response Format**: Return JSON responses with consistent structure

### 22.2 n8n Workflow Integration

#### 22.2.1 Workflow Trigger Pattern

```typescript
// Example: Generate social media content
export const handler = async (event: HandlerEvent) => {
  // 1. Authenticate request
  // 2. Extract user/tenant context
  // 3. Call n8n webhook endpoint
  // 4. Return workflow result
  // 5. Track activity
};
```

#### 22.2.2 n8n Webhook Configuration

- **Webhook URLs**: Store n8n webhook URLs in Netlify environment variables
- **Authentication**: Use API keys or tokens for n8n authentication
- **Payload Structure**: Send consistent payload structure to n8n
- **Error Handling**: Handle n8n workflow failures gracefully
- **Timeout Management**: Set appropriate timeouts for long-running workflows

### 22.3 Frontend Integration

#### 22.3.1 Button Trigger Pattern
```typescript
const handleGenerateContent = async () => {
  const response = await fetch('/.netlify/functions/generate-social-content', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${token}` },
    body: JSON.stringify({ productId, contentType, platform })
  });
  // Handle response
};
```

#### 22.3.2 User Experience
- **Loading States**: Show loading indicators during workflow execution
- **Progress Updates**: Use WebSocket or polling for long-running workflows
- **Error Messages**: Display user-friendly error messages
- **Success Feedback**: Confirm successful workflow execution

### 22.4 Supported n8n Workflows

- **Social Media Content Generation**: Generate content for Twitter, Instagram, TikTok, etc.
- **Contact Syncing**: Sync contacts from Google, Outlook, CRM systems
- **Email Composition**: Compose emails with video embedding and CTAs
- **Affiliate Link Generation**: Generate and customize affiliate links
- **Automated Outreach**: Send automated follow-ups and invitations
- **Event Management**: Create and manage events, send invitations

---

## 23. Alliance System (Product-Focused Groups)

### 23.1 Alliance Structure

**CRITICAL**: Alliances are product-focused groups where team members collaborate to sell specific products.

#### 23.1.1 Core Concepts

- **Product-Focused**: Each alliance is dedicated to selling one or more specific products
- **Group-Based**: Alliances work like groups with shared goals and collaboration
- **Team Leadership**: Team leaders can run and manage their alliances
- **Integrated Communication**: Alliances have connected forum posts and chat groups
- **Performance Tracking**: Track alliance metrics, team performance, and product sales

#### 23.1.2 Alliance Hierarchy

```text
Organization
  └── Product
      └── Alliance (Product-Focused Group)
          ├── Team Leader
          ├── Team Members
          ├── Forum Posts (Connected)
          ├── Chat Groups (Connected)
          └── Metrics (Product Sales, Team Performance)
```

### 23.2 Alliance Features

#### 23.2.1 Alliance Dashboard

- **All Alliances View**: Display all alliances user is part of (users can be in multiple alliances)
- **Alliance Metrics**: Show metrics for each alliance (sales, team size, performance, conversion rates)
- **Product Association**: Display which products each alliance is selling (primary and additional products)
- **Team Leader Info**: Show team leader information for each alliance
- **Quick Actions**: Join alliance, create alliance (Team Leaders), view alliance details, leave alliance
- **Status Indicators**: Show alliance status (active, recruiting, disbanded)

#### 23.2.2 Alliance Management (Team Leaders)

- **Create Alliance**: Team leaders can create new alliances for specific products
  - Select primary product from Marketplace
  - Add additional products (optional)
  - Set name, description, and initial settings
  - Alliance automatically gets forum and chat IDs
- **Manage Members**: Add/remove team members, assign roles, view member stats
- **View Metrics**: Track alliance performance, product sales, team metrics, conversion rates
- **Coordinate Activities**: Use forum and chat to coordinate team efforts
- **Product Assignment**: Assign products to alliance members
- **Status Management**: Change alliance status (active, recruiting, disbanded)

#### 23.2.3 Alliance Integration

- **Forum Integration**: Forum posts are connected to specific alliances via `forumId`
- **Chat Integration**: Alliance-specific chat groups (`chatId`) for real-time collaboration
- **Event Integration**: Alliance events and webinars
- **Resource Sharing**: Share resources, strategies, and best practices within alliance
- **Multi-Alliance Support**: Users can be members of multiple alliances simultaneously

#### 23.2.4 Alliance Data Model

- **Alliance Type**: Includes `id`, `name`, `description`, `productId`, `productIds[]`, `leaderId`, `status`, `forumId`, `chatId`, `metrics`, `memberCount`
- **AllianceMetrics Type**: Includes `totalSales`, `teamVolume`, `activeMembers`, `totalEarnings`, `conversionRate`, `averageOrderValue`, `lastActivityAt`
- **AllianceMember Type**: Includes `id`, `allianceId`, `userId`, `role` (leader/member), `tier`, `volume`, `earnings`, `status`, `joinedAt`, `lastActivityAt`

#### 23.2.5 Alliance API Endpoints

- `GET /api/v1/alliances` - List all alliances user is member of
- `GET /api/v1/alliances/:id` - Get alliance details
- `POST /api/v1/alliances` - Create alliance (Team Leaders only)
- `PUT /api/v1/alliances/:id` - Update alliance (Team Leader only)
- `DELETE /api/v1/alliances/:id` - Delete alliance (Team Leader only)
- `POST /api/v1/alliances/:id/join` - Join alliance
- `POST /api/v1/alliances/:id/leave` - Leave alliance
- `GET /api/v1/alliances/:id/members` - Get alliance members
- `POST /api/v1/alliances/:id/members` - Add member (Team Leader only)
- `DELETE /api/v1/alliances/:id/members/:memberId` - Remove member (Team Leader only)
- `GET /api/v1/alliances/:id/metrics` - Get alliance metrics

### 23.3 Resource Flow

#### 23.3.1 Flow Structure

```text
Organization → Product → User → Products
```

#### 23.3.2 Flow Components

- **Organization**: Top-level entity managing multiple products
- **Product**: Specific product being sold by alliances
- **User**: Individual affiliate marketer or team member
- **Products**: Multiple products user can access through their alliances

#### 23.3.3 Implementation

- **Organization Management**: Manage organizations and their products
- **Product Assignment**: Assign products to users through alliances
- **User Access**: Users access products through their alliance memberships
- **Product Metrics**: Track product performance across organizations and users
- **Multi-Alliance Membership**: Users can join multiple alliances for different products
- **Alliance Service**: Complete service layer with CRUD operations, member management, and metrics
- **Server Implementation**: Full backend API with mock data for development and testing

---

## 24. Forum System (Fully Functional)

### 24.1 Forum Requirements

**CRITICAL**: The Alliance Forum must be a fully functional forum system integrated with alliances.

#### 24.1.1 Core Features

- **Thread Creation**: Users can create discussion threads
- **Replies**: Users can reply to threads and other replies
- **Tags**: Threads can be tagged for categorization
- **Filtering**: Filter threads by alliance, tag, author, date
- **Search**: Full-text search across all forum content
- **Exhorts**: Custom like/reaction system (🔥)
- **Alliance Connection**: Threads are connected to specific alliances
- **User Profiles**: Link to user profiles from posts

### 24.2 Forum Structure

#### 24.2.1 Thread Organization

- **Alliance-Specific**: Threads belong to specific alliances
- **Categories**: Organize threads by category (General, Strategy, Support, etc.)
- **Tags**: Multiple tags per thread for flexible categorization
- **Sticky Threads**: Important threads can be pinned
- **Locked Threads**: Moderators can lock threads

#### 24.2.2 Post Features

- **Rich Text**: Support for markdown, links, images
- **Editing**: Users can edit their own posts (marked as edited)
- **Deletion**: Users can delete their own posts (or Team Leaders can delete any)
- **Nested Replies**: Users can reply to posts to create nested conversations (`parentPostId`)
- **Moderation**: Team leaders and moderators can moderate content
- **Notifications**: Notify users of replies and mentions (future feature)

### 24.3 Forum-Alliance Integration

#### 24.3.1 Connection Points
- **Alliance Forum Tab**: Each alliance has a dedicated forum (`forumId` in alliance)
- **Thread Association**: Threads are associated with specific forums and alliances (`forumId`, `allianceId`)
- **Access Control**: Only alliance members can view/post in alliance forums
- **Automatic Forum Creation**: Forums are automatically created when alliances are created

#### 24.3.2 Navigation
- **From Alliance Page**: Direct link to alliance forum
- **From Forum Page**: Filter by alliance, view all alliances
- **Breadcrumbs**: Clear navigation showing alliance → forum → thread

#### 24.3.3 Implementation Status
- **Forum Data Model**: Complete with Forum, ForumThread, ForumPost, ForumTag, ForumExhort types
- **Forum Service**: Complete service layer with CRUD operations, search, filtering, exhorts
- **Server Implementation**: Full backend API with 15+ endpoints, mock data, access control
- **Alliance Integration**: Forums automatically linked to alliances, access control based on membership
- **Moderation**: Team leaders can pin, lock, edit, and delete threads/posts in their alliance forums

---

## 25. Multi-Product & Multi-Platform API Integration

**CRITICAL**: The system must integrate with multiple external APIs to provide comprehensive functionality. See `prototype/docs/api-integrations.md` for detailed integration guide.

### 25.1 API Integration Requirements

**CRITICAL**: System must handle APIs from different products and platforms to show unified metrics.

#### 25.1.1 Supported Integrations
- **Affiliate Products**: Multiple affiliate product APIs (various platforms)
- **Social Media Platforms**: Twitter, Instagram, TikTok, Facebook, LinkedIn, YouTube
- **Email Platforms**: Gmail, Outlook, SendGrid, Mailgun
- **Calendar Platforms**: Google Calendar, Outlook Calendar
- **CRM Systems**: Various CRM APIs for contact management
- **Analytics Platforms**: Google Analytics, custom analytics APIs

### 25.2 Unified Metrics Dashboard

#### 25.2.1 Metrics Aggregation
- **Product Metrics**: Aggregate metrics from all connected products
- **Platform Metrics**: Aggregate metrics from all connected platforms
- **Real-Time Updates**: Real-time or near-real-time metric updates
- **Historical Data**: Historical performance data across all sources
- **Comparative Analysis**: Compare performance across products and platforms

#### 25.2.2 Dashboard Features
- **Unified View**: Single dashboard showing all metrics
- **Filtering**: Filter by product, platform, date range, alliance
- **Grouping**: Group metrics by product, platform, or alliance
- **Export**: Export metrics data for analysis
- **Visualizations**: Charts and graphs for metric visualization

### 25.3 API Management

#### 25.3.1 Connection Management
- **Add Connections**: Users can add API connections for products/platforms
- **OAuth Integration**: Secure OAuth flow for platform connections
- **API Key Management**: Secure storage of API keys and credentials
- **Connection Status**: Show connection status and health
- **Reconnection**: Handle connection failures and reconnection

#### 25.3.2 Rate Limiting & Error Handling
- **Rate Limiting**: Respect API rate limits and implement throttling
- **Error Handling**: Graceful handling of API errors
- **Retry Logic**: Automatic retry for transient failures
- **Fallback Data**: Use cached data when APIs are unavailable
- **Monitoring**: Monitor API health and performance

**Documentation**: See `prototype/docs/api-integrations.md` for comprehensive external API integration guide including OAuth flows, API key management, rate limiting, error handling, and connection management.

---

## 26. Social Platform Integration

### 26.1 Social Platform Connections

**CRITICAL**: Users must be able to connect all their social platforms to push content automatically.

#### 26.1.1 Supported Platforms
- **Twitter/X**: OAuth connection, post tweets, schedule posts
- **Instagram**: OAuth connection, post images/videos, stories
- **TikTok**: OAuth connection, post videos
- **Facebook**: OAuth connection, post to pages/groups
- **LinkedIn**: OAuth connection, post updates, articles
- **YouTube**: OAuth connection, upload videos, manage channel

### 26.2 Content Push Automation

#### 26.2.1 Automated Posting
- **Multi-Platform Posting**: Post to multiple platforms simultaneously
- **Platform-Specific Formatting**: Format content for each platform's requirements
- **Scheduling**: Schedule posts for future publication
- **Content Adaptation**: Adapt content (text, images, videos) for each platform
- **Hashtag Management**: Platform-specific hashtag strategies

#### 26.2.2 Content Management
- **Content Library**: Store generated content for reuse
- **Content Templates**: Templates for different content types
- **A/B Testing**: Test different content variations
- **Performance Tracking**: Track content performance across platforms

### 26.3 Social Media Metrics

#### 26.3.1 Performance Tracking
- **Engagement Metrics**: Likes, shares, comments, views
- **Reach Metrics**: Impressions, reach, followers
- **Conversion Metrics**: Clicks, conversions from social posts
- **Platform Comparison**: Compare performance across platforms
- **Best Performing Content**: Identify top-performing content

---

## 27. Contact Management & Outreach Workflow

### 27.1 Contact Syncing

#### 27.1.1 Contact Sources
- **Social Media**: Sync contacts from connected social platforms
- **Email Providers**: Sync contacts from Gmail, Outlook
- **CRM Systems**: Sync contacts from CRM platforms
- **Manual Import**: CSV import for contacts
- **Unified Contact List**: Merge contacts from all sources

#### 27.1.2 Contact Management
- **Auto-Select**: Select multiple contacts from synced sources
- **Contact Groups**: Organize contacts into groups
- **Contact Tags**: Tag contacts for segmentation
- **Duplicate Detection**: Detect and merge duplicate contacts
- **Contact Enrichment**: Enrich contact data with additional information

### 27.2 Email Composition Workflow

#### 27.2.1 Email Features
- **Rich Text Editor**: Compose emails with rich text formatting
- **Video Embedding**: Embed video snippets in emails
- **CTA Buttons**: Add call-to-action buttons (meeting, signup, webinar, product links)
- **Personalization**: Personalize emails with contact data
- **Template Library**: Pre-built email templates

#### 27.2.2 CTA Management
- **Meeting Invitation**: Link to calendar picker for meeting scheduling
- **Signup Page**: Link to signup/registration pages
- **Online Webinar**: Link to webinar registration pages
- **Product Links**: Link to product pages and affiliate links
- **Custom CTAs**: Create custom CTA buttons with custom links

### 27.3 Automated Outreach

#### 27.3.1 Follow-Up Sequences
- **Automated Follow-Ups**: Send automated follow-up emails
- **Sequence Templates**: Pre-built follow-up sequences
- **Timing Control**: Control timing between follow-ups
- **Conditional Logic**: Send follow-ups based on recipient actions
- **Unsubscribe Management**: Handle unsubscribe requests

#### 27.3.2 Event Invitations
- **Event Creation**: Create events and webinars
- **Automated Invitations**: Send automated event invitations
- **Calendar Integration**: Add events to calendars
- **RSVP Tracking**: Track RSVPs and attendance
- **Event Reminders**: Send reminder emails before events

---

## 28. Subscription & Onboarding Workflow

### 28.1 Free Demo → $49 Subscription

#### 28.1.1 Demo Flow
- **Free Demo Access**: Provide free demo access with limited features
- **Demo Duration**: Time-limited demo period
- **Feature Limitations**: Restrict certain features in demo mode
- **Upgrade Prompts**: Prompt users to upgrade to full subscription

#### 28.1.2 Subscription Flow
- **$49 Subscription**: Monthly or annual subscription option
- **Payment Processing**: Secure payment processing (Stripe, PayPal)
- **Subscription Management**: Manage subscriptions, upgrades, downgrades
- **Feature Gating**: Restrict features based on subscription level
- **Trial Period**: Optional trial period before charging

### 28.2 Onboarding Workflow

#### 28.2.1 Guided Onboarding
- **Step-by-Step Guide**: Guide users through system setup
- **Contact Syncing**: Help users sync contacts from multiple sources
- **Social Platform Connection**: Guide users to connect social platforms
- **First Content Generation**: Help users generate their first content
- **First Email**: Guide users to compose and send their first email
- **Affiliate Link Creation**: Help users create their first affiliate link

#### 28.2.2 Workflow Steps
1. **Free Demo**: User starts with free demo access
2. **Contact Syncing**: Sync contacts from multiple sources
3. **Content Generation**: Generate social media content
4. **Email Composition**: Compose email with video and CTAs
5. **CTA Setup**: Set up CTAs (calendar, webinar, product links)
6. **Automated Outreach**: Set up automated follow-ups
7. **Affiliate Links**: Generate affiliate links
8. **Subscription**: Upgrade to $49 subscription for full access

---

## 29. User Roles & Permissions

### 29.1 User Role Types

#### 29.1.1 Team Leader
- **Alliance Management**: Can create and manage alliances
- **Team Management**: Can add/remove team members, assign roles
- **Forum Moderation**: Can moderate forum posts in their alliances
- **Metrics Access**: Can view alliance and team metrics
- **Product Assignment**: Can assign products to alliance members
- **Event Management**: Can create and manage alliance events

#### 29.1.2 Affiliate Marketer
- **Content Creation**: Can generate content and create affiliate links
- **Social Posting**: Can post to connected social platforms
- **Email Sending**: Can compose and send emails
- **Contact Management**: Can manage contacts and outreach
- **Performance Tracking**: Can view their own performance metrics
- **Alliance Participation**: Can join alliances and participate in forums

#### 29.1.3 Network Builder
- **Organization Management**: Can manage organizations and products
- **Multi-Alliance View**: Can view all alliances and their metrics
- **Product Management**: Can manage products and assign to alliances
- **Analytics Access**: Can view organization-wide analytics
- **User Management**: Can manage users within their organization

#### 29.1.4 Admin
- **Tenant Management**: Can manage tenants and tenant settings
- **User Management**: Can manage users within their assigned tenants
- **Content Moderation**: Can moderate content across assigned tenants
- **Analytics Access**: Can view analytics for assigned tenants
- **Feature Configuration**: Can configure features for assigned tenants
- **2FA Required**: Two-factor authentication is mandatory for Admin accounts

#### 29.1.5 Newbie
- **Limited Access**: New users start with Newbie role
- **Onboarding**: Guided onboarding experience
- **Basic Features**: Access to basic features only
- **Upgrade Path**: Can upgrade to Affiliate Marketer after completing onboarding
- **Restricted Actions**: Some actions may be restricted until upgrade

#### 29.1.6 Free User
- **Free Tier Access**: Users on the free tier with limited functionality
- **Read-Only Access**: Can view content, products, and educational materials
- **No Affiliate Links**: Cannot create or manage affiliate links
- **Limited Social Posting**: Restricted social media posting capabilities
- **No Email Sending**: Cannot send marketing emails or outreach
- **Academy Access**: Can access educational content and Academy materials
- **Forum Participation**: Can view and participate in forum discussions (read-only or limited posting)
- **Upgrade Path**: Can upgrade to paid subscription ($49/month) to unlock full features
- **Feature Gating**: Many features are gated behind subscription upgrade prompts

#### 29.1.7 Super Admin (Developers/System Owners Only)

**CRITICAL**: Super Admin role is **ONLY** for developers and system owners. This role provides unrestricted system-wide access.

**Super Admin Capabilities:**
- **System-Wide Access**: Access to all tenants, users, alliances, and data across the entire system
- **User Management**: Create, edit, delete, suspend, and manage all users across all tenants
- **Tenant Management**: Create, edit, delete, and configure all tenants
- **System Configuration**: Configure system-wide settings, features, and limits
- **Product Management**: Create, edit, delete, and manage all products across all tenants
- **Alliance Management**: View and manage all alliances across all tenants
- **Forum Moderation**: Moderate all forum content across all tenants
- **Analytics Access**: Access to system-wide analytics and metrics
- **API Management**: Manage API connections, webhooks, and integrations
- **Activity Logs**: Access to all activity logs across all tenants
- **Security Management**: Manage security settings, audit logs, and access controls
- **Database Access**: Direct access to system data (via admin APIs)
- **Feature Flags**: Enable/disable features system-wide
- **Billing Management**: Manage subscriptions, payments, and billing across all tenants
- **Support Tools**: Access to support tools and user assistance features

**Super Admin Restrictions:**
- **Secure Access**: Super Admin access requires additional authentication (2FA mandatory)
- **Audit Logging**: All Super Admin actions are logged with full audit trail
- **IP Whitelisting**: Super Admin access can be restricted to specific IP addresses
- **Session Management**: Super Admin sessions have shorter timeout periods
- **Activity Monitoring**: All Super Admin activity is monitored and flagged for review

**Super Admin Authentication:**
- **Additional Verification**: Super Admin login requires additional verification step
- **2FA Required**: Two-factor authentication is mandatory for Super Admin accounts
- **Secure Tokens**: Super Admin tokens have enhanced security and shorter expiration
- **Access Logging**: All Super Admin login attempts are logged with IP and device info

**Super Admin Dashboard:**

- **System Overview**: System-wide metrics, user counts, activity summaries
- **User Management**: Search, filter, and manage all users
- **Tenant Management**: View and manage all tenants
- **System Health**: Monitor system health, performance, and errors
- **Configuration**: System-wide configuration and feature flags
- **Analytics**: System-wide analytics and reporting
- **Audit Logs**: View and search all audit logs

### 29.2 Permission System

#### 29.2.1 Role-Based Access Control

- **Feature Access**: Different features available based on role
- **Data Access**: Access to data based on role and alliance membership
- **Action Permissions**: Permissions for actions (create, edit, delete)
- **Alliance Scoping**: Permissions scoped to specific alliances
- **Super Admin Override**: Super Admin has unrestricted access to all features and data

#### 29.2.2 Permission Checks

- **Frontend Checks**: UI elements hidden/shown based on permissions
- **Backend Validation**: All API endpoints validate permissions
- **Activity Logging**: All permission checks logged for audit
- **Super Admin Bypass**: Super Admin can bypass all permission checks (with audit logging)

#### 29.2.3 Super Admin Security

- **Access Control**: Super Admin access is restricted to developers/system owners only
- **Account Creation**: Super Admin accounts can only be created by existing Super Admins or system initialization
- **Role Assignment**: Super Admin role cannot be assigned through normal user flows
- **Audit Requirements**: All Super Admin actions require full audit logging
- **Session Security**: Enhanced session security for Super Admin accounts

### 29.3 Permission System Implementation

#### 29.3.1 Permission Types

The system uses granular permissions for feature access:
- **Alliance Permissions**: `alliance:create`, `alliance:update`, `alliance:delete`, `alliance:view`, `alliance:join`, `alliance:leave`, `alliance:manage_members`, `alliance:view_metrics`
- **Forum Permissions**: `forum:create_thread`, `forum:update_thread`, `forum:delete_thread`, `forum:pin_thread`, `forum:lock_thread`, `forum:create_post`, `forum:update_post`, `forum:delete_post`, `forum:moderate`
- **Affiliate Permissions**: `affiliate:create_link`, `affiliate:update_link`, `affiliate:delete_link`, `affiliate:view_analytics`
- **Content Permissions**: `content:generate`, `content:post_social`, `content:compose_email`
- **Contact Permissions**: `contacts:sync`, `contacts:manage`, `contacts:view`
- **Outreach Permissions**: `outreach:send_email`, `outreach:create_sequence`, `outreach:manage_sequences`
- **Event Permissions**: `events:create`, `events:manage`, `events:view`
- **User Management**: `users:view`, `users:manage`, `users:delete`
- **Tenant Management**: `tenant:manage`, `tenant:view_all`
- **Product Management**: `products:manage`, `products:view`
- **Analytics Permissions**: `analytics:view_own`, `analytics:view_alliance`, `analytics:view_all`

#### 29.3.2 Permission Utilities
- **Frontend**: `src/react-app/utils/permissions.ts` - Comprehensive permission checking utilities
- **React Hook**: `src/react-app/hooks/usePermissions.ts` - React hook for component permission checks
- **Backend Validation**: All API endpoints validate permissions server-side
- **Permission Mapping**: Role-based permission mapping defined in `permissions.ts`

#### 29.3.3 Usage in Components
```typescript
import { usePermissions } from '@/react-app/hooks/usePermissions';

function MyComponent() {
  const { canCreateAlliance, hasPermission } = usePermissions();
  
  if (canCreateAlliance()) {
    // Show create alliance button
  }
  
  if (hasPermission('forum:moderate')) {
    // Show moderation tools
  }
}
```

#### 29.3.4 Backend Permission Validation
- All API endpoints check user roles and permissions
- Permission checks are performed before allowing actions
- Permission violations return 403 Forbidden status
- All permission checks are logged for audit

---

## 30. Documentation Indexing & Tracking

### 30.1 Documentation Index Requirements

**CRITICAL**: All documentation files MUST be indexed in the appropriate index files so agents can find everything they need to do their work.

#### 30.1.1 Index Files

The following index files track all documentation:

1. **`prototype/docs/index.md`**:
   - **Purpose**: Index for all prototype-specific documentation
   - **Scope**: All documentation files in `prototype/docs/` directory
   - **Update Required**: Every time a new documentation file is created or a major section is added
   - **Format**: Organized by category (Core, Development, Integration, Educational, System Features, Critical Features)

2. **`docs/index.md`**:
   - **Purpose**: Index for all project-level documentation
   - **Scope**: All documentation files in `docs/` directory
   - **Update Required**: Every time a new documentation file is created in `docs/`
   - **Format**: Organized by category (Agent OS, Product & UX, Technical Stack, Rules)

#### 30.1.2 Index Update Rules

**MANDATORY**: When creating or modifying documentation:

1. **New Documentation File**:
   - [ ] Add entry to appropriate index file (`prototype/docs/index.md` or `docs/index.md`)
   - [ ] Include file path, title, and brief description
   - [ ] Categorize appropriately
   - [ ] Add cross-references if needed

2. **Modified Documentation File**:
   - [ ] Update "Last Updated" date in the documentation file
   - [ ] Update index entry if title or description changes
   - [ ] Update cross-references if structure changes

3. **Deleted Documentation File**:
   - [ ] Remove entry from index file
   - [ ] Update cross-references in other documents
   - [ ] Document reason for deletion (if applicable)

#### 30.1.3 Index Structure Requirements

Index files MUST include:

- **Clear Categories**: Organize documents by purpose (Core, Development, Features, etc.)
- **File Paths**: Relative paths to documentation files
- **Descriptions**: Brief description of what each document contains
- **Cross-References**: Links to related documentation
- **Last Updated Date**: Current date when index is updated

#### 30.1.4 Agent Discovery

**Purpose**: Index files enable agents to:
- Discover all available documentation
- Understand the documentation structure
- Find relevant information quickly
- Track what documentation exists
- Understand relationships between documents

**Agent Workflow**:
1. Agent reads index file to discover available documentation
2. Agent selects relevant documentation files based on task
3. Agent reads documentation to understand requirements
4. Agent implements changes following documentation
5. **MANDATORY**: Agent updates documentation following Section 0.0.0.3 and Section 30.2 requirements
6. Agent updates index if new documentation is created
7. Agent updates "Last Updated" dates in all modified files

### 30.2 Documentation Updates

**MANDATORY**: When ANY changes have been made to code, features, or system behavior, agents MUST update rules and documentation. This is not optional—it is a required part of every change.

**What Must Be Updated**:

1. **Rules Files**:
   - [ ] Update `prototype/RULES.md` if patterns, conventions, or requirements change
   - [ ] Update `docs/rules.md` if project-level rules change (if applicable)
   - [ ] Add new sections if new features or systems are introduced
   - [ ] Update existing sections if behavior or requirements change
   - [ ] Update "Last Updated" date to current date

2. **Documentation Files**:
   - [ ] Update relevant documentation files in `prototype/docs/` directory
   - [ ] Update relevant documentation files in `docs/` directory (if applicable)
   - [ ] Create new documentation files if new features require documentation
   - [ ] **CRITICAL: Update Documentation Index**: Add new documentation files to `prototype/docs/index.md` or `docs/index.md`
   - [ ] Update cross-references between documentation files
   - [ ] Update "Last Updated" date in all modified documentation files

3. **Code Documentation**:
   - [ ] Document component props in JSDoc comments
   - [ ] Update code comments if behavior changes
   - [ ] Update JSDoc comments for functions/components that change
   - [ ] Add comments for complex logic or non-obvious behavior

4. **Configuration & Setup**:
   - [ ] Keep README.md updated with setup instructions
   - [ ] Update Netlify configuration if deployment requirements change
   - [ ] Update server documentation if development server changes

5. **Dates**:
   - [ ] **CRITICAL: Always Update Dates**: When making any changes to documentation or code, always update the "Last Updated" date to the current date (format: "Month Day, Year", e.g., "December 4, 2025")
   - [ ] Update dates in all modified files, not just the primary file

**Update Process**:
- Documentation updates MUST happen as part of the change, not as a separate step
- All affected documentation files must be updated before changes are considered complete
- Documentation indexes must be updated to ensure discoverability
- Cross-references must be updated to maintain documentation integrity

**Failure to Update Documentation**:
- Incomplete documentation updates are considered incomplete work
- Changes are not considered complete until documentation is updated
- Agents must update documentation as part of the change process

---

**Last Updated**: December 4, 2025

## 31. User Registration & Role Assignment

### 31.1 User Registration

- **Registration Endpoint**: `POST /api/v1/auth/register` - Complete user registration with tenant selection
- **Registration Page**: `/register` - Full registration UI with form validation
- **Automatic Profile Creation**: Profiles are automatically created upon successful registration
- **Default Role**: New users are assigned the `newbie` role by default
- **Tenant Selection**: Users must select a tenant during registration
- **Password Requirements**: Minimum 8 characters with validation
- **Activity Tracking**: All registrations are tracked in activity logs

### 31.2 Role Assignment

- **Role Assignment Endpoint**: `PUT /api/v1/users/:userId/role` - Admin-only role assignment
- **Permission Requirements**: Only `admin` and `super_admin` roles can assign roles
- **Super Admin Restriction**: Only Super Admins can assign the `super_admin` role
- **2FA Enforcement**: Admin and Super Admin roles automatically require 2FA
- **Activity Tracking**: All role assignments are tracked with audit trail
- **Supported Roles**: All 7 roles (super_admin, admin, network_builder, team_leader, affiliate_marketer, newbie, free_user)

### 31.3 Profile Management Enhancements

- **Comprehensive Profile Page**: Tabbed interface with all profile fields
- **Activity Log Viewer**: Integrated activity log display in Profile page
- **Edit Mode**: Toggle edit mode for profile updates
- **Form Validation**: Real-time validation for all profile fields
- **Address Management**: Full address form with auto-formatting
- **Payment Methods**: Display and management of payment methods
- **Security Settings**: 2FA, notifications, timezone, locale management

**Last Updated**: December 4, 2025

**Development Planning**: For comprehensive production build plan with all phases, timelines, and requirements, see `prototype/docs/build-plan.md`. This document provides detailed breakdown of all 12 development phases, infrastructure setup, security requirements, testing strategy, and deployment plan.

**IMPORTANT**:

- Always update the "Last Updated" date when making changes to this document or any documentation files. Use format: "Month Day, Year" (e.g., "December 4, 2025").
- **CRITICAL**: All documentation files MUST be indexed in `prototype/docs/index.md` or `docs/index.md` so agents can discover and use them.
- **MANDATORY**: Agents MUST complete the verification checklist (Section 0.0.0.1) before making any code changes.
- **MANDATORY**: When ANY changes have been made, agents MUST update rules and documentation. This is a required part of every change, not optional.

**Maintained By**: Development Team  
**Reference Docs**: `docs/bitnexus-master-spec.md`, `docs/bitnexus-prd.md`, `docs/bitnexus-ui-ux-spec.md`  
**Build Plan**: See `prototype/docs/build-plan.md` for comprehensive production build plan with all phases and requirements  
**Hosting**: Netlify (www.netlify.com)  
**Development Server**: `prototype/server/` for local testing with mock APIs  
**Key Features**: 
- Multi-tenant architecture with tenant isolation
- Comprehensive user profiles (phone, address, payment methods, preferences)
- Seven user roles (Super Admin, Admin, Network Builder, Team Leader, Affiliate Marketer, Newbie, Free User)
- Comprehensive role-based permissions system with granular permission checks
- Alliance system with product-focused groups, team leaders, member management, forums, and metrics
- Fully functional forum system with threads, nested replies, tags, search, exhorts (🔥), and alliance integration
- **Base affiliate link system** with automatic rotation, invite code support, and centralized management (Super Admin/Team Leader)
- Comprehensive affiliate link tracking, analytics, and management
- Comprehensive activity tracking for all user actions
- Netlify Functions integration with n8n workflows
- **External API integrations** for multi-product metrics, social media platforms, contact management, calendar, and email services (see `prototype/docs/api-integrations.md`)
- **Product scraping and grading system** for automated product information extraction and quality assessment (see `prototype/docs/product-scraping.md`)
