# Development Guide

## Getting Started

### Prerequisites

- **Node.js**: Version 18+ (see `.nvmrc`)
- **npm**: Version 8+ (comes with Node.js)
- **Git**: For version control

### Initial Setup

1. **Clone the repository** (if not already done):
   ```bash
   git clone <repository-url>
   cd BitNexus/prototype
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   - Development server runs on `http://localhost:5173` (Vite default)
   - Hot module replacement (HMR) enabled

## Development Workflow

### Daily Development

1. **Start dev server**:
   ```bash
   npm run dev
   ```

2. **Make changes**:
   - Edit files in `src/`
   - Changes auto-reload in browser (HMR)

3. **Check for errors**:
   - TypeScript errors in terminal
   - Browser console for runtime errors
   - Linter warnings (if configured)

4. **Test changes**:
   - Test on mobile viewport (DevTools)
   - Test on desktop viewport
   - Test all affected routes

### Building for Production

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Preview production build**:
   ```bash
   npm run preview
   ```

3. **Check build output**:
   - Files in `dist/` directory
   - Check bundle size
   - Verify all routes work

### Code Quality

1. **Lint code**:
   ```bash
   npm run lint
   ```

2. **Type check**:
   ```bash
   npx tsc --noEmit
   ```

## Development Tools

### VS Code Setup

Recommended extensions:
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Tailwind CSS IntelliSense** - Tailwind autocomplete
- **TypeScript Vue Plugin (Volar)** - TypeScript support

### Browser DevTools

Essential tools:
- **React DevTools** - React component inspection
- **Network Tab** - API call monitoring
- **Console** - Error logging and debugging
- **Responsive Design Mode** - Mobile testing

### Path Aliases

Use path aliases for cleaner imports:

```typescript
// Instead of relative paths
import Component from '../../../components/Component'

// Use alias
import Component from '@/react-app/components/Component'
```

**Alias**: `@/` → `./src/`

## Project Scripts

### Available Scripts

```json
{
  "dev": "vite",              // Start dev server
  "build": "tsc && vite build", // Build for production
  "preview": "vite preview",   // Preview production build
  "lint": "eslint . --ext ts,tsx" // Lint code
}
```

### Running Scripts

```bash
# Development
npm run dev

# Production build
npm run build

# Preview build
npm run preview

# Lint
npm run lint
```

## Environment Variables

### Development

Create `.env.local` for local development:

```env
VITE_API_URL=http://localhost:4000
VITE_WS_URL=ws://localhost:4000
VITE_OAUTH_CLIENT_ID=your-client-id
```

### Accessing Environment Variables

```typescript
const apiUrl = import.meta.env.VITE_API_URL;
const wsUrl = import.meta.env.VITE_WS_URL;
```

**Note**: Vite requires `VITE_` prefix for client-accessible variables.

### Production

Set environment variables in Netlify dashboard:
- Site settings → Environment variables
- Add variables with `VITE_` prefix
- Redeploy after adding variables

## Common Development Tasks

### Adding a New Page

1. **Create page component**:
   ```bash
   # Create file: src/react-app/pages/NewPage.tsx
   ```

2. **Add route in App.tsx**:
   ```tsx
   import NewPage from '@/react-app/pages/NewPage';
   
   <Route path="new-page" element={<NewPage />} />
   ```

3. **Add navigation link** (if needed):
   - Update navigation component
   - Add to mobile bottom nav or desktop sidebar

### Adding a New Component

1. **Create component file**:
   ```bash
   # Create file: src/react-app/components/NewComponent.tsx
   ```

2. **Define props interface**:
   ```tsx
   interface NewComponentProps {
     title: string;
     onClick: () => void;
   }
   ```

3. **Export component**:
   ```tsx
   export default function NewComponent({ title, onClick }: NewComponentProps) {
     return <div>{/* Component JSX */}</div>;
   }
   ```

4. **Import and use**:
   ```tsx
   import NewComponent from '@/react-app/components/NewComponent';
   ```

### Adding a New Service

1. **Create service file**:
   ```bash
   # Create file: src/react-app/services/newService.ts
   ```

