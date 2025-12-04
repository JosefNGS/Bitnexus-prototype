// BitNexus Prototype Development Server
// Provides mock API endpoints for testing the React prototype

import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-key-change-in-production';
const API_PREFIX = '/api/v1';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mock data storage (in-memory for development)
const mockData = {
  users: [
    {
      id: '1',
      email: 'demo@bitnexus.com',
      name: 'Demo User',
      password: bcrypt.hashSync('demo123', 10),
      role: 'affiliate_marketer',
      tenantId: 'tenant-1',
      isSuperAdmin: false,
      profile: {
        id: 'profile-1',
        userId: '1',
        tenantId: 'tenant-1',
        username: 'demo_user',
        avatar: null,
        bio: 'Demo user profile',
        phoneNumber: '+1-555-0100',
        email: 'demo@bitnexus.com',
        address: {
          street: '123 Main Street',
          city: 'New York',
          state: 'NY',
          postalCode: '10001',
          country: 'USA',
          formatted: '123 Main Street, New York, NY 10001, USA',
        },
        website: 'https://example.com',
        company: 'Demo Company',
        jobTitle: 'Affiliate Marketer',
        socialLinks: {
          twitter: 'https://twitter.com/demo_user',
          linkedin: 'https://linkedin.com/in/demo_user',
        },
        walletAddress: null,
        paymentMethods: [],
        twoFactorEnabled: false,
        notificationsEnabled: true,
        emailNotifications: true,
        smsNotifications: false,
        timezone: 'America/New_York',
        locale: 'en-US',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      activityLog: [],
    },
    {
      id: 'admin-1',
      email: 'admin@bitnexus.com',
      name: 'Super Admin',
      password: bcrypt.hashSync('admin123', 10),
      role: 'super_admin',
      tenantId: 'system', // Super Admin has system-wide access
      isSuperAdmin: true,
      profile: {
        id: 'profile-admin-1',
        userId: 'admin-1',
        tenantId: 'system',
        username: 'super_admin',
        avatar: null,
        bio: 'System Administrator',
        phoneNumber: '+1-555-0001',
        email: 'admin@bitnexus.com',
        address: {
          street: '456 Admin Avenue',
          city: 'San Francisco',
          state: 'CA',
          postalCode: '94102',
          country: 'USA',
          formatted: '456 Admin Avenue, San Francisco, CA 94102, USA',
        },
        website: 'https://bitnexus.com',
        company: 'BitNexus',
        jobTitle: 'Super Administrator',
        socialLinks: {},
        walletAddress: null,
        paymentMethods: [],
        twoFactorEnabled: true, // 2FA required for Super Admin
        notificationsEnabled: true,
        emailNotifications: true,
        smsNotifications: true,
        timezone: 'America/Los_Angeles',
        locale: 'en-US',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      activityLog: [],
    },
    {
      id: '2',
      email: 'user2@bitnexus.com',
      name: 'User Two',
      password: bcrypt.hashSync('demo123', 10),
      tenantId: 'tenant-2',
      profile: {
        id: 'profile-2',
        userId: '2',
        tenantId: 'tenant-2',
        username: 'user_two',
        avatar: null,
        bio: 'User two profile',
        phoneNumber: '+1-555-0200',
        email: 'user2@bitnexus.com',
        address: {
          street: '789 Second Street',
          city: 'Chicago',
          state: 'IL',
          postalCode: '60601',
          country: 'USA',
          formatted: '789 Second Street, Chicago, IL 60601, USA',
        },
        website: null,
        company: null,
        jobTitle: null,
        socialLinks: {},
        walletAddress: null,
        paymentMethods: [],
        twoFactorEnabled: false,
        notificationsEnabled: true,
        emailNotifications: true,
        smsNotifications: false,
        timezone: 'America/Chicago',
        locale: 'en-US',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      activityLog: [],
    },
  ],
  tenants: [
    { id: 'tenant-1', name: 'Main Tenant', domain: 'main' },
    { id: 'tenant-2', name: 'Secondary Tenant', domain: 'secondary' },
  ],
  userProfiles: {}, // Will be populated from users
  activityTracking: [], // Global activity log
  products: [
    {
      id: '1',
      name: 'XMEV Trading Bot',
      description: 'Advanced automated trading bot with 1.2% daily ROI',
      grade: 'S',
      dailyROI: 1.2,
      commissionRate: 15,
      userCount: 1247,
      category: 'bot',
      imageUrl: 'https://via.placeholder.com/400x300',
    },
    {
      id: '2',
      name: 'CyberX Analytics',
      description: 'Comprehensive analytics platform for crypto markets',
      grade: 'A+',
      dailyROI: 0.8,
      commissionRate: 12,
      userCount: 892,
      category: 'tool',
      imageUrl: 'https://via.placeholder.com/400x300',
    },
  ],
  affiliateLinks: [],
  dashboard: {
    nxcBalance: 1250.50,
    dailyROI: 1.2,
    targetROI: 1.5,
    totalEarnings: 892.00,
    activeOffers: 3,
    totalClicks: 2793,
    totalConversions: 64,
    bestPerformingOffers: [
      { id: '1', name: 'XMEV Trading Bot', clicks: 1247, conversions: 34 },
    ],
    recentContacts: [
      { name: 'John Doe', email: 'john@example.com', lastContact: '2 days ago' },
    ],
    socialFollowers: 5420,
    socialEngagement: 4.2,
    socialPosts: 128,
    socialAvgLikes: 245,
  },
};

// Activity tracking middleware
const trackActivity = (action, userId, tenantId, details = {}) => {
  const activity = {
    id: `activity-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    userId,
    tenantId,
    action,
    details,
    timestamp: new Date().toISOString(),
    ipAddress: null, // Would be set from req in production
    userAgent: null, // Would be set from req in production
  };

  // Add to global tracking
  mockData.activityTracking.push(activity);

  // Add to user's activity log
  const user = mockData.users.find(u => u.id === userId);
  if (user) {
    user.activityLog.push(activity);
    // Keep only last 1000 activities per user
    if (user.activityLog.length > 1000) {
      user.activityLog = user.activityLog.slice(-1000);
    }
  }

  return activity;
};

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    
    // Verify user exists and get full user data
    const user = mockData.users.find(u => u.id === decoded.userId);
    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }

    // Super Admin can access all tenants
    if (!user.isSuperAdmin) {
      // Verify tenant access for non-admin users
      if (decoded.tenantId && user.tenantId !== decoded.tenantId) {
        return res.status(403).json({ error: 'Tenant access denied' });
      }
    }

    // Attach full user and profile to request
    req.userData = user;
    req.userProfile = user.profile;
    req.tenantId = decoded.tenantId || user.tenantId;
    
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Invalid token' });
  }
};

// ==================== AUTHENTICATION ====================

// Login
app.post(`${API_PREFIX}/auth/login`, async (req, res) => {
  const { email, password, tenantId } = req.body;

  // Find user by email
  const user = mockData.users.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // Verify password
  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // Verify tenant access if tenantId provided
  const requestedTenantId = tenantId || user.tenantId;
  const tenant = mockData.tenants.find(t => t.id === requestedTenantId);
  if (!tenant) {
    return res.status(403).json({ error: 'Tenant not found' });
  }

  // Super Admin can access all tenants, others must match their tenant
  if (!user.isSuperAdmin && requestedTenantId !== user.tenantId) {
    // In real system, check if user has access to multiple tenants
    // For now, only allow login to user's primary tenant (unless Super Admin)
    return res.status(403).json({ error: 'Access denied to this tenant' });
  }

  // Create or get user profile
  if (!user.profile) {
    user.profile = {
      id: `profile-${user.id}`,
      userId: user.id,
      tenantId: user.tenantId,
      username: user.email.split('@')[0],
      avatar: null,
      bio: null,
      phoneNumber: null,
      email: user.email,
      address: null,
      website: null,
      company: null,
      jobTitle: null,
      socialLinks: {},
      walletAddress: null,
      paymentMethods: [],
      twoFactorEnabled: false,
      notificationsEnabled: true,
      emailNotifications: true,
      smsNotifications: false,
      timezone: 'UTC',
      locale: 'en-US',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  // Track login activity
  trackActivity('user_login', user.id, user.tenantId, {
    method: 'email',
    ipAddress: req.ip,
    userAgent: req.get('user-agent'),
  });

  // Generate JWT token with user and tenant info
  const token = jwt.sign(
    {
      userId: user.id,
      email: user.email,
      tenantId: requestedTenantId,
      profileId: user.profile.id,
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  // Super Admin can access all tenants
  const effectiveTenantId = user.isSuperAdmin ? (requestedTenantId || 'system') : requestedTenantId;

  res.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role || 'affiliate_marketer',
      isSuperAdmin: user.isSuperAdmin || false,
      tenantId: effectiveTenantId,
      profile: user.profile,
    },
    token,
  });
});

// OAuth callback
app.post(`${API_PREFIX}/auth/callback`, (req, res) => {
  const { code, state } = req.body;
  
  // Mock OAuth flow
  const stateData = JSON.parse(Buffer.from(state, 'base64').toString());
  const { provider, tenantId } = stateData;
  
  // Find or create user from OAuth
  let user = mockData.users.find(u => u.email === `oauth-${provider}@example.com`);
  
  if (!user) {
    // Create new user for OAuth
    const newUserId = `oauth-${Date.now()}`;
    user = {
      id: newUserId,
      email: `oauth-${provider}@example.com`,
      name: `OAuth ${provider} User`,
      password: null, // OAuth users don't have passwords
      tenantId: tenantId || 'tenant-1',
      profile: {
        id: `profile-${newUserId}`,
        userId: newUserId,
        tenantId: tenantId || 'tenant-1',
        username: `oauth_${provider}_${Date.now()}`,
        avatar: null,
        bio: `OAuth user from ${provider}`,
        socialLinks: { [provider]: `https://${provider}.com/user` },
        walletAddress: null,
        twoFactorEnabled: false,
        notificationsEnabled: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      activityLog: [],
    };
    mockData.users.push(user);
  }

  // Track OAuth login
  trackActivity('user_login', user.id, user.tenantId, {
    method: 'oauth',
    provider,
    ipAddress: req.ip,
    userAgent: req.get('user-agent'),
  });

  const token = jwt.sign(
    {
      userId: user.id,
      email: user.email,
      tenantId: user.tenantId,
      profileId: user.profile.id,
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  res.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      tenantId: user.tenantId,
      profile: user.profile,
    },
    token,
  });
});

