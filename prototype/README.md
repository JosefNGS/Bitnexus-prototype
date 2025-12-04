# BitNexus Command Center - React Prototype

This is the React prototype application for BitNexus Command Center.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Project Structure

- `src/App.tsx` - Main app component with routing
- `src/react-app/pages/` - Page components
- `src/react-app/components/` - Shared components (MainLayout, etc.)

## Tech Stack

- React 18
- TypeScript
- Vite
- React Router
- Tailwind CSS
- @getmocha/users-service (for authentication)

## Notes

- The app uses path aliases (`@/`) configured in `tsconfig.json` and `vite.config.ts`
- All pages are currently stubs and need to be implemented
- The `@getmocha/users-service` package may need to be configured or replaced with your actual auth service

---

**Last Updated**: December 4, 2025

For detailed documentation, see [prototype/docs/index.md](./docs/index.md) and [prototype/RULES.md](./RULES.md).