2. **Define API functions**:
   ```tsx
   const API_URL = import.meta.env.VITE_API_URL;

   export async function fetchData() {
     const response = await fetch(`${API_URL}/api/data`);
     return response.json();
   }
   ```

3. **Use in components**:
   ```tsx
   import { fetchData } from '@/react-app/services/newService';
   ```

## Debugging

### TypeScript Errors

- Check terminal for compilation errors
- Hover over red underlines in VS Code
- Check `tsconfig.json` for configuration issues

### Runtime Errors

1. **Check browser console**:
   - Open DevTools (F12)
   - Check Console tab for errors
   - Check Network tab for failed requests

2. **React DevTools**:
   - Inspect component tree
   - Check props and state
   - Monitor component updates

3. **Network Issues**:
   - Verify API endpoints are correct
   - Check CORS settings
   - Verify authentication tokens

### Common Issues

**Issue**: Module not found
- **Solution**: Check import paths, verify file exists

**Issue**: Type errors
- **Solution**: Check TypeScript types, add type annotations

**Issue**: Styles not applying
- **Solution**: Check Tailwind classes, verify `tailwind.config.js`

**Issue**: Hot reload not working
- **Solution**: Restart dev server, clear browser cache

## Code Style

### TypeScript

- Use explicit types for function parameters
- Avoid `any` type
- Use interfaces for object shapes
- Use type unions for multiple types

### React

- Use functional components
- Use hooks for state and effects
- Keep components small and focused
- Extract reusable logic to hooks

### Naming Conventions

- **Components**: PascalCase (`Dashboard.tsx`)
- **Functions**: camelCase (`fetchData`)
- **Constants**: UPPER_SNAKE_CASE or camelCase
- **Files**: Match component/function name

### Formatting

- Use 2-space indentation
- Use trailing commas in objects/arrays
- Use single quotes for strings (or double, be consistent)
- Use semicolons (or not, be consistent)

## Git Workflow

### Branching Strategy

- **main/master**: Production-ready code
- **develop**: Development branch
- **feature/**: Feature branches
- **fix/**: Bug fix branches

### Commit Messages

Use clear, descriptive commit messages:

```
feat: Add Creator Command page
fix: Resolve authentication redirect issue
docs: Update API integration guide
style: Format code with Prettier
refactor: Extract metric card component
```

### Before Committing

1. **Run linter**:
   ```bash
   npm run lint
   ```

2. **Type check**:
   ```bash
   npx tsc --noEmit
   ```

3. **Test build**:
   ```bash
   npm run build
   ```

4. **Check for console errors**:
   - Run dev server
   - Test affected features
   - Check browser console

## Testing

### Manual Testing Checklist

- [ ] All routes accessible
- [ ] Authentication flow works
- [ ] Mobile responsive (320px+)
- [ ] Desktop layout correct
- [ ] Forms submit correctly
- [ ] Error states display properly
- [ ] Loading states show
- [ ] Navigation works
- [ ] No console errors

### Browser Testing

Test in:
- Chrome/Edge (Chromium)
- Firefox
- Safari (if available)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

### Development Performance

- Vite HMR is fast by default
- Large files may slow HMR
- Consider code splitting for large pages

### Production Performance

- Build optimizes automatically
- Check bundle size in build output
- Use React.lazy for route splitting if needed
- Optimize images before adding

## Troubleshooting

### Dev Server Won't Start

1. Check Node version: `node --version` (should be 18+)
2. Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
3. Check port 5173 is available

### Build Fails

1. Check TypeScript errors: `npx tsc --noEmit`
2. Check for syntax errors
3. Verify all imports are correct
4. Check `vite.config.ts` configuration

### Styles Not Working

1. Verify Tailwind is configured in `tailwind.config.js`
2. Check `index.css` includes Tailwind directives
3. Restart dev server
4. Clear browser cache

---

**Related Documentation**:
- [Architecture](./architecture.md)
- [Component Guide](./component-guide.md)
- [Deployment Guide](./deployment-guide.md)

---

**Last Updated**: December 4, 2025

