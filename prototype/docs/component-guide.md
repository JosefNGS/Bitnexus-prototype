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
- [Styling Guide](./styling-guide.md)
- [State Management](./state-management.md)
- [Development Guide](./development-guide.md)

---

**Last Updated**: December 4, 2025

