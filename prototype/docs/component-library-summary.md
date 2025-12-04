# Component Library Summary

## Overview

This document provides a quick reference for all reusable components available in the BitNexus prototype component library.

**Location**: `src/react-app/components/`  
**Index**: All components exported from `src/react-app/components/index.ts`  
**Last Updated**: December 4, 2025

## Quick Reference

### Import Pattern

```tsx
import { Button, Card, Input, Modal, ToastContainer, EmptyState } from '@/react-app/components';
```

## Available Components

### Button
**File**: `Button.tsx`  
**Purpose**: Reusable button with multiple variants and states

**Variants**: `primary` | `secondary` | `tertiary`  
**Sizes**: `sm` | `md` | `lg`  
**Features**: Loading states, icons (left/right), full width, disabled states

### Card
**File**: `Card.tsx`  
**Purpose**: Flexible card container with multiple variants

**Variants**: `standard` | `metric` | `elevated`  
**Features**: Optional header/footer, configurable padding, border colors  
**Special**: `MetricCard` component for displaying metrics with trends

### Input Components
**File**: `Input.tsx`  
**Purpose**: Form input components with validation

**Components**: `Input`, `Textarea`, `Select`  
**Features**: Error states, helper text, labels, icon support, validation feedback

### Modal
**File**: `Modal.tsx`  
**Purpose**: Accessible modal dialog

**Features**: Backdrop blur, keyboard navigation (Escape), multiple sizes, optional footer

### Toast/Notification
**File**: `Toast.tsx`  
**Purpose**: Toast notifications for user feedback

**Types**: `success` | `error` | `warning` | `info`  
**Features**: Auto-dismiss, manual dismiss, multiple positions, action buttons

### EmptyState
**File**: `EmptyState.tsx`  
**Purpose**: Display when no data is available

**Types**: `default` | `no-results` | `error`  
**Features**: Pre-configured icons, optional action buttons

### ErrorMessage
**File**: `ErrorMessage.tsx`  
**Purpose**: Display error messages

**Variants**: `inline` | `banner` | `alert`  
**Features**: Dismissible, ARIA error states

### Loading Components
**File**: `LoadingSpinner.tsx`  
**Purpose**: Loading state indicators

**Components**: `LoadingSpinner`, `LoadingOverlay`, `InlineLoading`  
**Variants**: `spinner` | `dots` | `pulse`  
**Features**: Multiple sizes, full-page overlay, inline loading

### Skeleton Loaders
**File**: `SkeletonLoader.tsx`  
**Purpose**: Placeholder loading states

**Components**: `SkeletonCard`, `SkeletonMetricCard`, `SkeletonTable`

## Design System Compliance

All components follow the **Nexus OS Design System**:
- Color palette from `tailwind.config.js`
- Typography (Space Grotesk for headings, Inter for body)
- Glassmorphism effects
- Neon glow accents
- Mobile-first responsive design

## Accessibility

All components include:
- ARIA labels and roles
- Keyboard navigation support
- Focus states
- Screen reader compatibility
- WCAG AA compliance

## Usage Examples

See [Component Guide](./component-guide.md) for detailed usage examples and patterns.

---

**Related Documentation**:
- [Component Guide](./component-guide.md) - Detailed component documentation
- [Styling Guide](./styling-guide.md) - Design system and styling patterns
- [Development Guide](./development-guide.md) - Development workflow

---

**Last Updated**: December 4, 2025



