# Component Guide

## Overview

This guide covers component patterns, structure, and best practices for building components in the BitNexus prototype.

## Component Types

### 1. Page Components
Route-level components that represent full pages.

**Location**: `src/react-app/pages/`

**Characteristics**:
- One component per route
- Handle data fetching
- Manage page-level state
- Render page-specific layout

**Example Structure**:
```tsx
import { useState, useEffect } from 'react';
import { useAuth } from '@/react-app/services/auth';
import SystemHelpModal from '@/react-app/components/SystemHelpModal';

export default function PageName() {
  const [data, setData] = useState<DataType | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    // Fetch data
    fetchData().then(setData);
  }, []);

  return (
    <div className="p-4 pb-24 space-y-6">
      {/* Header */}
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold">Page Title</h1>
      </div>

      {/* Content */}
      {/* ... */}

      {/* Help Button */}
      <button onClick={() => setShowHelp(true)}>
        How-To Guide
      </button>

      {/* Help Modal */}
      <SystemHelpModal 
        isOpen={showHelp}
        onClose={() => setShowHelp(false)}
      />
    </div>
  );
}
```

### 2. Reusable Components
Shared UI components used across multiple pages.

**Location**: `src/react-app/components/`

**Characteristics**:
- Reusable across pages
- Accept props for customization
- Stateless or minimal state
- Well-documented props interface

**Example**:
```tsx
interface MetricCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
}

export default function MetricCard({ 
  title, 
  value, 
  icon, 
  trend 
}: MetricCardProps) {
  return (
    <div className="bg-gray-800/50 rounded-xl p-4 text-center">
      {icon && <div className="mb-2">{icon}</div>}
      <div className="text-3xl font-bold text-cyan-400 mb-1">
        {value}
      </div>
      <div className="text-gray-400 text-sm">{title}</div>
      {trend && (
        <div className={`text-xs mt-1 ${
          trend === 'up' ? 'text-green-400' : 
          trend === 'down' ? 'text-red-400' : 
          'text-gray-400'
        }`}>
          {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '—'}
        </div>
      )}
    </div>
  );
}
```

### 3. Layout Components
Components that provide structure and navigation.

**Example**: `MainLayout.tsx`

## Component Patterns

### 1. Props Interface Pattern
Always define TypeScript interfaces for component props:

```tsx
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'tertiary';
  disabled?: boolean;
  icon?: React.ReactNode;
}

export default function Button({
  label,
  onClick,
  variant = 'primary',
  disabled = false,
  icon
}: ButtonProps) {
  // Component implementation
}
```

### 2. Conditional Rendering Pattern
Use conditional rendering for optional content:

```tsx
{data && (
  <div className="data-display">
    {/* Render data */}
  </div>
)}

{isLoading && (
  <div className="loading-spinner">Loading...</div>
)}

{error && (
  <div className="error-message">{error}</div>
)}
```

### 3. Event Handler Pattern
Define event handlers clearly:

```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    await submitForm(formData);
    // Success handling
  } catch (error) {
    // Error handling
  }
};

return (
  <form onSubmit={handleSubmit}>
    {/* Form fields */}
  </form>
);
```

### 4. Loading State Pattern
Always handle loading states:

```tsx
const [isLoading, setIsLoading] = useState(false);
const [data, setData] = useState<DataType | null>(null);

useEffect(() => {
  setIsLoading(true);
  fetchData()
    .then(setData)
    .catch(handleError)
    .finally(() => setIsLoading(false));
}, []);

if (isLoading) {
  return <LoadingSpinner />;
}

if (!data) {
  return <EmptyState />;
}

return <DataDisplay data={data} />;
```

## Styling Patterns

### 1. Tailwind Utility Classes
Use Tailwind classes for styling:

```tsx
<div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 
                backdrop-blur-xl rounded-2xl p-6 
                border border-purple-500/20 shadow-xl">
  {/* Content */}
</div>
```

### 2. Conditional Classes
Use template literals for conditional classes:

```tsx
<button className={`
  px-4 py-2 rounded-xl transition-all
  ${isActive 
    ? 'bg-purple-500 text-white' 
    : 'bg-gray-800 text-gray-400'
  }
  ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
`}>
  Button
</button>
```

### 3. Design System Classes
Use design system classes from `tailwind.config.js`:

```tsx
// Colors
<div className="bg-bg-deep text-nexus-purple border-wealth-gold">
  {/* Use design system colors */}
</div>

// Typography
<h1 className="font-heading text-3xl">Title</h1>
<p className="font-body text-base">Body text</p>
```

## Common Component Patterns

