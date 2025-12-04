# Deployment Guide

## Overview

The BitNexus prototype is deployed to **Netlify** as a static site. This guide covers the complete deployment process, configuration, and best practices.

## Prerequisites

- Netlify account (free tier available)
- Git repository (GitHub, GitLab, or Bitbucket)
- Node.js 18+ installed locally (for testing builds)

## Initial Setup

### 1. Connect Repository to Netlify

1. **Log in to Netlify**: Go to [www.netlify.com](https://www.netlify.com)
2. **Add New Site**: Click "Add new site" → "Import an existing project"
3. **Connect Git Provider**: Choose GitHub, GitLab, or Bitbucket
4. **Select Repository**: Choose the BitNexus repository
5. **Configure Build**:
   - **Base directory**: `prototype` (if monorepo) or leave empty
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`

### 2. Verify Configuration

Netlify should auto-detect `netlify.toml` if present. Verify settings match:

- Build command: `npm run build`
- Publish directory: `dist`
- Node version: 18 (from `.nvmrc`)

## Configuration Files

### netlify.toml

The `netlify.toml` file configures deployment:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

**Key Settings**:
- `command`: Build command to run
- `publish`: Output directory (Vite outputs to `dist/`)
- `NODE_VERSION`: Node.js version for builds
- `redirects`: SPA routing (all routes → index.html)

### Environment Variables

Set in Netlify dashboard: **Site settings → Environment variables**

**Required Variables** (if using real API):
```
VITE_API_URL=https://api.bitnexus.com
VITE_WS_URL=wss://api.bitnexus.com/socket
VITE_OAUTH_CLIENT_ID=your-client-id
```

**Optional Variables**:
```
VITE_USE_MOCK=true  # Use mock data instead of real API
VITE_APP_ENV=production
```

## Deployment Process

### Automatic Deployments

1. **Push to main branch**: Automatically triggers deployment
2. **Pull requests**: Create preview deployments
3. **Branch deploys**: Feature branches get unique URLs

### Manual Deployment

1. **Trigger deploy**: Netlify dashboard → "Trigger deploy"
2. **Clear cache**: Option to clear build cache
3. **Deploy**: Click "Deploy site"

### Deployment Status

Monitor deployments:
- **Netlify Dashboard**: See build logs, status
- **Build notifications**: Email/Slack notifications (if configured)
- **Deploy previews**: Preview URLs for PRs

## Build Process

### What Happens During Build

1. **Install dependencies**: `npm install` (or `npm ci`)
2. **Type check**: `tsc` (from build script)
3. **Build**: `vite build`
4. **Deploy**: Upload `dist/` to CDN

### Build Optimization

Vite automatically:
- Minifies JavaScript and CSS
- Tree-shakes unused code
- Code splits by route
- Optimizes assets

### Build Time

Typical build times:
- First build: 2-3 minutes
- Subsequent builds: 1-2 minutes
- With cache: 30-60 seconds

## Post-Deployment

### Verify Deployment

1. **Check site URL**: Visit `https://[site-name].netlify.app`
2. **Test routes**: Navigate to all pages
3. **Check console**: Verify no errors in browser console
4. **Test authentication**: Verify login/logout works
5. **Test mobile**: Check mobile responsiveness

### Common Issues

**Issue**: 404 on routes
- **Solution**: Verify redirect rules in `netlify.toml`

**Issue**: API calls failing
- **Solution**: Check environment variables, CORS settings

**Issue**: Build fails
- **Solution**: Check build logs, verify Node version

**Issue**: Styles not loading
- **Solution**: Check Tailwind build, verify CSS imports

## Custom Domain

### Adding Custom Domain

1. **Netlify Dashboard**: Site settings → Domain management
2. **Add custom domain**: Enter domain name
3. **Configure DNS**: Follow Netlify's DNS instructions
4. **SSL Certificate**: Automatically provisioned (Let's Encrypt)

### DNS Configuration

Netlify provides DNS records to add:
- **A Record**: Point to Netlify IP
- **CNAME**: Point to Netlify domain
- **Nameservers**: Use Netlify nameservers (recommended)

## Performance Optimization

### Caching Headers

Configured in `netlify.toml`:

```toml
[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

**Benefits**:
- Static assets cached long-term
- Faster page loads
- Reduced bandwidth

### Image Optimization

- Use WebP format when possible
- Optimize images before adding to project
- Consider Netlify Image Optimization (if enabled)

### Code Splitting

Vite automatically code splits:
- Route-based splitting
- Dynamic imports
- Vendor chunks

## Security

### HTTPS

- **Automatic**: Netlify provides free SSL certificates
- **Auto-renewal**: Certificates renew automatically
- **HSTS**: Enable in Netlify settings

### Security Headers

Configured in `netlify.toml`:

```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
```

### Environment Variables

- **Never commit secrets**: Use Netlify environment variables
- **Rotate keys**: Regularly rotate API keys
- **Scope variables**: Use different values for production/staging

## Monitoring

### Netlify Analytics

Enable in dashboard:
- Page views
- Bandwidth usage
- Build times
- Error tracking

### Error Tracking

Monitor errors:
- **Browser console**: Check for client-side errors
- **Netlify logs**: Check build and function logs
- **External services**: Consider Sentry for error tracking

## Rollback

### Rollback Process

1. **Netlify Dashboard**: Deploys → Select previous deployment
2. **Publish deploy**: Click "Publish deploy"
3. **Verify**: Check site is working

### Deployment History

- **View history**: Netlify dashboard → Deploys
- **Compare versions**: See what changed
- **Restore**: Rollback to any previous version

## Continuous Deployment

### Branch Deploys

- **Feature branches**: Get unique preview URLs
- **Pull requests**: Automatic preview deployments
- **Testing**: Test features before merging

### Deploy Previews

- **PR comments**: Netlify comments on PRs with preview URL
- **Share previews**: Share with team for testing
- **Compare**: Compare preview to production

## Best Practices

1. **Test builds locally**: `npm run build` before pushing
2. **Use environment variables**: Never commit secrets
3. **Monitor deployments**: Check build logs regularly
4. **Test after deploy**: Verify site works after deployment
5. **Keep dependencies updated**: Regular security updates
6. **Use preview deployments**: Test in preview before production

## Troubleshooting

### Build Fails

1. **Check build logs**: Netlify dashboard → Deploys → Build log
2. **Test locally**: Run `npm run build` locally
3. **Check Node version**: Verify `.nvmrc` matches Netlify
4. **Check dependencies**: Verify `package.json` is correct

### Site Not Loading

1. **Check deployment status**: Verify deployment succeeded
2. **Check redirects**: Verify SPA routing is configured
3. **Check console**: Browser console for errors
4. **Check network**: Network tab for failed requests

### Environment Variables Not Working

1. **Verify prefix**: Must start with `VITE_`
2. **Redeploy**: Changes require redeployment
3. **Check spelling**: Verify variable names match code
4. **Check scope**: Verify variables are set for correct context

## Production Checklist

Before going live:

- [ ] All environment variables set
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate active
- [ ] All routes working
- [ ] Authentication working
- [ ] Mobile responsive
- [ ] No console errors
- [ ] Performance optimized
- [ ] Analytics enabled
- [ ] Error tracking set up

---

**Related Documentation**:
- [Development Guide](./development-guide.md)
- [Architecture](./architecture.md)
- [RULES.md](../RULES.md) - Section 15: Netlify Deployment

---

**Last Updated**: December 4, 2025

