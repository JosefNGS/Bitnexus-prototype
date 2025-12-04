# Desktop Interface Guide

## Overview

While the BitNexus prototype is **mobile-first**, the desktop interface (1024px+) provides a **distinctly different experience** optimized for computer screens with expanded layouts, multi-column views, and enhanced interactions.

## Layout Structure

### Desktop Layout (1024px+)

```
┌─────────────────────────────────────────────────────────┐
│ Top Bar: NXC | Notifications | Search | User Menu      │
├──────────┬──────────────────────────────────────────────┤
│          │                                               │
│ Sidebar  │          Main Content Area                    │
│ (Left)   │          (Multi-column layouts)               │
│          │                                               │
│ - Arena  │          ┌──────────┬──────────┐            │
│ - Fortuna│          │  Panel 1 │ Panel 2 │            │
│ - Creator │          └──────────┴──────────┘            │
│ - Market │                                               │
│ - Alliance│          ┌────────────────────┐             │
│ - Comms  │          │   Full Width Panel │             │
│ - Academy│          └────────────────────┘             │
│ - Profile│                                               │
│          │                                               │
└──────────┴──────────────────────────────────────────────┘
```

### Mobile Layout (< 768px)

```
┌─────────────────────────────┐
│ Top Bar: Title | NXC | Menu │
├─────────────────────────────┤
│                             │
│     Main Content            │
│     (Single column)         │
│                             │
│                             │
│                             │
│                             │
│                             │
├─────────────────────────────┤
│ [Arena] [Fortuna] [Creator] │
│ [Alliance] [Comms]          │
└─────────────────────────────┘
```

## Navigation

### Desktop Sidebar

**Location**: Left side, fixed position

**Structure**:
```tsx
<aside className="fixed left-0 top-0 h-full w-64 bg-bg-card border-r border-purple-500/20">
  <nav className="p-4 space-y-2">
    <NavItem icon={<ArenaIcon />} label="Arena" to="/" />
    <NavItem icon={<FortunaIcon />} label="Fortuna" to="/dashboard" />
    <NavItem icon={<CreatorIcon />} label="Creator" to="/creator" />
    {/* ... more items */}
  </nav>
</aside>
```

**Features**:
- Collapsible (icon-only mode)
- Active state highlighting
- Hover effects
- Keyboard navigation support

### Mobile Bottom Navigation

**Location**: Bottom, fixed position

**Structure**:
```tsx
<nav className="fixed bottom-0 left-0 right-0 bg-bg-card border-t border-purple-500/20">
  <div className="flex justify-around py-2">
    <NavButton icon={<ArenaIcon />} label="Arena" to="/" />
    <NavButton icon={<FortunaIcon />} label="Fortuna" to="/dashboard" />
    {/* ... 5 core tabs */}
  </div>
</nav>
```

## Responsive Breakpoints

### Breakpoint Strategy

```typescript
// Tailwind breakpoints
const breakpoints = {
  sm: '640px',   // Small tablets
  md: '768px',   // Tablets
  lg: '1024px',  // Desktop (major layout change)
  xl: '1280px',  // Large desktop
  '2xl': '1536px' // Extra large
};
```

### Layout Switching

```tsx
// Conditional rendering based on screen size
export default function MainLayout() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  return (
    <div>
      {isDesktop ? <DesktopSidebar /> : <MobileBottomNav />}
      <main className={isDesktop ? 'ml-64' : 'pb-20'}>
        <Outlet />
      </main>
    </div>
  );
}
```

## Desktop Components

### Data Tables

Desktop-optimized tables with full features:

```tsx
<table className="w-full">
  <thead>
    <tr>
      <th className="text-left p-4">Product</th>
      <th className="text-right p-4">Clicks</th>
      <th className="text-right p-4">Conversions</th>
      <th className="text-right p-4">Revenue</th>
      <th className="text-center p-4">Actions</th>
    </tr>
  </thead>
  <tbody>
    {/* Sortable, filterable rows */}
  </tbody>
</table>
```

### Split Views

Side-by-side panels for detail views:

```tsx
<div className="grid grid-cols-2 gap-6">
  <div className="bg-bg-card rounded-xl p-6">
    {/* List view */}
  </div>
  <div className="bg-bg-card rounded-xl p-6">
    {/* Detail view */}
  </div>
</div>
```

