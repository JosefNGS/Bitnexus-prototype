# BitNexus Documentation Index

> **Note**: This documentation follows the **Agent OS** structure. The primary product documentation is located in `.agent-os/product/` and should be used as the source of truth for product planning and development.

---

## 0. Agent OS Product Documentation (Primary Source)

**Location**: `.agent-os/product/`

- `.agent-os/product/mission.md`  
  - **Product Mission**  
  - Product vision, users, problems, differentiators, and key features. This is the primary source for understanding what BitNexus is and why it exists.

- `.agent-os/product/tech-stack.md`  
  - **Technical Stack**  
  - Complete technical architecture, frameworks, dependencies, and infrastructure. This consolidates and updates the technical stack documentation.

- `.agent-os/product/roadmap.md`  
  - **Product Roadmap**  
  - Development phases, features, dependencies, and progress tracking. Use this to understand the development plan and priorities.

**Before starting any feature:**

- Read relevant sections from `.agent-os/product/mission.md` and `.agent-os/product/tech-stack.md`
- Check `.agent-os/product/roadmap.md` for feature placement and dependencies
- Ensure feature aligns with product mission and technical constraints

---

## 1. Product & UX (Reference Documentation)

These documents provide detailed specifications and historical context. For current product information, refer to `.agent-os/product/mission.md`.

- `bitnexus-prd.md`  
  - **BitNexus Command Center – Product Requirements Document (PRD)**  
  - High-level product description, goals, personas, core value props, and key surfaces.  
  - **Status**: Reference document. See `.agent-os/product/mission.md` for current product vision.

- `bitnexus-master-spec.md`  
  - **Master Specification**  
  - Nexus OS design system summary, navigation architecture, and detailed breakdown of the 12 main pages.  
  - **Status**: Active specification for UI/UX design.

- `bitnexus-ui-ux-spec.md`  
  - **UI/UX Specification (Nexus OS)**  
  - Visual system (color, type, effects), layout rules, and UX patterns for core screens (Fortuna, Creator, Marketplace, Alliance, Arena).  
  - **Status**: Active specification for UI/UX implementation.

- `bitnexus-chat-export.md`  
  - **Chat Export Spec**  
  - Consolidated content from architecture/product discussions captured during ideation.  
  - **Status**: Historical context only, not a normative spec.

---

## 2. Technical Stack (Reference Documentation)

These documents provide detailed technical specifications. For current technical architecture, refer to `.agent-os/product/tech-stack.md`.

- `bitnexus-tech-stack-part1.md`  
  - **Technical Stack – Part 1: Architecture Overview & Core Services**  
  - Go + n8n architecture, stack overview, and primary backend application structure.  
  - **Status**: Reference document. See `.agent-os/product/tech-stack.md` for current architecture.

- `bitnexus-tech-stack-part2.md`  
  - **Technical Stack – Part 2: Concurrency & Real-time Architecture**  
  - Go concurrency patterns, WebSocket architecture, and real-time features.  
  - **Status**: Reference document. See `.agent-os/product/tech-stack.md` for current architecture.

- `bitnexus-tech-stack-part3.md`  
  - **Technical Stack – Part 3: n8n Automation Workflows**  
  - Detailed n8n workflows for marketing automation, commission processing, AI pipelines, and lifecycle automation.  
  - **Status**: Active specification for n8n workflows.

- `bitnexus-tech-stack-part4.md`  
  - **Technical Stack – Part 4: Database Schema, Security & DevOps**  
  - PostgreSQL/Timescale schemas, Redis caching strategy, security architecture, Docker/Kubernetes deployment.  
  - **Status**: Active specification for database and infrastructure.

---

## 3. Rules & Conventions

- `rules.md`  
  - **Engineering & Documentation Rules**  
  - Source-of-truth guidelines for architecture decisions, language priority (Go-primary, Elixir-optional), coding standards, and documentation practices.  
  - **Status**: Active rules and conventions.

---

## 4. How to Use This Index

**For Product Planning & Development:**

1. Start with **`.agent-os/product/mission.md`** to understand **what** BitNexus is and why it exists.
2. Review **`.agent-os/product/tech-stack.md`** to understand **how** it is built.
3. Check **`.agent-os/product/roadmap.md`** for development phases and priorities.
4. Refer to **UI/UX Spec** (`bitnexus-ui-ux-spec.md` and `bitnexus-master-spec.md`) when designing or implementing interfaces.
5. Use **Rules** (`rules.md`) as the reference for any architectural or style decision.

**For Detailed Reference:**

- Use the **Tech Stack Part 1–4** series for detailed technical specifications.
- Use **PRD** and **Master Spec** for detailed product and UX specifications.
- Use **Chat Export** only for historical context, not as a normative spec.

**Agent OS Structure:**

- `.agent-os/product/` - Product mission, tech stack, roadmap (primary source)
- `.agent-os/instructions/` - Development workflows (if applicable)
- `.agent-os/standards/` - Code style guides and best practices (if applicable)
- `.agent-os/specs/` - Feature specifications (if applicable)
- `.agent-os/recaps/` - Completion summaries (if applicable)

---

**MANDATORY Documentation Updates**: When ANY changes are made to code, features, or system behavior, agents MUST update rules and documentation. This is not optional—it is a required part of every change. See `prototype/RULES.md` Section 0.0.0.3 and Section 30.2 for detailed requirements.

**Last Updated**: December 4, 2025
