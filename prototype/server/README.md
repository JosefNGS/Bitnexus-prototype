# BitNexus Prototype Development Server

This server provides a self-hosted development environment for testing the BitNexus prototype with mock API endpoints.

## Features

- **Mock API Endpoints**: All API endpoints required by the React prototype
- **Authentication**: JWT-based authentication with mock users
- **Multi-Tenant Support**: Mock tenant management
- **In-Memory Data**: Fast development with no database required
- **CORS Enabled**: Works seamlessly with the React dev server
- **Production Mode**: Can serve the built React app

## Quick Start

### 1. Install Dependencies

```bash
cd server
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env if needed (defaults work for development)
```

### 3. Start the Server

```bash
# Development mode
npm run dev

# Production mode (serves built React app)
npm run build  # Build React app first
npm start
```

## Default Credentials

- **Email**: `demo@bitnexus.com`
- **Password**: `demo123`

## API Endpoints

All endpoints are prefixed with `/api/v1`:

### Authentication
- `POST /api/v1/auth/login` - Email/password login
- `POST /api/v1/auth/callback` - OAuth callback
- `GET /api/v1/auth/me` - Get current user

### Products
- `GET /api/v1/products` - List products (supports filtering)
- `GET /api/v1/products/:id` - Get product details

### Affiliate Links
- `GET /api/v1/affiliate/links` - Get user's affiliate links
- `POST /api/v1/affiliate/links` - Create new affiliate link
- `GET /api/v1/affiliate/links/:id/stats` - Get link statistics
- `GET /api/v1/affiliate/links/:id/qrcode` - Get QR code
- `POST /api/v1/affiliate/links/:id/pause` - Pause link
- `POST /api/v1/affiliate/links/:id/resume` - Resume link
- `POST /api/v1/affiliate/links/:id/archive` - Archive link

### Dashboard
- `GET /api/v1/dashboard` - Get dashboard data

### Tenant
- `GET /api/v1/tenant/current` - Get current tenant
- `GET /api/v1/tenant/list` - List available tenants
- `POST /api/v1/tenant/switch` - Switch tenant

### Other Endpoints
- Alliance, Arena, Creator, Academy, Forum, Messages, Profile endpoints are available

## Development Workflow

1. **Start the server**:
   ```bash
   cd server
   npm run dev
   ```

2. **Start the React app** (in another terminal):
   ```bash
   cd ..
   npm run dev
   ```

3. **Configure React app** to use the server:
   Set `VITE_API_URL=http://localhost:3001` in `.env` file

## Mock Data

The server uses in-memory mock data that resets on restart. You can modify the `mockData` object in `index.js` to customize:

- Users and authentication
- Products and catalog
- Affiliate links
- Dashboard metrics
- Tenant information

## Production Deployment

For production deployment:

1. Build the React app:
   ```bash
   npm run build
   ```

2. Set environment variables:
   ```bash
   NODE_ENV=production
   JWT_SECRET=<strong-secret-key>
   PORT=3001
   ```

3. Start the server:
   ```bash
   npm start
   ```

The server will serve the built React app and handle API requests.

## Notes

- This is a **development server** with mock data
- Data is **not persisted** (resets on restart)
- JWT tokens use a default secret (change in production!)
- CORS is enabled for all origins (restrict in production)
- No real database or external services required

## Troubleshooting

### Port Already in Use
Change the `PORT` in `.env` or kill the process using port 3001.

### CORS Errors
Ensure `CORS_ORIGIN` in `.env` matches your React app's URL.

### Authentication Fails
Check that you're using the correct demo credentials or create a new user in `mockData`.

---

**Last Updated**: December 4, 2025

For detailed server documentation, see [../docs/development-server.md](../docs/development-server.md).

