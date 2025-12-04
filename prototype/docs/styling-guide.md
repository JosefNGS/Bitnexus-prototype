# Styling Guide

## Overview

The BitNexus prototype uses **Tailwind CSS** with a custom design system called **Nexus OS**. This guide covers styling patterns, design system usage, and best practices.

## Design System (Nexus OS)

### Color Palette

Defined in `tailwind.config.js`:

```javascript
colors: {
  'bg-deep': '#030712',        // Main background
  'bg-card': '#111827',        // Card backgrounds
  'bg-elevated': '#1f2937',    // Elevated surfaces
  'nexus-purple': '#7c3aed',   // Primary brand
  'nexus-glow': '#8b5cf6',     // Glow effects
  'wealth-gold': '#fbbf24',    // Earnings, high-value
  'signal-green': '#10b981',   // Success, online
  'alert-red': '#ef4444',      // Errors, warnings
  'tech-cyan': '#06b6d4',      // AI, automation
}
```

### Typography

- **Headings**: `font-heading` (Space Grotesk/Syne)
- **Body**: `font-body` (Inter/Plus Jakarta Sans)

### Visual Effects

- **Glassmorphism**: `backdrop-blur-xl bg-gray-900/80`
- **Neon Glow**: `shadow-[0_0_15px_rgba(124,58,237,0.4)]`

## Common Patterns

### Cards

```tsx
<div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 
                backdrop-blur-xl rounded-2xl p-6 
                border border-purple-500/20 shadow-xl">
  {/* Card content */}
</div>
```

### Buttons

**Primary**:
```tsx
<button className="bg-gradient-to-r from-purple-600 to-purple-500 
                   hover:from-purple-500 hover:to-purple-600 
                   text-white font-semibold py-4 rounded-xl 
                   transition-all">
  Primary Action
</button>
```

**Secondary**:
```tsx
<button className="bg-cyan-500/20 border border-cyan-500/30 
                   hover:border-cyan-500/50 text-cyan-400 
                   font-semibold py-3 rounded-xl transition-all">
  Secondary Action
</button>
```

### Inputs

```tsx
<input className="w-full bg-gray-800/50 border border-cyan-500/30 
                  rounded-xl px-4 py-3 text-white 
                  focus:outline-none focus:border-cyan-500 
                  focus:ring-2 focus:ring-cyan-500/20 transition-all" />
```

### Metrics

```tsx
<div className="bg-gray-800/50 rounded-xl p-4 text-center">
  <div className="text-3xl font-bold text-cyan-400 mb-1">1,247</div>
  <div className="text-gray-400 text-sm">Total Clicks</div>
</div>
```

## Mobile-First Approach

Always start with mobile styles, then enhance:

```tsx
<div className="p-4 md:p-6 lg:p-8">
  <h1 className="text-2xl md:text-3xl lg:text-4xl">Title</h1>
</div>
```

## Responsive Breakpoints

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

## Best Practices

1. **Use Design System Colors**: Prefer config colors over arbitrary values
2. **Consistent Spacing**: Use Tailwind spacing scale (`p-4`, `space-y-6`)
3. **Mobile-First**: Design for mobile, enhance for desktop
4. **Semantic Classes**: Use meaningful class combinations
5. **Avoid Inline Styles**: Use Tailwind classes instead

---

**Related Documentation**:
- [Component Guide](./component-guide.md)
- [RULES.md](../RULES.md) - Section 2: Design System

---

**Last Updated**: December 4, 2025