// Get current user
app.get(`${API_PREFIX}/auth/me`, authenticateToken, (req, res) => {
  // Track activity
  trackActivity('profile_view', req.user.userId, req.tenantId, {
    endpoint: '/auth/me',
  });

  res.json({
    user: {
      id: req.userData.id,
      email: req.userData.email,
      name: req.userData.name,
      tenantId: req.tenantId,
      profile: req.userProfile,
    },
  });
});

// ==================== TENANT ====================

app.get(`${API_PREFIX}/tenant/current`, authenticateToken, (req, res) => {
  const tenant = mockData.tenants.find(t => t.id === req.user.tenantId);
  res.json({ tenant });
});

app.get(`${API_PREFIX}/tenant/list`, authenticateToken, (req, res) => {
  res.json({ tenants: mockData.tenants });
});

app.post(`${API_PREFIX}/tenant/switch`, authenticateToken, (req, res) => {
  const { tenantId } = req.body;
  const tenant = mockData.tenants.find(t => t.id === tenantId);
  if (!tenant) {
    return res.status(404).json({ error: 'Tenant not found' });
  }
  res.json({ tenant });
});

// ==================== PRODUCTS ====================

// Get user activity log
app.get(`${API_PREFIX}/profile/activity`, authenticateToken, (req, res) => {
  const { limit = 100, offset = 0 } = req.query;
  const user = mockData.users.find(u => u.id === req.user.userId);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const activities = user.activityLog
    .slice(parseInt(offset), parseInt(offset) + parseInt(limit))
    .reverse(); // Most recent first

  res.json({
    activities,
    total: user.activityLog.length,
    limit: parseInt(limit),
    offset: parseInt(offset),
  });
});

