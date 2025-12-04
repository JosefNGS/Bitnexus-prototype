## BitNexus Command Center – UI/UX Specification (Nexus OS)

### 1. Design Principles

- **Theme**: Cyber-Wealth / Future-Industrial.  
- **Core Vibe**: “A high-tech command center for financial domination.”  
- **Goals**:
  - Make money and performance **feel like a game HUD** (Fortuna, Arena, Alliance).
  - Keep users in **flow** (select product → generate content → deploy → track → optimize).
  - Maintain **clarity under high information density** (leaderboards, metrics, feeds).

---

### 2. Visual System – Nexus OS

#### 2.1 Color Palette

- **Backgrounds**
  - `Bg-Deep`: `#030712` (main app background)
  - `Bg-Card`: `#111827`
  - `Bg-Elevated`: `#1f2937`
- **Primary Brand**
  - `Nexus-Purple`: `#7c3aed`
  - `Nexus-Glow`: `#8b5cf6`
- **Functional Accents**
  - `Wealth-Gold`: `#fbbf24` (earnings, high-value items)
  - `Signal-Green`: `#10b981` (success, online, “good” states)
  - `Alert-Red`: `#ef4444` (errors, risk, negative deltas)
  - `Tech-Cyan`: `#06b6d4` (AI, automation, data streams)

Usage:

- Backgrounds: Deep for canvas, Card/Elevated for surfaces and modules.  
- Primary: CTAs, primary nav active states, core highlights.  
- Accents: Use sparingly for **status and meaning**, not decoration.

#### 2.2 Typography

- **Headings**: Space Grotesk / Syne – futuristic, bold, slightly condensed.
  - Use for command titles (`Fortuna`, `Arena`, `Creator`, `Alliance`) and key metrics.
- **Body**: Inter / Plus Jakarta Sans – clean, highly legible, optimized for UI.
  - Use for forms, descriptions, table cells, content.

Type scale (example):

- H1: 32–36px, H2: 24–28px, H3: 18–20px.  
- Body: 14–16px, Caption: 12–13px.

#### 2.3 Effects & Motion

- **Glassmorphism**
  - Applied to sidebar, modals, and overlay cards.
  - `backdrop-filter: blur(12px)` with subtle border and inner shadow.
- **Neon Glow**
  - Applied to primary buttons and active tabs:
    - Example: `box-shadow: 0 0 15px rgba(124, 58, 237, 0.4)`.
  - Use sparingly to highlight **focus and interaction**, not everywhere.
- **Motion**
  - Short, easing-based transitions for hover, active, and panel changes.
  - Avoid large, blocking animations; favor “HUD blips” and small glows.

---

### 3. Layout & Navigation

#### 3.1 Global Layout

- **Desktop**
  - Left **Command Sidebar**:
    - Icons + labels for: Arena, Fortuna, Creator, Marketplace, Alliance, Comms, Academy, Profile, Settings.
  - Top Bar:
    - NXC balance chip, notifications, user avatar, quick actions (search/help).
  - Content Area:
    - Card grid or split views depending on command.

- **Mobile**
  - Sticky **Bottom Navigation**:
    - Tabs: Arena, Fortuna, Creator, Alliance, Comms.
  - Top bar kept minimal (page title + NXC + overflow menu).

#### 3.2 Page-Level Structure

Each command uses a consistent internal grid:

- Left/Top: **Primary metric stack** (hero card, main KPIs).  
- Right/Below: **Secondary panels** (lists, tables, feeds).  
- Persistent **Help affordance** (How-To button or Launch Help Bot entry).

---

### 4. Key Screens – UX Patterns

#### 4.1 Fortuna Command (Dashboard)

**Purpose**: Money HUD + personal performance cockpit.

Layout:

- **Hero Strip**:
  - NXC balance chip, daily ROI (gauge or delta), quick actions (“Top Up”, “Withdraw”).
- **Metric Tiles**:
  - Daily/weekly earnings, active offers, AI credits used, commissions today.
