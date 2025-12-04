# Development Server Guide

The BitNexus prototype includes a self-hosted development server that provides mock API endpoints for testing without requiring the full Elixir backend.

## Overview

The development server (`prototype/server/`) is a Node.js/Express application that:

- Provides all API endpoints required by the React prototype
- Uses in-memory mock data for fast development
- Supports JWT authentication
- Enables full testing of the prototype's functionality
- Can serve the built React app in production mode

## Setup

### 1. Install Dependencies

```bash
cd prototype/server
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` if needed (defaults work for development):
- `PORT=3001` - Server port
- `JWT_SECRET` - Secret for JWT tokens (change in production!)
- `NODE_ENV=development` - Environment mode

### 3. Start the Server

```bash
npm run dev
```

The server will start on `http://localhost:3001` and display:
- Server URL
- API prefix
- Demo credentials

## React App Configuration

### Configure API URL

Create or update `.env` in the `prototype/` directory:

```env
VITE_API_URL=http://localhost:3001
```

### Start React App

In another terminal:

```bash
cd prototype
npm run dev
```

The React app will connect to the mock API server automatically.

## Default Credentials

- **Email**: `demo@bitnexus.com`
- **Password**: `demo123`

## Available Endpoints

All endpoints are prefixed with `/api/v1`:

### Authentication
- `POST /api/v1/auth/login` - Email/password login
- `POST /api/v1/auth/callback` - OAuth callback
- `GET /api/v1/auth/me` - Get current user

### Products
- `GET /api/v1/products` - List products
  - Query params: `category`, `grade`, `search`, `page`, `perPage`
- `GET /api/v1/products/:id` - Get product details

### Affiliate Links
- `GET /api/v1/affiliate/links` - Get user's links
- `POST /api/v1/affiliate/links` - Create new link (derived from base link)
- `GET /api/v1/affiliate/links/:id` - Get link details
- `GET /api/v1/affiliate/links/:id/stats` - Get link statistics
- `GET /api/v1/affiliate/links/:id/qrcode` - Get QR code
- `PUT /api/v1/affiliate/links/:id` - Update link
- `POST /api/v1/affiliate/links/:id/pause` - Pause link
- `POST /api/v1/affiliate/links/:id/resume` - Resume link
- `POST /api/v1/affiliate/links/:id/archive` - Archive link
- `DELETE /api/v1/affiliate/links/:id` - Delete link

### Base Affiliate Links (Super Admin/Team Leader)
- `GET /api/v1/products/:id/base-links` - Get all base links for a product
- `POST /api/v1/products/:id/base-links` - Create new base link
- `GET /api/v1/base-links/:id` - Get base link details
- `PUT /api/v1/base-links/:id` - Update base link
- `DELETE /api/v1/base-links/:id` - Delete base link
- `POST /api/v1/base-links/:id/rotate` - Manually trigger rotation

### Dashboard
- `GET /api/v1/dashboard` - Get dashboard data

### Tenant
- `GET /api/v1/tenant/current` - Get current tenant
- `GET /api/v1/tenant/list` - List available tenants
- `POST /api/v1/tenant/switch` - Switch tenant

### Other Endpoints
- Alliance, Arena, Creator, Academy, Forum, Messages, Profile

## Customizing Mock Data

Edit `server/index.js` to customize mock data:

```javascript
const mockData = {
  users: [
    {
      id: '1',
      email: 'your@email.com',
      name: 'Your Name',
      password: bcrypt.hashSync('yourpassword', 10),
      tenantId: 'tenant-1',
    },
  ],
  products: [
    // Add your products
  ],
  // ... other data
};
```

## Development Workflow

1. **Start server**: `cd server && npm run dev`
2. **Start React app**: `cd .. && npm run dev`
3. **Test features**: All prototype features work with mock data
4. **Customize data**: Modify `mockData` in `index.js` as needed

## Production Mode

To serve the built React app:

1. **Build React app**:
   ```bash
   cd prototype
   npm run build
   ```

2. **Set production environment**:
   ```bash
   cd server
   NODE_ENV=production npm start
   ```

The server will:
- Serve the built React app from `dist/`
- Handle all API requests
- Provide a single entry point for deployment

## Authentication Flow

1. User logs in via `POST /api/v1/auth/login`
2. Server returns JWT token
3. React app stores token and includes in `Authorization: Bearer <token>` header
4. Server validates token on protected routes

## Multi-Tenant Support

The server supports multi-tenant testing:

1. Multiple tenants are defined in `mockData.tenants`
2. Users can switch tenants via `POST /api/v1/tenant/switch`
3. Tenant ID is included in JWT token
4. API responses are filtered by tenant (in real implementation)

## Limitations

- **No Persistence**: Data resets on server restart
- **Mock Data Only**: Not connected to real database
- **No Real OAuth**: OAuth flow is mocked
- **No Real WebSockets**: WebSocket features are not implemented
- **Development Only**: Not suitable for production use

## Troubleshooting

### Port Already in Use
```bash
# Change PORT in .env or kill process
lsof -ti:3001 | xargs kill
```

### CORS Errors
Ensure `CORS_ORIGIN` in `.env` matches React app URL (default: `http://localhost:5173`)

### Authentication Fails
- Check demo credentials: `demo@bitnexus.com` / `demo123`
- Verify JWT_SECRET matches (if using custom)
- Check token in browser DevTools → Application → Local Storage

### API Not Responding
- Verify server is running on correct port
- Check `VITE_API_URL` in React app `.env`
- Verify CORS is enabled

## Next Steps

- **Connect to Real Backend**: Update `VITE_API_URL` to point to Elixir backend
- **Add Real Database**: Replace in-memory data with database queries
- **Implement WebSockets**: Add Phoenix Channels client support
- **Add Real OAuth**: Integrate with actual OAuth providers

## Security Notes

⚠️ **Important**: This is a development server with mock data. For production:

- Use strong JWT secret
- Restrict CORS origins
- Implement rate limiting
- Add input validation
- Use HTTPS
- Connect to real database
- Implement proper authentication

---

**Last Updated**: December 4, 2025