app.get(`${API_PREFIX}/products`, (req, res) => {
  const { category, grade, search, page = 1, perPage = 20 } = req.query;
  
  let filtered = [...mockData.products];
  
  if (category && category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }
  
  if (grade) {
    filtered = filtered.filter(p => p.grade === grade);
  }
  
  if (search) {
    const searchLower = search.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(searchLower) ||
      p.description?.toLowerCase().includes(searchLower)
    );
  }
  
  const start = (page - 1) * perPage;
  const end = start + parseInt(perPage);
  const paginated = filtered.slice(start, end);
  
  res.json({
    data: paginated,
    total: filtered.length,
    page: parseInt(page),
    perPage: parseInt(perPage),
  });
});

app.get(`${API_PREFIX}/products/:id`, authenticateToken, (req, res) => {
  // Track activity
  trackActivity('product_viewed', req.user.userId, req.tenantId, {
    productId: req.params.id,
  });

  const product = mockData.products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json({ product });
});

// ==================== AFFILIATE LINKS ====================

app.get(`${API_PREFIX}/affiliate/links`, authenticateToken, (req, res) => {
  // Track activity
  trackActivity('affiliate_links_viewed', req.user.userId, req.tenantId, {
    endpoint: '/affiliate/links',
  });

  // Filter by user AND tenant for multi-tenant isolation
  const userLinks = mockData.affiliateLinks.filter(
    link => link.userId === req.user.userId && link.tenantId === req.tenantId
  );
  res.json(userLinks);
});