### Card Component
```tsx
<div className="bg-gradient-to-br from-gray-900/80 to-gray-900/40 
                backdrop-blur-xl rounded-2xl p-6 
                border border-purple-500/20 shadow-xl">
  {/* Card content */}
</div>
```

### Button Components
```tsx
// Primary Button
<button className="bg-gradient-to-r from-purple-600 to-purple-500 
                   hover:from-purple-500 hover:to-purple-600 
                   text-white font-semibold py-4 rounded-xl 
                   transition-all">
  Primary Action
</button>

// Secondary Button
<button className="bg-cyan-500/20 border border-cyan-500/30 
                   hover:border-cyan-500/50 text-cyan-400 
                   font-semibold py-3 rounded-xl transition-all">
  Secondary Action
</button>
```

### Input Components
```tsx
<input 
  type="text"
  className="w-full bg-gray-800/50 border border-cyan-500/30 
             rounded-xl px-4 py-3 text-white 
             focus:outline-none focus:border-cyan-500 
             focus:ring-2 focus:ring-cyan-500/20 transition-all"
  placeholder="Enter text..."
/>
```

### Metric Display
```tsx
<div className="bg-gray-800/50 rounded-xl p-4 text-center">
  <div className="text-3xl font-bold text-cyan-400 mb-1">
    1,247
  </div>
  <div className="text-gray-400 text-sm">Total Clicks</div>
</div>
```

## Reusable Component Library

The BitNexus prototype includes a comprehensive reusable component library located in `src/react-app/components/`. All components are exported from `src/react-app/components/index.ts` for easy imports.

### Available Components

#### Button Component
Reusable button with multiple variants and states.

```tsx
import { Button } from '@/react-app/components';

// Primary button
<Button variant="primary" onClick={handleClick}>
  Submit
</Button>

// Secondary button with loading state
<Button variant="secondary" loading={isLoading} onClick={handleClick}>
  Process
</Button>

// Button with icon
<Button variant="primary" icon={<Icon />} iconRight={<Arrow />}>
  Continue
</Button>
```

**Props:**
- `variant`: 'primary' | 'secondary' | 'tertiary' (default: 'primary')
- `size`: 'sm' | 'md' | 'lg' (default: 'md')
- `loading`: boolean - Shows spinner and disables button
- `icon`: ReactNode - Icon before label
- `iconRight`: ReactNode - Icon after label
- `fullWidth`: boolean - Full width button
- Standard button HTML attributes

#### Card Component
Flexible card container with multiple variants.

```tsx
import { Card, MetricCard } from '@/react-app/components';

// Standard card
<Card>
  <Card header={<h3>Title</h3>} footer={<Button>Action</Button>}>
    Content here
  </Card>
</Card>

// Metric card
<MetricCard
  title="Total Clicks"
  value="1,247"
  icon={<Icon />}
  trend="up"
  trendValue="+12%"
/>
```

**Props:**
- `variant`: 'standard' | 'metric' | 'elevated' (default: 'standard')
- `padding`: 'none' | 'sm' | 'md' | 'lg' (default: 'md')
- `borderColor`: 'purple' | 'cyan' | 'gray' (default: 'purple')
- `header`: ReactNode - Optional header content
- `footer`: ReactNode - Optional footer content

#### Input Components
Form input components with validation and error states.

```tsx
import { Input, Textarea, Select } from '@/react-app/components';

// Text input with error
<Input
  label="Email"
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={errors.email}
  helperText="Enter your email address"
/>

// Textarea
<Textarea
  label="Description"
  rows={4}
  value={description}
  onChange={(e) => setDescription(e.target.value)}
/>

// Select dropdown
<Select
  label="Status"
  options={[
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
  ]}
  value={status}
  onChange={(e) => setStatus(e.target.value)}
/>
```

#### Modal Component
Accessible modal dialog with backdrop and keyboard support.

```tsx
import { Modal } from '@/react-app/components';

<Modal
  isOpen={showModal}
  onClose={() => setShowModal(false)}
  title="Confirm Action"
  size="md"
>
  <p>Are you sure you want to proceed?</p>
  
  <Modal footer={
    <>
      <Button variant="secondary" onClick={() => setShowModal(false)}>
        Cancel
      </Button>
      <Button variant="primary" onClick={handleConfirm}>
        Confirm
      </Button>
    </>
  } />
</Modal>
```

**Props:**
- `isOpen`: boolean - Controls modal visibility
- `onClose`: () => void - Close callback
- `title`: string - Modal title
- `size`: 'sm' | 'md' | 'lg' | 'xl' | 'full' (default: 'md')
- `closeOnBackdropClick`: boolean (default: true)
- `closeOnEscape`: boolean (default: true)
- `showCloseButton`: boolean (default: true)
- `footer`: ReactNode - Optional footer content

