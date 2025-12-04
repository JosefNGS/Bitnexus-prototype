# BitNexus Prototype Documentation

Welcome to the BitNexus Command Center React Prototype documentation.

## Overview

This is a mobile-first React application built with TypeScript, Vite, and Tailwind CSS. The prototype serves as a standalone frontend that communicates with the Elixir/Phoenix backend via REST APIs and WebSockets.

## Primary Purpose

### Educational Guide & Onboarding Platform

The **first deployment** of this prototype serves as a **comprehensive educational guide** for users to learn:

- **How to use the BitNexus system**: Complete tutorials on all tools and features
- **Passive income strategies**: Different methods and approaches to generate passive income
- **Economic freedom path**: Step-by-step guidance to become economically free
- **Tool mastery**: Deep dives into each tool and how to use it effectively

### Future Vision

- **Foundation for multiple applications**: This prototype establishes the foundation for a suite of applications
- **Continuous learning**: Each new application builds upon the knowledge base
- **Critical mission**: Help users understand different tools and "how-tos" to generate passive income and achieve economic freedom

## Documentation Structure

### Core Documentation

- **[Architecture](./architecture.md)** - System architecture, design patterns, and technical decisions
- **[Folder Structure](./folder-structure.md)** - Detailed project structure and organization
- **[Component Guide](./component-guide.md)** - Component patterns, structure, and best practices
- **[Component Library Summary](./component-library-summary.md)** - Quick reference for all reusable components
- **[Documentation Updates](./DOCUMENTATION_UPDATES.md)** - Recent documentation changes and updates

### Development

- **[Development Guide](./development-guide.md)** - Setup, workflow, and development practices
- **[State Management](./state-management.md)** - State management patterns and Context API usage
- **[Styling Guide](./styling-guide.md)** - Design system, Tailwind usage, and Nexus OS styling

### Integration & Deployment

- **[API Integration](./api-integration.md)** - Backend API communication patterns and contracts
- **[API Integrations](./api-integrations.md)** - External API integrations (multi-product, multi-platform, social media, etc.)
- **[Google OAuth](./google-oauth.md)** - Google OAuth 2.0 integration guide for authentication
- **[Deployment Guide](./deployment-guide.md)** - Netlify deployment and production setup
- **[Development Server](./development-server.md)** - Self-hosting server with mock APIs for testing
- **[n8n Integrations](./n8n-integrations.md)** - n8n workflow automation integration guide
- **[n8n Workflow Setup](./n8n-workflow-setup.md)** - Detailed n8n workflow configuration and setup instructions
- **[Build Plan](./build-plan.md)** - Comprehensive production build plan with all phases and requirements

### Educational & Onboarding

- **[Educational Guide](./educational-guide.md)** - Educational mission, content structure, and onboarding flows
- **[Academy System](./academy-system.md)** - Academy features, Zoom meetings, courses, and learning content
- **[Multi-Tenant Architecture](./multi-tenant.md)** - Multi-tenant support, tenant management, user profiles, and roles
- **[Desktop Interface](./desktop-interface.md)** - Desktop-specific layouts and interactions

### System Features

- **[Alliance System](./alliance-system.md)** - Product-focused groups with team leaders, member management, forums, and metrics
- **[Forum System](./forum-system.md)** - Fully functional forum with threads, replies, tags, search, and alliance integration
- **[Permissions System](./permissions-system.md)** - Role-based access control with granular permissions for all features
- **[Activity Tracking](./activity-tracking.md)** - Comprehensive activity tracking system with user activity logs and audit trails
- **[Product Scraping & Grading](./product-scraping.md)** - Automated product information scraping and grading system
- **[Potential Repositories](./potential-repos.md)** - GitHub repositories and libraries for forum, chat, and alliance features

### Critical Features

- **[Affiliate Link Management & Tracking](./affiliate-links.md)** - **CRITICAL**: Complete affiliate link generation, tracking, and analytics system with base affiliate link management and automatic rotation
- **[Alliance System](./alliance-system.md)** - Product-focused groups with team leaders, member management, forums, and metrics
- **[Forum System](./forum-system.md)** - Fully functional forum with threads, replies, tags, search, and alliance integration
- **[User Profiles](./user-profiles.md)** - Comprehensive user profiles with contact info, addresses, payment methods, preferences, and activity log viewer
- **[User Registration](./user-profiles.md#user-registration)** - User registration system with tenant selection and automatic profile creation
- **[Role Assignment](./permissions-system.md#role-assignment)** - Admin role assignment system for managing user roles

## Quick Start

### Option 1: With Development Server (Recommended for Testing)

1. **Install React dependencies:**

   ```bash
   npm install
   ```

2. **Start the mock API server:**

   ```bash
   cd server
   npm install
   npm run dev
   ```

3. **Configure React app** (create `.env` in prototype root):

   ```env
   VITE_API_URL=http://localhost:3001
   ```

4. **Start React dev server** (in another terminal):

   ```bash
   npm run dev
   ```

5. **Login with demo credentials:**

   - Email: `demo@bitnexus.com`
   - Password: `demo123`

### Option 2: With Real Backend

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure API URL** in `.env`:

   ```env
   VITE_API_URL=https://your-backend-api.com
   ```

3. **Start development server:**

   ```bash
   npm run dev
   ```

4. **Build for production:**

   ```bash
   npm run build
   ```

## Key Principles

- **Mobile-First**: All designs start with mobile (320px+) and enhance for larger screens
- **Separation**: Prototype is completely independent from Elixir apps
- **API-Based**: All backend communication via REST/WebSocket APIs
- **Type Safety**: Full TypeScript coverage for type safety
- **Design System**: Consistent Nexus OS design system throughout
- **Multi-Tenant**: Full multi-tenant support with tenant isolation
- **Role-Based Access**: Seven user roles (Super Admin, Admin, Network Builder, Team Leader, Affiliate Marketer, Newbie, Free User)
- **Comprehensive Profiles**: User profiles include contact info, addresses, payment methods, and preferences

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

## Project Status

This is a **production-ready prototype** application. All features connect to real Elixir backend APIs with no mock data. The first deployment serves as an educational guide and onboarding platform, with the Academy system providing live Zoom meetings, courses, and learning content for users to master the platform and achieve economic freedom.

## Related Documentation

- [Prototype Rules](../RULES.md) - Development rules and guidelines
- [Main Project Rules](../../docs/rules.md) - Overall project engineering rules
- [Master Specification](../../docs/bitnexus-master-spec.md) - Product specification
- [UI/UX Specification](../../docs/bitnexus-ui-ux-spec.md) - Design system details

---

**Last Updated**: December 4, 2025  
**Version**: 1.3

## Documentation Index Maintenance

**CRITICAL**: This index file tracks ALL documentation in the `prototype/docs/` directory. When creating new documentation files:

1. **Add Entry**: Add a new entry to the appropriate category above
2. **Include Path**: Use relative path format `./filename.md`
3. **Add Description**: Provide a brief description of the document's contents
4. **Update Date**: Update "Last Updated" date when index is modified
5. **Cross-Reference**: Add links to related documentation if needed

**Agent Discovery**: Agents use this index to discover all available documentation. Ensure all documentation files are listed here.

**MANDATORY Documentation Updates**: When ANY changes are made to code, features, or system behavior, agents MUST update rules and documentation. This is not optional—it is a required part of every change. See `../RULES.md` Section 0.0.0.3 and Section 30.2 for detailed requirements.