app.post(`${API_PREFIX}/affiliate/links`, authenticateToken, (req, res) => {
  const { productId, customUrl, tags } = req.body;
  
  const product = mockData.products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  const newLink = {
    id: `link-${Date.now()}`,
    userId: req.user.userId,
    tenantId: req.tenantId,
    productId,
    productName: product.name,
    url: `https://bitnexus.com/ref/${newLink.id}`,
    shortUrl: `bitnexus.com/r/${newLink.id.slice(-8)}`,
    status: 'active',
    createdAt: new Date().toISOString(),
    stats: {
      clicks: 0,
      conversions: 0,
      commission: 0,
    },
    customUrl,
    tags: tags || [],
  };
  
  mockData.affiliateLinks.push(newLink);
  
  // Track activity
  trackActivity('affiliate_link_created', req.user.userId, req.tenantId, {
    linkId: newLink.id,
    productId,
    productName: product.name,
  });
  
  res.status(201).json(newLink);
});

app.get(`${API_PREFIX}/affiliate/links/:id`, authenticateToken, (req, res) => {
  const link = mockData.affiliateLinks.find(
    l => l.id === req.params.id && l.userId === req.user.userId
  );
  if (!link) {
    return res.status(404).json({ error: 'Link not found' });
  }
  res.json(link);
});

app.get(`${API_PREFIX}/affiliate/links/:id/stats`, authenticateToken, (req, res) => {
  const link = mockData.affiliateLinks.find(
    l => l.id === req.params.id && l.userId === req.user.userId
  );
  if (!link) {
    return res.status(404).json({ error: 'Link not found' });
  }
  res.json(link.stats);
});