#### Toast/Notification Component
Toast notifications for user feedback.

```tsx
import { ToastContainer, type Toast } from '@/react-app/components';

// In your component
const [toasts, setToasts] = useState<Toast[]>([]);

const showToast = (message: string, type: ToastType) => {
  const toast: Toast = {
    id: Date.now().toString(),
    message,
    type,
    duration: 5000,
  };
  setToasts([...toasts, toast]);
};

const dismissToast = (id: string) => {
  setToasts(toasts.filter(t => t.id !== id));
};

// In render
<ToastContainer toasts={toasts} onDismiss={dismissToast} />
```

**Toast Types:** 'success' | 'error' | 'warning' | 'info'

#### EmptyState Component
Display when no data is available.

```tsx
import { EmptyState } from '@/react-app/components';

<EmptyState
  type="no-results"
  title="No products found"
  description="Try adjusting your search filters"
  action={{
    label: "Clear Filters",
    onClick: handleClearFilters,
    variant: "primary"
  }}
/>
```

#### ErrorMessage Component
Display error messages inline or as banners.

```tsx
import { ErrorMessage } from '@/react-app/components';

// Inline error
<ErrorMessage
  variant="inline"
  message="Invalid email address"
  title="Validation Error"
/>

// Banner error
<ErrorMessage
  variant="banner"
  message="Failed to load data. Please try again."
  onDismiss={() => setError(null)}
/>
```

#### Loading Components
Multiple loading state components.

```tsx
import { LoadingSpinner, LoadingOverlay, InlineLoading } from '@/react-app/components';

// Simple spinner
<LoadingSpinner size="md" variant="spinner" />

// Full page overlay
<LoadingOverlay message="Loading data..." show={isLoading} />

// Inline loading
<InlineLoading message="Fetching..." />
```

## Component Best Practices

### 1. Single Responsibility
Each component should have one clear purpose.

### 2. Props Validation
Use TypeScript for prop validation, not runtime checks.

### 3. Default Props
Provide sensible defaults for optional props:

```tsx
interface Props {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
}

export default function Component({ 
  variant = 'primary',
  size = 'md'
}: Props) {
  // Implementation
}
```

### 4. Composition Over Configuration
Prefer composition for flexibility:

```tsx
// Good: Composable
<Card>
  <CardHeader>Title</CardHeader>
  <CardBody>Content</CardBody>
  <CardFooter>Actions</CardFooter>
</Card>

// Less flexible: Configurable
<Card title="Title" content="Content" footer="Actions" />
```

### 5. Extract Complex Logic
Move complex logic to custom hooks:

```tsx
// Instead of complex logic in component
function useDataFetching(url: string) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
}

// Use in component
export default function Page() {
  const { data, loading, error } = useDataFetching('/api/data');
  // Component logic
}
```

### 6. Memoization When Needed
Use `useMemo` and `useCallback` for expensive operations:

```tsx
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data);
}, [data]);

const handleClick = useCallback(() => {
  doSomething();
}, [dependencies]);
```

## Accessibility

### 1. Semantic HTML
Use semantic elements:

```tsx
<nav> {/* Navigation */}
<main> {/* Main content */}
<article> {/* Article content */}
<button> {/* Interactive button */}
<input> {/* Form input */}
```

### 2. ARIA Labels
Add ARIA labels when needed:

```tsx
<button aria-label="Close modal" onClick={onClose}>
  <X className="w-5 h-5" />
</button>
```

### 3. Keyboard Navigation
Ensure keyboard accessibility:

```tsx
<button
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick();
    }
  }}
>
  Click me
</button>
```

## Testing Considerations

### 1. Testable Components
Write components that are easy to test:

- Pure functions when possible
- Clear prop interfaces
- Minimal side effects
- Separated concerns

### 2. Test IDs
Add test IDs for E2E testing:

```tsx
<button data-testid="submit-button" onClick={handleSubmit}>
  Submit
</button>
```

---

**Related Documentation**:
- [Component Library Summary](./component-library-summary.md) - Quick reference for all available components
- [Styling Guide](./styling-guide.md) - Design system and styling patterns
- [State Management](./state-management.md) - State management patterns
- [Development Guide](./development-guide.md) - Development workflow

---

## Importing Components

All components can be imported from the component library index:

```tsx
// Import specific components
import { Button, Card, Input, Modal } from '@/react-app/components';

// Or import individually
import { Button } from '@/react-app/components/Button';
import { Card, MetricCard } from '@/react-app/components/Card';
```

---

**Last Updated**: December 4, 2025