- **Panels**:
  - “Best-Performing Offers”: list with grade badge and quick jump to Creator.
  - “Alliance Snapshot”: team volume, current tier, progress bar.
  - “Arena Preview”: rank, streaks.
- **Help**:
  - Launch Help Bot floating button or sidebar; can explain any metric when clicked.

Interaction:

- Tiles and rows are **clickable**, leading to relevant deep-dive views (Affiliate Manager, Marketplace, Alliance).
- Data updates in real time or near-real time (subtle refresh pulses, not jarring reloads).

#### 4.2 Creator Command (Nexus AI Studio)

**Purpose**: Generate conversion-optimized content fast.

Layout:

- Left panel:
  - Product selector (from Marketplace), channel presets (TikTok, IG Reels, Shorts, Email, Blog, X).
  - Controls for tone, length, audience.
- Right/main panel:
  - Generated asset tabs (Script, Caption, Hook, Thumbnail prompt, Email, etc.).
  - History dropdown/list for previous generations.

UX specifics:

- Show **NXC cost** per generation clearly and update the user’s NXC chip in real time.
- Make “Copy” / “Send to…” the primary actions; secondary: edit, save to library.
- Use a **terminal-style log** section for nerds who want to see AI prompts/actions.

#### 4.3 Marketplace (Bot Hub)

**Purpose**: Discover and select offers to deploy.

Layout:

- Filters bar:
  - Grade (S–F), category, payout, trending, “My Offers”.
- Product cards/list:
  - Grade badge, name, payout %, brief description, key KPIs (EPC, conversion rate).
- Detail drawer/page:
  - Funnel snapshots, historical performance charts, example creatives, terms.

UX:

- Clear “Get Link” and “Generate Assets in Creator” actions on each product.
- Show performance in a **grade + metric** combo, avoid raw numbers only.

#### 4.4 Alliance Command

**Purpose**: Manage downline and team performance.

Core components:

- Tier ladder visualization with current progress.
- Team tree or list view with search and filters.
- Live commission ticker + summary.
- “Host Meeting” and “Broadcast to Alliance Forum” shortcuts.

UX:

- Focus on **contextualizing numbers**: use progress bars, status chips, and ranks.
- Provide **ready-to-use assets** (invitation links, scripts) close to actions.

#### 4.5 Global Arena

**Purpose**: Gamified view of the network and global performance.

Elements:

- Leaderboards (earnings, volume, growth, NXC burned, streaks).
- Market pulse indicators (up/down arrows, volatility meter).
- Live feed for notable events (rank-ups, big sales, team milestones).

UX:

- Emphasize **competition and momentum**, but keep controls simple:
  - Filter by timeframe, metric, tier.
  - One-click drill into a user’s public profile or Alliance view (where allowed).

---

### 5. Interaction & Microcopy Guidelines

- **Tone**: Confident, “ops room”, but not cringe or scammy.
  - Avoid over-the-top hype in core UI copy; keep hype for marketing pages.
- **Actions**:
  - Prefer **verbs** on buttons: “Generate Pack”, “Deploy Campaign”, “Top Up NXC”.
  - Use confirmations only for destructive or costly actions (large NXC spend).
- **Feedback**:
  - Use toasts and in-place status messages.
  - For big events (tier up, large commission), use **celebration overlays** in Arena/Fortuna.

---

### 6. Responsive & Accessibility Considerations

- Minimum tap targets: 44×44px on mobile.  
- Maintain **color contrast** for text (WCAG AA) even with neon/glow.
- Support keyboard navigation on desktop; focus outlines should match the Nexus OS style (glow ring).
- Keep heavy tables scrollable and summarize key metrics at the top on small screens.

---

### 7. Implementation Notes

- This UI/UX spec is **paired** with:
  - `bitnexus-master-spec.md` (12 pages & flows).  
  - `bitnexus-prd.md` (product intent & KPIs).  
  - Tech stack parts 1–4 (backend, workflows, DB, security, DevOps).
- Frontend implementation can be:
  - Phoenix LiveView, or
  - SPA (e.g. React/Tailwind) consuming the Phoenix API, as long as the Nexus OS design system is preserved.




