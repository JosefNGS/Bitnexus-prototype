# BitNexus – Engineering & Documentation Rules

## 1. Architecture Rules

- **Primary backend**: **Elixir/Phoenix**  
  - All core domains (auth, users, bots, marketplace, alliance, payments, messaging, analytics, notifications) live in the Phoenix umbrella apps.  
  - Real-time features use **Phoenix Channels + Presence**.

- **Prototype and Elixir apps separation**:
  - The **`prototype/`** directory and any **Elixir/Phoenix** applications must maintain **fully separated folder structures**.
  - **No shared code, dependencies, or folder structures** between prototype and Elixir apps.
  - The prototype is a standalone React application that communicates with Elixir backend via REST APIs or WebSockets.
  - Each project has its own:
    - Build system (Vite for prototype, Mix for Elixir)
    - Dependency management (`package.json` vs `mix.exs`)
    - Deployment configuration (Netlify for prototype, separate for Elixir)
    - Git repository structure (if using monorepo, maintain clear boundaries)
  - **Folder structure example**:

    ```text
    BitNexus/
    ├── prototype/          # React/TypeScript prototype (standalone)
    │   ├── src/
    │   ├── package.json
    │   └── netlify.toml
    ├── apps/               # Elixir/Phoenix umbrella apps (if applicable)
    │   ├── bitnexus_web/
    │   ├── bitnexus_core/
    │   └── mix.exs
    └── docs/               # Shared documentation only
    ```

  - **Communication**: Prototype and Elixir apps communicate via well-defined API contracts (REST, GraphQL, or WebSocket protocols).
  - **No direct imports**: Prototype code must never import Elixir modules or vice versa.

- **Jobs & workflows**:
  - Use **Oban** for in-app background jobs (commissions, analytics, health checks).  
  - Use **n8n** for cross-system workflows (AI pipelines, marketing automation, lifecycle campaigns).

- **Datastores & infra**:
  - Primary DB: **PostgreSQL + TimescaleDB** (as defined in `bitnexus-tech-stack-part4.md`).  
  - Cache & queues: **Redis**.  
  - Search: **Meilisearch**.  
  - Storage & delivery: **S3 + CloudFront**.

- **Go usage (optional, not default)**:
  - Go may be introduced **only** for:
    - High-throughput, isolated workers.
    - Specialized microservices that are clearly decoupled.  
  - Any Go service must:
    - Treat Phoenix as the **source of truth** (call back via internal APIs).  
    - Reuse the same data models and events (no divergent business rules).

---

### 2. Language & Framework Priority

- When choosing implementation language for new backend features:
  - **First choice**: Elixir/Phoenix + Oban.  
  - **Second choice**: Extend existing Phoenix umbrella apps, not new services.  
  - **Only if justified**: Add Go, and document rationale in `rules.md` (below the “Go usage” section).

- Frontend:
  - Preferred: Phoenix LiveView or a SPA that adheres to the **Nexus OS** design system (`bitnexus-ui-ux-spec.md`).  
  - All UI must respect the UX flows and visual rules in the UI/UX spec.

---

### 3. Documentation Rules

- **Single source of truth**:
  - Product intent & surfaces: `bitnexus-prd.md`, `bitnexus-master-spec.md`.  
  - Architecture & infra: `bitnexus-tech-stack-part1..4.md`.  
  - UI & visual system: `bitnexus-ui-ux-spec.md`.  
  - Conventions: `rules.md` (this file).

- **When editing docs**:
  - Keep Elixir/Phoenix as **primary**; mark any Go content as **optional** or “future extension”.  
  - Avoid duplicating the same definition in multiple files; link to the canonical doc instead.  
  - Update `docs/index.md` when adding a new top-level doc.

- **Versioning**:
  - Bump the `Version` field when making **breaking** conceptual changes (e.g., changing architecture, data model, or key flows).  
  - Add a short “Changes” note at the top if a document’s version increases.

---

### 4. Coding & Style (High-Level)

- **Elixir**
  - Follow standard community style: `mix format`, idiomatic module naming, small pure functions where possible.  
  - Keep Phoenix controllers thin; move business logic into context/domain modules.  
  - Use descriptive names for PubSub topics and Channels (`dashboard:*`, `leaderboard:*`, `messaging:*`, `notifications:*`).

- **Go (if used)**
  - Use modules under `bitnexus-go/` and a clear package layout (`cmd/`, `internal/`).  
  - Prefer composition over inheritance, keep packages small and focused.  
  - Mirror the same conceptual boundaries as the Phoenix apps (users, bots, marketplace, etc.).

---

### 5. Decision-Making

- **Default**: If a new decision conflicts with this file, **update `rules.md` first**, then implement.  
- **Record deviations**:
  - For each non-trivial deviation (e.g., introducing a new service, major schema change), add a short subsection at the bottom of this file:
    - `#### Decision YYYY-MM-DD – <Title>`  
    - Context, decision, rationale, and implications.

---

### 6. Current Open Questions (To Be Decided)

- Exact split between:
  - Phoenix LiveView vs. SPA for the first production UI.  
  - How much of Secure Comms E2E encryption is handled in client vs. server.

These should be resolved and recorded here before building those subsystems at full scale.

---

**Last Updated**: December 4, 2025

**Note**: For prototype-specific rules and mandatory documentation update requirements, see `prototype/RULES.md` Section 0.0.0.3 and Section 30.2.