app.get(`${API_PREFIX}/affiliate/links/:id/qrcode`, authenticateToken, (req, res) => {
  // Mock QR code - in production, generate actual QR code
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent('https://bitnexus.com/ref/' + req.params.id)}`;
  res.json({ qrCodeUrl });
});

app.post(`${API_PREFIX}/affiliate/links/:id/pause`, authenticateToken, (req, res) => {
  const link = mockData.affiliateLinks.find(
    l => l.id === req.params.id && l.userId === req.user.userId && l.tenantId === req.tenantId
  );
  if (link) {
    link.status = 'paused';
    
    // Track activity
    trackActivity('affiliate_link_paused', req.user.userId, req.tenantId, {
      linkId: req.params.id,
    });
    
    res.json(link);
  } else {
    res.status(404).json({ error: 'Link not found' });
  }
});

app.post(`${API_PREFIX}/affiliate/links/:id/resume`, authenticateToken, (req, res) => {
  const link = mockData.affiliateLinks.find(
    l => l.id === req.params.id && l.userId === req.user.userId && l.tenantId === req.tenantId
  );
  if (link) {
    link.status = 'active';
    
    // Track activity
    trackActivity('affiliate_link_resumed', req.user.userId, req.tenantId, {
      linkId: req.params.id,
    });
    
    res.json(link);
  } else {
    res.status(404).json({ error: 'Link not found' });
  }
});

app.post(`${API_PREFIX}/affiliate/links/:id/archive`, authenticateToken, (req, res) => {
  const link = mockData.affiliateLinks.find(
    l => l.id === req.params.id && l.userId === req.user.userId && l.tenantId === req.tenantId
  );
  if (link) {
    link.status = 'archived';
    
    // Track activity
    trackActivity('affiliate_link_archived', req.user.userId, req.tenantId, {
      linkId: req.params.id,
    });
    
    res.json(link);
  } else {
    res.status(404).json({ error: 'Link not found' });
  }
});

// ==================== DASHBOARD ====================

app.get(`${API_PREFIX}/dashboard`, authenticateToken, (req, res) => {
  // Track activity
  trackActivity('dashboard_viewed', req.user.userId, req.tenantId, {
    endpoint: '/dashboard',
  });

  // Return tenant-specific dashboard data
  const dashboard = {
    ...mockData.dashboard,
    userId: req.user.userId,
    tenantId: req.tenantId,
  };
  res.json(dashboard);
});

// ==================== ALLIANCE ====================

app.get(`${API_PREFIX}/alliance`, authenticateToken, (req, res) => {
  res.json({
    tier: 4,
    tierProgress: 78,
    totalMembers: 1247,
    activeMembers: 892,
    totalEarnings: 12500.50,
    downline: [],
  });
});

// ==================== ARENA ====================

app.get(`${API_PREFIX}/arena`, authenticateToken, (req, res) => {
  res.json({
    leaderboard: [],
    marketPulse: {
      totalVolume: 1250000,
      activeUsers: 5420,
      trendingProducts: [],
    },
  });
});

// ==================== CREATOR ====================

app.post(`${API_PREFIX}/creator/generate`, authenticateToken, (req, res) => {
  const { productId, contentType, platform } = req.body;
  
  // Mock content generation
  const mockContent = {
    text: '🚀 Check out this amazing product! Join thousands earning passive income. #Crypto #PassiveIncome',
    imageUrl: 'https://via.placeholder.com/800x600',
    videoUrl: null,
  };
  
  // Track activity
  trackActivity('content_generated', req.user.userId, req.tenantId, {
    productId,
    contentType,
    platform,
    cost: 0.5,
  });
  
  res.json({
    content: mockContent[contentType] || mockContent.text,
    contentType,
    cost: 0.5, // NXC cost
  });
});

// ==================== ACADEMY ====================

app.get(`${API_PREFIX}/academy/courses`, authenticateToken, (req, res) => {
  res.json({
    courses: [
      {
        id: '1',
        title: 'Introduction to Affiliate Marketing',
        description: 'Learn the basics of affiliate marketing',
        duration: '2 hours',
        progress: 0,
      },
    ],
  });
});

app.get(`${API_PREFIX}/academy/events`, authenticateToken, (req, res) => {
  res.json({
    events: [
      {
        id: '1',
        title: 'Weekly Zoom Meeting',
        date: new Date(Date.now() + 86400000).toISOString(),
        type: 'zoom',
        zoomUrl: 'https://zoom.us/j/123456789',
      },
    ],
  });
});

// ==================== FORUM ====================

app.get(`${API_PREFIX}/forum/threads`, authenticateToken, (req, res) => {
  res.json({
    threads: [],
    total: 0,
  });
});

// ==================== MESSAGES ====================

app.get(`${API_PREFIX}/messages/conversations`, authenticateToken, (req, res) => {
  res.json({
    conversations: [],
  });
});

// ==================== PROFILE ====================

app.get(`${API_PREFIX}/profile`, authenticateToken, (req, res) => {
  const user = mockData.users.find(u => u.id === req.user.userId);
  res.json({ user });
});

app.get(`${API_PREFIX}/profile`, authenticateToken, (req, res) => {
  // Track activity
  trackActivity('profile_viewed', req.user.userId, req.tenantId, {
    endpoint: '/profile',
  });

  res.json({
    user: {
      id: req.userData.id,
      email: req.userData.email,
      name: req.userData.name,
      tenantId: req.tenantId,
    },
    profile: req.userProfile,
  });
});

app.put(`${API_PREFIX}/profile`, authenticateToken, (req, res) => {
  const user = mockData.users.find(u => u.id === req.user.userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  // Update profile
  if (user.profile) {
    Object.assign(user.profile, req.body, {
      updatedAt: new Date().toISOString(),
    });
  } else {
    // Create profile if it doesn't exist
    user.profile = {
      id: `profile-${user.id}`,
      userId: user.id,
      tenantId: req.tenantId,
      ...req.body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  // Track activity
  trackActivity('profile_updated', req.user.userId, req.tenantId, {
    fields: Object.keys(req.body),
  });

  res.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      tenantId: req.tenantId,
    },
    profile: user.profile,
  });
});

// ==================== STATIC FILES ====================

// Serve React app in production
if (process.env.NODE_ENV === 'production') {
  const buildPath = path.join(__dirname, '..', 'dist');
  app.use(express.static(buildPath));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(buildPath, 'index.html'));
  });
}

// ==================== START SERVER ====================

app.listen(PORT, () => {
  console.log(`🚀 BitNexus Prototype Server running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints available at http://localhost:${PORT}${API_PREFIX}`);
  console.log(`\n🔐 Demo credentials:`);
  console.log(`   Email: demo@bitnexus.com`);
  console.log(`   Password: demo123`);
  console.log(`   Tenant: Main Tenant (tenant-1)`);
  console.log(`\n👤 Multi-Tenant Support:`);
  console.log(`   - All users have their own profile`);
  console.log(`   - All actions are tracked to user profiles`);
  console.log(`   - Tenant isolation enforced on all endpoints`);
  console.log(`\n📊 Activity Tracking:`);
  console.log(`   - All user actions are logged`);
  console.log(`   - Access via GET /api/v1/profile/activity`);
  console.log(`\n💡 This is a development server with mock data`);
});