### Multi-Column Layouts

```tsx
// Dashboard example
<div className="grid grid-cols-3 gap-6">
  <MetricCard title="NXC Balance" value="1,247" />
  <MetricCard title="Daily ROI" value="12.5%" />
  <MetricCard title="Active Offers" value="8" />
</div>

<div className="grid grid-cols-2 gap-6 mt-6">
  <div className="col-span-1">
    {/* Best performing offers */}
  </div>
  <div className="col-span-1">
    {/* Alliance snapshot */}
  </div>
</div>
```

## Desktop-Specific Features

### Hover States

Rich hover interactions:

```tsx
<button className="
  transition-all duration-200
  hover:bg-purple-500/20
  hover:border-purple-500/50
  hover:shadow-[0_0_15px_rgba(124,58,237,0.3)]
">
  Hover me
</button>
```

### Keyboard Navigation

Support keyboard shortcuts:

```tsx
useEffect(() => {
  const handleKeyPress = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey) {
      switch (e.key) {
        case 'k':
          e.preventDefault();
          openSearch();
          break;
        case 'b':
          e.preventDefault();
          toggleSidebar();
          break;
      }
    }
  };

  window.addEventListener('keydown', handleKeyPress);
  return () => window.removeEventListener('keydown', handleKeyPress);
}, []);
```

### Context Menus

Right-click menus (future enhancement):

```tsx
<div
  onContextMenu={(e) => {
    e.preventDefault();
    showContextMenu(e.clientX, e.clientY);
  }}
>
  Right-click me
</div>
```

## Page-Specific Desktop Layouts

### Dashboard (Desktop)

```
┌─────────────────────────────────────────────┐
│ Hero: NXC Balance | Daily ROI | Quick Actions│
├──────────────────┬───────────────────────────┤
│ Metric Grid      │ Best Performing Offers   │
│ (3 columns)      │                          │
├──────────────────┼───────────────────────────┤
│ Alliance Snapshot│ Arena Preview            │
└──────────────────┴───────────────────────────┘
```

### Creator Command (Desktop)

```
┌──────────────┬──────────────────────────────┐
│ Left Panel:  │ Right Panel:                 │
│ - Product    │ - Generated Content         │
│   Selector   │ - History                   │
│ - Channel    │ - Terminal Log              │
│   Presets    │ - Actions                   │
│ - Controls   │                             │
└──────────────┴──────────────────────────────┘
```

### Marketplace (Desktop)

```
┌──────────────┬──────────────────────────────┐
│ Filters      │ Product Grid                 │
│ (Sidebar)    │ (3-4 columns)                │
│              │                              │
│ - Grade      │ [Card] [Card] [Card]        │
│ - Category   │ [Card] [Card] [Card]        │
│ - Payout     │                              │
└──────────────┴──────────────────────────────┘
```

## Implementation Pattern

### Responsive Component

```tsx
export default function ResponsiveComponent() {
  return (
    <>
      {/* Mobile layout */}
      <div className="lg:hidden">
        <MobileLayout />
      </div>

      {/* Desktop layout */}
      <div className="hidden lg:block">
        <DesktopLayout />
      </div>
    </>
  );
}
```

### Conditional Classes

```tsx
<div className="
  p-4 pb-24          // Mobile padding + bottom nav space
  lg:p-8 lg:pb-8     // Desktop padding, no bottom nav
  space-y-6          // Mobile spacing
  lg:space-y-8       // Desktop spacing
  lg:grid lg:grid-cols-2 lg:gap-8  // Desktop grid
">
  {/* Content */}
</div>
```

## Best Practices

1. **Mobile-First**: Build mobile layout first, then enhance for desktop.
2. **Distinct Interfaces**: Desktop should feel different, not just scaled mobile.
3. **Progressive Enhancement**: Add desktop features without breaking mobile.
4. **Touch vs Mouse**: Optimize interactions for each input method.
5. **Information Density**: Desktop can show more information at once.
6. **Keyboard Support**: Support keyboard navigation on desktop.

---

**Related Documentation**:
- [Component Guide](./component-guide.md)
- [Styling Guide](./styling-guide.md)
- [RULES.md](../RULES.md) - Section 16: Desktop Interface Requirements

---

**Last Updated**: December 4, 2025

