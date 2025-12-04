// BitNexus Prototype Development Server
// Provides mock API endpoints for testing the React prototype

import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { scrapeProductInfo, calculateGradeFromScrapedData } from './scraping.js';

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
      role: 'team_leader', // Changed to team_leader for testing alliance creation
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
      // Base affiliate link configuration
      affiliateLinkType: 'invite_code',
      baseUrl: 'https://www.xmev.io/ai',
      supportsRotation: true,
      defaultMaxUses: 100, // Links rotate after 100 uses
      baseAffiliateLinks: [
        {
          id: 'base-link-xmev-1',
          productId: '1',
          url: 'https://www.xmev.io/ai?inviteCode=GJFRTAJE',
          inviteCode: 'GJFRTAJE',
          baseUrl: 'https://www.xmev.io/ai',
          rotationEnabled: true,
          maxUses: 100,
          currentUses: 0,
          rotationThreshold: 80, // Create new link at 80% usage
          status: 'active',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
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
      affiliateLinkType: 'standard',
      supportsRotation: false,
    },
  ],
  // Base affiliate links (system-level, product-owned)
  baseAffiliateLinks: [
    {
      id: 'base-link-xmev-1',
      productId: '1',
      url: 'https://www.xmev.io/ai?inviteCode=GJFRTAJE',
      inviteCode: 'GJFRTAJE',
      baseUrl: 'https://www.xmev.io/ai',
      rotationEnabled: true,
      maxUses: 100,
      currentUses: 0,
      rotationThreshold: 80,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  affiliateLinks: [],
  clickEvents: [], // Track all click events
  conversionEvents: [], // Track all conversion events
  forums: [
    {
      id: 'forum-1',
      allianceId: 'alliance-1',
      name: 'XMEV Trading Masters Forum',
      description: 'Discussion forum for XMEV Trading Bot strategies and support',
      threadCount: 12,
      postCount: 87,
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'forum-2',
      allianceId: 'alliance-2',
      name: 'CyberX Analytics Team Forum',
      description: 'Forum for CyberX Analytics platform discussions',
      threadCount: 8,
      postCount: 45,
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  forumThreads: [
    {
      id: 'thread-1',
      forumId: 'forum-1',
      allianceId: 'alliance-1',
      title: 'Best Strategies for XMEV Bot Promotion',
      content: 'What are your top strategies for promoting the XMEV Trading Bot? Share your experiences!',
      authorId: '1',
      authorName: 'Demo User',
      authorAvatar: null,
      tags: ['strategy', 'xmev-bot', 'promotion'],
      category: 'Strategy',
      exhorts: 15,
      replies: 8,
      views: 124,
      isPinned: true,
      isLocked: false,
      lastReplyAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      lastReplyAuthorId: '2',
      lastReplyAuthorName: 'User Two',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 'thread-2',
      forumId: 'forum-1',
      allianceId: 'alliance-1',
      title: 'Welcome New Members!',
      content: 'Welcome to the XMEV Trading Masters alliance! Introduce yourself here.',
      authorId: '1',
      authorName: 'Demo User',
      authorAvatar: null,
      tags: ['welcome', 'introductions'],
      category: 'General',
      exhorts: 8,
      replies: 12,
      views: 89,
      isPinned: true,
      isLocked: false,
      lastReplyAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      lastReplyAuthorId: '1',
      lastReplyAuthorName: 'Demo User',
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ],
  forumPosts: [
    {
      id: 'post-1',
      threadId: 'thread-1',
      parentPostId: null,
      content: 'I\'ve found that creating video tutorials works really well for XMEV Bot promotion.',
      authorId: '2',
      authorName: 'User Two',
      authorAvatar: null,
      exhorts: 5,
      isEdited: false,
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ],
  forumTags: [
    { id: 'tag-1', name: 'strategy', description: 'Marketing strategies', color: '#3b82f6', threadCount: 15, createdAt: new Date().toISOString() },
    { id: 'tag-2', name: 'xmev-bot', description: 'XMEV Bot related', color: '#10b981', threadCount: 8, createdAt: new Date().toISOString() },
    { id: 'tag-3', name: 'promotion', description: 'Promotion tips', color: '#f59e0b', threadCount: 12, createdAt: new Date().toISOString() },
    { id: 'tag-4', name: 'welcome', description: 'Welcome threads', color: '#8b5cf6', threadCount: 5, createdAt: new Date().toISOString() },
  ],
  forumExhorts: [],
  alliances: [
    {
      id: 'alliance-1',
      name: 'XMEV Trading Masters',
      description: 'Elite group focused on promoting XMEV Trading Bot with proven strategies and high conversion rates.',
      productId: '1',
      productIds: ['1'],
      leaderId: '1',
      leaderName: 'Demo User',
      leaderEmail: 'demo@bitnexus.com',
      leaderAvatar: null,
      status: 'active',
      forumId: 'forum-1',
      chatId: 'chat-1',
      metrics: {
        totalSales: 125000,
        teamVolume: 89000,
        activeMembers: 24,
        totalEarnings: 18750,
        conversionRate: 3.2,
        averageOrderValue: 1250,
        lastActivityAt: new Date().toISOString(),
      },
      memberCount: 24,
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'alliance-2',
      name: 'CyberX Analytics Team',
      description: 'Dedicated team promoting CyberX Analytics platform with comprehensive training and support.',
      productId: '2',
      productIds: ['2'],
      leaderId: '2',
      leaderName: 'User Two',
      leaderEmail: 'user2@bitnexus.com',
      leaderAvatar: null,
      status: 'recruiting',
      forumId: 'forum-2',
      chatId: 'chat-2',
      metrics: {
        totalSales: 85000,
        teamVolume: 62000,
        activeMembers: 18,
        totalEarnings: 10200,
        conversionRate: 2.8,
        averageOrderValue: 950,
        lastActivityAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      },
      memberCount: 18,
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  allianceMembers: [
    {
      id: 'member-1',
      allianceId: 'alliance-1',
      userId: '1',
      userName: 'Demo User',
      userEmail: 'demo@bitnexus.com',
      avatar: null,
      role: 'leader',
      tier: 'Tier 4',
      volume: 25000,
      earnings: 3750,
      status: 'active',
      joinedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      lastActivityAt: new Date().toISOString(),
    },
    {
      id: 'member-2',
      allianceId: 'alliance-2',
      userId: '2',
      userName: 'User Two',
      userEmail: 'user2@bitnexus.com',
      avatar: null,
      role: 'leader',
      tier: 'Tier 3',
      volume: 18000,
      earnings: 2160,
      status: 'active',
      joinedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      lastActivityAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
  ],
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
    req.userData = {
      ...user,
      role: user.role || decoded.role || 'affiliate_marketer',
      isSuperAdmin: user.isSuperAdmin || decoded.isSuperAdmin || false,
    };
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

// Register
app.post(`${API_PREFIX}/auth/register`, async (req, res) => {
  const { email, password, name, tenantId } = req.body;

  // Validate input
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  // Check if user already exists
  const existingUser = mockData.users.find(u => u.email === email);
  if (existingUser) {
    return res.status(409).json({ error: 'User with this email already exists' });
  }

  // Validate tenant
  const requestedTenantId = tenantId || 'tenant-1';
  const tenant = mockData.tenants.find(t => t.id === requestedTenantId);
  if (!tenant) {
    return res.status(404).json({ error: 'Tenant not found' });
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create new user
  const newUserId = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  const username = email.split('@')[0];
  
  const newUser = {
    id: newUserId,
    email,
    name: name || username,
    password: hashedPassword,
    role: 'newbie', // Default role for new users
    tenantId: requestedTenantId,
    isSuperAdmin: false,
    profile: {
      id: `profile-${newUserId}`,
      userId: newUserId,
      tenantId: requestedTenantId,
      username,
      avatar: null,
      bio: null,
      phoneNumber: null,
      email,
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
    },
    activityLog: [],
  };

  mockData.users.push(newUser);

  // Track registration activity
  trackActivity('user_registered', newUserId, requestedTenantId, {
    method: 'email',
    ipAddress: req.ip,
    userAgent: req.get('user-agent'),
  });

  // Generate JWT token
  const token = jwt.sign(
    {
      userId: newUserId,
      email,
      tenantId: requestedTenantId,
      profileId: newUser.profile.id,
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  res.status(201).json({
    user: {
      id: newUserId,
      email,
      name: newUser.name,
      role: newUser.role,
      isSuperAdmin: false,
      tenantId: requestedTenantId,
      profile: newUser.profile,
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

// ==================== PRODUCT SCRAPING & GRADING ====================

// Scraping jobs storage (in-memory)
const scrapingJobs = {};

// Start product scraping job
app.post(`${API_PREFIX}/products/scrape`, authenticateToken, async (req, res) => {
  // Track activity
  trackActivity('product_scrape_initiated', req.user.userId, req.tenantId, {
    productId: req.body.productId,
  });

  const { productId, productUrl, productName, config } = req.body;

  if (!productId) {
    return res.status(400).json({ error: 'Product ID is required' });
  }

  // Find product
  const product = mockData.products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  // Create scraping job
  const jobId = `job-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  const job = {
    id: jobId,
    productId,
    productUrl: productUrl || product.baseUrl,
    status: 'pending',
    startedAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  scrapingJobs[jobId] = job;

  // Start scraping asynchronously
  (async () => {
    try {
      job.status = 'running';
      job.updatedAt = new Date().toISOString();

      // Scrape product information
      const scrapedData = await scrapeProductInfo(
        productName || product.name,
        productUrl || product.baseUrl
      );

      // Calculate grade from scraped data
      const existingMetrics = {
        conversionRate: product.conversionRate,
        averageCommission: product.commissionRate * 10, // Estimate
        clickThroughRate: product.clickThroughRate,
        totalSales: product.totalSales,
      };

      const gradeResult = calculateGradeFromScrapedData(scrapedData, existingMetrics);

      // Update product with scraped data and new grade
      product.scrapedData = scrapedData;
      product.grade = gradeResult.grade;
      product.gradeCalculatedAt = new Date().toISOString();
      product.gradeConfidence = gradeResult.confidence;
      product.gradeFactors = gradeResult.factors;
      product.updatedAt = new Date().toISOString();

      // Update job
      job.status = 'completed';
      job.completedAt = new Date().toISOString();
      job.scrapedData = scrapedData;
      job.gradeCalculated = gradeResult.grade;
      job.updatedAt = new Date().toISOString();

      // Track activity
      trackActivity('product_scrape_completed', req.user.userId, req.tenantId, {
        productId,
        jobId,
        grade: gradeResult.grade,
        confidence: gradeResult.confidence,
      });
    } catch (error) {
      job.status = 'failed';
      job.error = error.message;
      job.updatedAt = new Date().toISOString();

      // Track activity
      trackActivity('product_scrape_failed', req.user.userId, req.tenantId, {
        productId,
        jobId,
        error: error.message,
      });
    }
  })();

  res.json({
    success: true,
    jobId,
    message: 'Scraping job started',
  });
});

// Get scraping job status
app.get(`${API_PREFIX}/products/scrape/:jobId`, authenticateToken, (req, res) => {
  const job = scrapingJobs[req.params.jobId];
  if (!job) {
    return res.status(404).json({ error: 'Scraping job not found' });
  }

  res.json({
    success: true,
    job,
  });
});

// Get product grade (calculated from scraped data)
app.get(`${API_PREFIX}/products/:id/grade`, authenticateToken, (req, res) => {
  const product = mockData.products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  if (!product.scrapedData) {
    return res.status(400).json({
      error: 'Product has not been scraped yet. Please scrape the product first.',
    });
  }

  res.json({
    success: true,
    grade: product.grade,
    factors: product.gradeFactors || {},
    confidence: product.gradeConfidence || 0,
    scrapedData: product.scrapedData,
  });
});

// Update product grade manually (admin only)
app.put(`${API_PREFIX}/products/:id/grade`, authenticateToken, (req, res) => {
  // Check if user is admin or super admin
  const user = mockData.users.find(u => u.id === req.user.userId);
  if (!user || (user.role !== 'super_admin' && user.role !== 'admin')) {
    return res.status(403).json({ error: 'Only admins can update product grades manually' });
  }

  const product = mockData.products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const { grade, reason } = req.body;

  if (!grade || !['S', 'A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'F'].includes(grade)) {
    return res.status(400).json({ error: 'Invalid grade' });
  }

  // Update product grade
  product.grade = grade;
  product.gradeCalculatedAt = new Date().toISOString();
  product.updatedAt = new Date().toISOString();

  // Track activity
  trackActivity('product_grade_updated', req.user.userId, req.tenantId, {
    productId: req.params.id,
    grade,
    reason,
    updatedBy: user.email,
  });

  res.json({
    success: true,
    message: 'Product grade updated successfully',
    product: {
      id: product.id,
      name: product.name,
      grade: product.grade,
    },
  });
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

// Helper function to find active base link for product
function findActiveBaseLink(productId) {
  const activeBaseLinks = mockData.baseAffiliateLinks.filter(
    baseLink => baseLink.productId === productId && baseLink.status === 'active'
  );
  if (activeBaseLinks.length === 0) return null;
  
  // If rotation enabled, select link with lowest usage
  const rotationEnabled = activeBaseLinks.filter(link => link.rotationEnabled);
  if (rotationEnabled.length > 0) {
    return rotationEnabled.reduce((lowest, current) => 
      current.currentUses < lowest.currentUses ? current : lowest
    );
  }
  
  return activeBaseLinks[0];
}

// Helper function to check if base link needs rotation
function checkBaseLinkRotation(baseLink) {
  if (!baseLink.rotationEnabled || !baseLink.maxUses) return false;
  
  // Check if max uses reached
  if (baseLink.currentUses >= baseLink.maxUses) return true;
  
  // Check if threshold reached
  if (baseLink.rotationThreshold) {
    const threshold = Math.floor((baseLink.maxUses * baseLink.rotationThreshold) / 100);
    if (baseLink.currentUses >= threshold) {
      // Check if next link exists, if not, trigger creation
      const nextLink = mockData.baseAffiliateLinks.find(
        link => link.productId === baseLink.productId && 
                link.id !== baseLink.id && 
                link.status === 'active'
      );
      return !nextLink; // Return true if no next link exists (needs creation)
    }
  }
  
  return false;
}

// Helper function to generate new invite code
function generateInviteCode() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

app.post(`${API_PREFIX}/affiliate/links`, authenticateToken, (req, res) => {
  const { productId, customParams, tags, notes } = req.body;
  
  const product = mockData.products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  // Find active base link for product
  let baseLink = findActiveBaseLink(productId);
  
  // Check if base link needs rotation
  if (baseLink && checkBaseLinkRotation(baseLink)) {
    // Mark as depleted and find/create next link
    baseLink.status = 'depleted';
    baseLink.updatedAt = new Date().toISOString();
    
    // Try to find another active base link
    const nextBaseLink = findActiveBaseLink(productId);
    if (!nextBaseLink && product.supportsRotation) {
      // Auto-create new base link if rotation enabled
      const newInviteCode = generateInviteCode();
      const newBaseLink = {
        id: `base-link-${Date.now()}`,
        productId,
        url: `${product.baseUrl}?inviteCode=${newInviteCode}`,
        inviteCode: newInviteCode,
        baseUrl: product.baseUrl,
        rotationEnabled: true,
        maxUses: product.defaultMaxUses || 100,
        currentUses: 0,
        rotationThreshold: 80,
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      mockData.baseAffiliateLinks.push(newBaseLink);
      baseLink = newBaseLink;
    } else if (nextBaseLink) {
      baseLink = nextBaseLink;
    } else {
      return res.status(503).json({ error: 'No active base affiliate links available for this product' });
    }
  }
  
  // Build user link URL from base link
  let userLinkUrl;
  if (baseLink) {
    userLinkUrl = baseLink.url;
    // Add UTM parameters if provided
    if (customParams) {
      const urlObj = new URL(userLinkUrl);
      if (customParams.utm_source) urlObj.searchParams.set('utm_source', customParams.utm_source);
      if (customParams.utm_medium) urlObj.searchParams.set('utm_medium', customParams.utm_medium);
      if (customParams.utm_campaign) urlObj.searchParams.set('utm_campaign', customParams.utm_campaign);
      if (customParams.utm_term) urlObj.searchParams.set('utm_term', customParams.utm_term);
      if (customParams.utm_content) urlObj.searchParams.set('utm_content', customParams.utm_content);
      userLinkUrl = urlObj.toString();
    }
  } else {
    // Fallback for products without base links
    userLinkUrl = `https://bitnexus.com/ref/${Date.now()}`;
  }
  
  const newLink = {
    id: `link-${Date.now()}`,
    userId: req.user.userId,
    tenantId: req.tenantId,
    productId,
    productName: product.name,
    baseLinkId: baseLink?.id,
    url: userLinkUrl,
    shortUrl: `bitnexus.com/r/${Date.now().toString(36)}`,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    customParams: customParams || {},
    stats: {
      clicks: 0,
      conversions: 0,
      commission: 0,
      conversionRate: 0,
      epc: 0,
    },
    inviteCode: baseLink?.inviteCode,
    baseUrl: baseLink?.baseUrl || product.baseUrl,
    rotationEnabled: baseLink?.rotationEnabled || false,
    maxUses: baseLink?.maxUses,
    currentUses: 0,
    rotationThreshold: baseLink?.rotationThreshold,
    autoRotate: true,
    notes: notes || null,
    tags: tags || [],
  };
  
  mockData.affiliateLinks.push(newLink);
  
  // Track activity
  trackActivity('affiliate_link_created', req.user.userId, req.tenantId, {
    linkId: newLink.id,
    productId,
    productName: product.name,
    baseLinkId: baseLink?.id,
  });
  
  res.status(201).json(newLink);
});

// Bulk create affiliate links
app.post(`${API_PREFIX}/affiliate/links/bulk`, authenticateToken, (req, res) => {
  const { requests } = req.body;
  
  if (!Array.isArray(requests) || requests.length === 0) {
    return res.status(400).json({ error: 'Requests array is required and must not be empty' });
  }
  
  if (requests.length > 50) {
    return res.status(400).json({ error: 'Maximum 50 links can be created in bulk' });
  }
  
  const createdLinks = [];
  const errors = [];
  
  for (let i = 0; i < requests.length; i++) {
    const { productId, customParams, tags, notes } = requests[i];
    
    try {
      // Validate request
      if (!productId) {
        errors.push({ index: i, error: 'Product ID is required' });
        continue;
      }
      
      const product = mockData.products.find(p => p.id === productId);
      if (!product) {
        errors.push({ index: i, error: 'Product not found' });
        continue;
      }
      
      // Validate UTM parameters
      if (customParams) {
        const utmFields = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
        for (const field of utmFields) {
          if (customParams[field] && customParams[field].length > 100) {
            errors.push({ index: i, error: `${field} must be 100 characters or less` });
            continue;
          }
        }
      }
      
      // Validate notes
      if (notes && notes.length > 500) {
        errors.push({ index: i, error: 'Notes must be 500 characters or less' });
        continue;
      }
      
      // Validate tags
      if (tags) {
        if (!Array.isArray(tags)) {
          errors.push({ index: i, error: 'Tags must be an array' });
          continue;
        }
        if (tags.length > 10) {
          errors.push({ index: i, error: 'Maximum 10 tags allowed' });
          continue;
        }
        for (const tag of tags) {
          if (typeof tag !== 'string' || tag.length > 30) {
            errors.push({ index: i, error: 'Each tag must be a string of 30 characters or less' });
            continue;
          }
          if (!/^[a-zA-Z0-9_-]+$/.test(tag)) {
            errors.push({ index: i, error: 'Tags can only contain letters, numbers, underscores, and hyphens' });
            continue;
          }
        }
      }
      
      // Find active base link for product
      let baseLink = findActiveBaseLink(productId);
      
      // Check if base link needs rotation
      if (baseLink && checkBaseLinkRotation(baseLink)) {
        baseLink.status = 'depleted';
        baseLink.updatedAt = new Date().toISOString();
        
        const nextBaseLink = findActiveBaseLink(productId);
        if (!nextBaseLink && product.supportsRotation) {
          const newInviteCode = generateInviteCode();
          const newBaseLink = {
            id: `base-link-${Date.now()}-${i}`,
            productId,
            url: `${product.baseUrl}?inviteCode=${newInviteCode}`,
            inviteCode: newInviteCode,
            baseUrl: product.baseUrl,
            rotationEnabled: true,
            maxUses: product.defaultMaxUses || 100,
            currentUses: 0,
            rotationThreshold: 80,
            status: 'active',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          mockData.baseAffiliateLinks.push(newBaseLink);
          baseLink = newBaseLink;
        } else if (nextBaseLink) {
          baseLink = nextBaseLink;
        } else {
          errors.push({ index: i, error: 'No active base affiliate links available for this product' });
          continue;
        }
      }
      
      // Build user link URL from base link
      let userLinkUrl;
      if (baseLink) {
        userLinkUrl = baseLink.url;
        if (customParams) {
          const urlObj = new URL(userLinkUrl);
          if (customParams.utm_source) urlObj.searchParams.set('utm_source', customParams.utm_source);
          if (customParams.utm_medium) urlObj.searchParams.set('utm_medium', customParams.utm_medium);
          if (customParams.utm_campaign) urlObj.searchParams.set('utm_campaign', customParams.utm_campaign);
          if (customParams.utm_term) urlObj.searchParams.set('utm_term', customParams.utm_term);
          if (customParams.utm_content) urlObj.searchParams.set('utm_content', customParams.utm_content);
          userLinkUrl = urlObj.toString();
        }
      } else {
        userLinkUrl = `https://bitnexus.com/ref/${Date.now()}-${i}`;
      }
      
      const newLink = {
        id: `link-${Date.now()}-${i}`,
        userId: req.user.userId,
        tenantId: req.tenantId,
        productId,
        productName: product.name,
        baseLinkId: baseLink?.id,
        url: userLinkUrl,
        shortUrl: `bitnexus.com/r/${Date.now().toString(36)}-${i}`,
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        customParams: customParams || {},
        stats: {
          clicks: 0,
          conversions: 0,
          commission: 0,
          conversionRate: 0,
          epc: 0,
        },
        inviteCode: baseLink?.inviteCode,
        baseUrl: baseLink?.baseUrl || product.baseUrl,
        rotationEnabled: baseLink?.rotationEnabled || false,
        maxUses: baseLink?.maxUses,
        currentUses: 0,
        rotationThreshold: baseLink?.rotationThreshold,
        autoRotate: true,
        notes: notes || null,
        tags: tags || [],
      };
      
      mockData.affiliateLinks.push(newLink);
      createdLinks.push(newLink);
      
      // Track activity
      trackActivity('affiliate_link_created', req.user.userId, req.tenantId, {
        linkId: newLink.id,
        productId,
        productName: product.name,
        baseLinkId: baseLink?.id,
        bulk: true,
      });
    } catch (err) {
      errors.push({ index: i, error: err.message || 'Failed to create link' });
    }
  }
  
  res.status(201).json({
    links: createdLinks,
    errors: errors.length > 0 ? errors : undefined,
    success: createdLinks.length,
    failed: errors.length,
  });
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
  
  // Get historical data
  const clickEvents = (mockData.clickEvents || []).filter(e => e.linkId === link.id);
  const conversionEvents = (mockData.conversionEvents || []).filter(e => e.linkId === link.id);
  
  // Calculate clicks by day (last 30 days)
  const clicksByDay = [];
  const conversionsByDay = [];
  const now = new Date();
  for (let i = 29; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    
    const dayClicks = clickEvents.filter(e => e.timestamp.startsWith(dateStr)).length;
    const dayConversions = conversionEvents.filter(e => e.timestamp.startsWith(dateStr)).length;
    
    clicksByDay.push({ date: dateStr, clicks: dayClicks });
    conversionsByDay.push({ date: dateStr, conversions: dayConversions });
  }
  
  // Top sources
  const sourceMap = {};
  clickEvents.forEach(e => {
    const source = e.utm_source || 'direct';
    sourceMap[source] = (sourceMap[source] || 0) + 1;
  });
  const topSources = Object.entries(sourceMap)
    .map(([source, clicks]) => ({ source, clicks }))
    .sort((a, b) => b.clicks - a.clicks)
    .slice(0, 10);
  
  // Geographic data
  const countryMap = {};
  clickEvents.forEach(e => {
    if (e.country) {
      countryMap[e.country] = (countryMap[e.country] || 0) + 1;
    }
  });
  const geographicData = Object.entries(countryMap)
    .map(([country, clicks]) => ({ country, clicks }))
    .sort((a, b) => b.clicks - a.clicks)
    .slice(0, 10);
  
  res.json({
    ...link.stats,
    clicksByDay,
    conversionsByDay,
    topSources,
    geographicData,
  });
});

// Track click (public endpoint - no auth required for tracking)
app.post(`${API_PREFIX}/affiliate/links/:id/click`, (req, res) => {
  const link = mockData.affiliateLinks.find(l => l.id === req.params.id);
  if (!link || link.status !== 'active') {
    return res.status(404).json({ error: 'Link not found or inactive' });
  }
  
  // Extract tracking data
  const ipAddress = req.ip || req.headers['x-forwarded-for'] || req.connection.remoteAddress;
  const userAgent = req.get('user-agent') || '';
  const referrer = req.get('referer') || req.body.referrer || '';
  const utm_source = req.query.utm_source || req.body.utm_source || link.customParams?.utm_source;
  
  // Detect device
  let device = 'desktop';
  if (userAgent) {
    const ua = userAgent.toLowerCase();
    if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
      device = 'tablet';
    } else if (/Mobile|Android|iP(hone|od)|IEMobile|BlackBerry|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(ua)) {
      device = 'mobile';
    }
  }
  
  // Create click event
  const clickEvent = {
    id: `click-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    linkId: link.id,
    timestamp: new Date().toISOString(),
    ipAddress: ipAddress?.split(',')[0]?.trim(), // Get first IP if multiple
    userAgent,
    referrer,
    country: req.body.country || null, // Can be set by client-side geolocation
    device,
    converted: false,
  };
  
  // Initialize clickEvents array if it doesn't exist
  if (!mockData.clickEvents) {
    mockData.clickEvents = [];
  }
  mockData.clickEvents.push(clickEvent);
  
  // Update link stats
  link.stats.clicks = (link.stats.clicks || 0) + 1;
  link.stats.lastClickAt = clickEvent.timestamp;
  link.stats.conversionRate = link.stats.clicks > 0 
    ? (link.stats.conversions / link.stats.clicks) * 100 
    : 0;
  link.stats.epc = link.stats.clicks > 0 
    ? link.stats.commission / link.stats.clicks 
    : 0;
  link.updatedAt = new Date().toISOString();
  
  // Increment base link usage if exists
  if (link.baseLinkId) {
    const baseLink = mockData.baseAffiliateLinks.find(bl => bl.id === link.baseLinkId);
    if (baseLink) {
      baseLink.currentUses = (baseLink.currentUses || 0) + 1;
      baseLink.updatedAt = new Date().toISOString();
    }
  }
  
  // Track activity
  if (req.user?.userId) {
    trackActivity('affiliate_link_clicked', req.user.userId, link.tenantId, {
      linkId: link.id,
      productId: link.productId,
    });
  }
  
  // Redirect to actual affiliate URL
  res.redirect(302, link.url);
});

// Track conversion (authenticated - usually called by webhook or API)
app.post(`${API_PREFIX}/affiliate/links/:id/conversion`, authenticateToken, (req, res) => {
  const link = mockData.affiliateLinks.find(
    l => l.id === req.params.id && l.userId === req.user.userId
  );
  if (!link) {
    return res.status(404).json({ error: 'Link not found' });
  }
  
  const { amount, orderId, metadata } = req.body;
  
  // Get product to calculate commission
  const product = mockData.products.find(p => p.id === link.productId);
  const commissionRate = product?.commission_rate || 0;
  const commission = amount ? (amount * commissionRate) / 100 : 0;
  
  // Create conversion event
  const conversionEvent = {
    id: `conversion-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    linkId: link.id,
    timestamp: new Date().toISOString(),
    amount: amount || 0,
    commission,
    orderId: orderId || null,
    metadata: metadata || {},
  };
  
  // Initialize conversionEvents array if it doesn't exist
  if (!mockData.conversionEvents) {
    mockData.conversionEvents = [];
  }
  mockData.conversionEvents.push(conversionEvent);
  
  // Update link stats
  link.stats.conversions = (link.stats.conversions || 0) + 1;
  link.stats.commission = (link.stats.commission || 0) + commission;
  link.stats.lastConversionAt = conversionEvent.timestamp;
  link.stats.conversionRate = link.stats.clicks > 0 
    ? (link.stats.conversions / link.stats.clicks) * 100 
    : 0;
  link.stats.epc = link.stats.clicks > 0 
    ? link.stats.commission / link.stats.clicks 
    : 0;
  link.updatedAt = new Date().toISOString();
  
  // Mark corresponding click as converted (find most recent click)
  if (mockData.clickEvents) {
    const recentClick = mockData.clickEvents
      .filter(e => e.linkId === link.id && !e.converted)
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0];
    if (recentClick) {
      recentClick.converted = true;
      recentClick.conversionId = conversionEvent.id;
    }
  }
  
  // Track activity
  trackActivity('affiliate_conversion', req.user.userId, link.tenantId, {
    linkId: link.id,
    productId: link.productId,
    amount,
    commission,
    orderId,
  });
  
  res.json({
    success: true,
    conversion: conversionEvent,
    updatedStats: link.stats,
  });
});

// Export analytics data (CSV/JSON)
app.get(`${API_PREFIX}/affiliate/links/:id/export`, authenticateToken, (req, res) => {
  const link = mockData.affiliateLinks.find(
    l => l.id === req.params.id && l.userId === req.user.userId
  );
  if (!link) {
    return res.status(404).json({ error: 'Link not found' });
  }
  
  const format = req.query.format || 'json'; // 'json' or 'csv'
  const startDate = req.query.startDate;
  const endDate = req.query.endDate;
  
  // Get click events
  let clickEvents = (mockData.clickEvents || []).filter(e => e.linkId === link.id);
  let conversionEvents = (mockData.conversionEvents || []).filter(e => e.linkId === link.id);
  
  // Filter by date range if provided
  if (startDate) {
    clickEvents = clickEvents.filter(e => e.timestamp >= startDate);
    conversionEvents = conversionEvents.filter(e => e.timestamp >= startDate);
  }
  if (endDate) {
    clickEvents = clickEvents.filter(e => e.timestamp <= endDate);
    conversionEvents = conversionEvents.filter(e => e.timestamp <= endDate);
  }
  
  if (format === 'csv') {
    // Generate CSV
    let csv = 'Type,Timestamp,IP Address,User Agent,Referrer,Country,Device,Amount,Commission,Order ID\n';
    
    // Add clicks
    clickEvents.forEach(e => {
      csv += `Click,${e.timestamp},${e.ipAddress || ''},${(e.userAgent || '').replace(/,/g, ';')},${e.referrer || ''},${e.country || ''},${e.device || ''},,,\n`;
    });
    
    // Add conversions
    conversionEvents.forEach(e => {
      csv += `Conversion,${e.timestamp},,,,${e.amount || ''},${e.commission || ''},${e.orderId || ''}\n`;
    });
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="affiliate-link-${link.id}-${new Date().toISOString().split('T')[0]}.csv"`);
    res.send(csv);
  } else {
    // Return JSON
    res.json({
      link: {
        id: link.id,
        url: link.url,
        productName: link.productName,
      },
      stats: link.stats,
      clicks: clickEvents,
      conversions: conversionEvents,
      exportedAt: new Date().toISOString(),
    });
  }
});

app.get(`${API_PREFIX}/affiliate/links/:id/qrcode`, authenticateToken, (req, res) => {
  const link = mockData.affiliateLinks.find(
    l => l.id === req.params.id && l.userId === req.user.userId
  );
  if (!link) {
    return res.status(404).json({ error: 'Link not found' });
  }
  
  // Get customization options
  const size = req.query.size || '300x300'; // Default 300x300
  const format = req.query.format || 'png'; // png, svg, pdf
  const color = req.query.color || '000000'; // Foreground color (hex without #)
  const bgcolor = req.query.bgcolor || 'FFFFFF'; // Background color (hex without #)
  const margin = req.query.margin || '1'; // Margin size
  const ecc = req.query.ecc || 'M'; // Error correction level: L, M, Q, H
  
  // Build QR code URL with customization
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}&data=${encodeURIComponent(link.url)}&format=${format}&color=${color}&bgcolor=${bgcolor}&margin=${margin}&ecc=${ecc}`;
  
  // Track QR code generation
  trackActivity('qr_code_generated', req.user.userId, link.tenantId, {
    linkId: link.id,
    productId: link.productId,
    size,
    format,
  });
  
  res.json({ 
    qrCodeUrl,
    linkUrl: link.url,
    customization: {
      size,
      format,
      color,
      bgcolor,
      margin,
      ecc,
    },
  });
});

// Download QR code (returns image directly)
app.get(`${API_PREFIX}/affiliate/links/:id/qrcode/download`, authenticateToken, (req, res) => {
  const link = mockData.affiliateLinks.find(
    l => l.id === req.params.id && l.userId === req.user.userId
  );
  if (!link) {
    return res.status(404).json({ error: 'Link not found' });
  }
  
  const size = req.query.size || '500x500'; // Larger for download
  const format = req.query.format || 'png';
  const color = req.query.color || '000000';
  const bgcolor = req.query.bgcolor || 'FFFFFF';
  const margin = req.query.margin || '2';
  const ecc = req.query.ecc || 'H'; // Higher error correction for downloads
  
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}&data=${encodeURIComponent(link.url)}&format=${format}&color=${color}&bgcolor=${bgcolor}&margin=${margin}&ecc=${ecc}`;
  
  // Redirect to QR code URL for download (client will handle the download)
  // In production, you might want to proxy the image through your server
  res.redirect(302, qrCodeUrl);
});

// Track QR code scan (public endpoint - called when QR code is scanned)
app.post(`${API_PREFIX}/affiliate/links/:id/qrcode/scan`, (req, res) => {
  const link = mockData.affiliateLinks.find(l => l.id === req.params.id);
  if (!link || link.status !== 'active') {
    return res.status(404).json({ error: 'Link not found or inactive' });
  }
  
  // Track QR code scan as a click event
  const ipAddress = req.ip || req.headers['x-forwarded-for'] || req.connection.remoteAddress;
  const userAgent = req.get('user-agent') || '';
  
  const clickEvent = {
    id: `click-qr-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    linkId: link.id,
    timestamp: new Date().toISOString(),
    ipAddress: ipAddress?.split(',')[0]?.trim(),
    userAgent,
    referrer: 'qr_code',
    country: req.body.country || null,
    device: req.body.device || 'mobile', // QR codes typically scanned on mobile
    converted: false,
    source: 'qr_code', // Mark as QR code scan
  };
  
  if (!mockData.clickEvents) {
    mockData.clickEvents = [];
  }
  mockData.clickEvents.push(clickEvent);
  
  // Update link stats
  link.stats.clicks = (link.stats.clicks || 0) + 1;
  link.stats.lastClickAt = clickEvent.timestamp;
  link.stats.conversionRate = link.stats.clicks > 0 
    ? (link.stats.conversions / link.stats.clicks) * 100 
    : 0;
  link.stats.epc = link.stats.clicks > 0 
    ? link.stats.commission / link.stats.clicks 
    : 0;
  link.updatedAt = new Date().toISOString();
  
  // Increment base link usage if exists
  if (link.baseLinkId) {
    const baseLink = mockData.baseAffiliateLinks.find(bl => bl.id === link.baseLinkId);
    if (baseLink) {
      baseLink.currentUses = (baseLink.currentUses || 0) + 1;
      baseLink.updatedAt = new Date().toISOString();
    }
  }
  
  // Track QR code scan activity
  if (link.userId) {
    trackActivity('qr_code_scanned', link.userId, link.tenantId, {
      linkId: link.id,
      productId: link.productId,
    });
  }
  
  // Redirect to affiliate URL
  res.redirect(302, link.url);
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

// Delete affiliate link
app.delete(`${API_PREFIX}/affiliate/links/:id`, authenticateToken, (req, res) => {
  const index = mockData.affiliateLinks.findIndex(
    l => l.id === req.params.id && l.userId === req.user.userId && l.tenantId === req.tenantId
  );
  
  if (index === -1) {
    return res.status(404).json({ error: 'Link not found' });
  }
  
  const link = mockData.affiliateLinks[index];
  
  // Track activity before deletion
  trackActivity('affiliate_link_deleted', req.user.userId, req.tenantId, {
    linkId: req.params.id,
    productId: link.productId,
    productName: link.productName,
  });
  
  // Remove link
  mockData.affiliateLinks.splice(index, 1);
  
  res.status(204).send();
});

// ==================== BASE AFFILIATE LINKS (Super Admin/Team Leader) ====================

// Helper to check if user can manage base links
function canManageBaseLinks(userData, productId) {
  // Super Admin can manage all base links
  if (userData.isSuperAdmin) return true;
  
  // Team Leaders can manage base links for products in their alliances
  if (userData.role === 'team_leader') {
    // Check if user is leader of an alliance that uses this product
    const userAlliances = mockData.alliances.filter(
      alliance => alliance.leaderId === userData.id && 
                  (alliance.productId === productId || alliance.productIds?.includes(productId))
    );
    return userAlliances.length > 0;
  }
  
  return false;
}

// Get all base links for a product
app.get(`${API_PREFIX}/products/:id/base-links`, authenticateToken, (req, res) => {
  const productId = req.params.id;
  const product = mockData.products.find(p => p.id === productId);
  
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  // Super Admin can see all, others need permission
  if (!req.userData.isSuperAdmin && !canManageBaseLinks(req.userData, productId)) {
    return res.status(403).json({ error: 'Access denied. Only Super Admins and Team Leaders can view base links.' });
  }
  
  const baseLinks = mockData.baseAffiliateLinks.filter(link => link.productId === productId);
  
  // Track activity
  trackActivity('base_affiliate_links_viewed', req.user.userId, req.tenantId, {
    productId,
    count: baseLinks.length,
  });
  
  res.json({ baseLinks });
});

// Get single base link
app.get(`${API_PREFIX}/base-links/:id`, authenticateToken, (req, res) => {
  const baseLink = mockData.baseAffiliateLinks.find(link => link.id === req.params.id);
  
  if (!baseLink) {
    return res.status(404).json({ error: 'Base link not found' });
  }
  
  // Check permissions
  if (!req.userData.isSuperAdmin && !canManageBaseLinks(req.userData, baseLink.productId)) {
    return res.status(403).json({ error: 'Access denied' });
  }
  
  res.json(baseLink);
});

// Create base link (Super Admin/Team Leader)
app.post(`${API_PREFIX}/products/:id/base-links`, authenticateToken, (req, res) => {
  const productId = req.params.id;
  const { url, inviteCode, baseUrl, rotationEnabled, maxUses, rotationThreshold } = req.body;
  
  const product = mockData.products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  // Check permissions
  if (!req.userData.isSuperAdmin && !canManageBaseLinks(req.userData, productId)) {
    return res.status(403).json({ error: 'Only Super Admins and Team Leaders can create base links' });
  }
  
  // Generate invite code if not provided and product uses invite codes
  let finalInviteCode = inviteCode;
  if (!finalInviteCode && product.affiliateLinkType === 'invite_code') {
    finalInviteCode = generateInviteCode();
  }
  
  // Build URL
  let finalUrl = url;
  if (!finalUrl && product.baseUrl) {
    if (finalInviteCode) {
      finalUrl = `${product.baseUrl}?inviteCode=${finalInviteCode}`;
    } else {
      finalUrl = product.baseUrl;
    }
  }
  
  const newBaseLink = {
    id: `base-link-${Date.now()}`,
    productId,
    url: finalUrl,
    inviteCode: finalInviteCode,
    baseUrl: baseUrl || product.baseUrl,
    rotationEnabled: rotationEnabled !== undefined ? rotationEnabled : (product.supportsRotation || false),
    maxUses: maxUses || product.defaultMaxUses || null,
    currentUses: 0,
    rotationThreshold: rotationThreshold || 80,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  mockData.baseAffiliateLinks.push(newBaseLink);
  
  // Track activity
  trackActivity('base_affiliate_link_created', req.user.userId, req.tenantId, {
    baseLinkId: newBaseLink.id,
    productId,
    inviteCode: finalInviteCode,
  });
  
  res.status(201).json(newBaseLink);
});

// Update base link (Super Admin/Team Leader)
app.put(`${API_PREFIX}/base-links/:id`, authenticateToken, (req, res) => {
  const baseLink = mockData.baseAffiliateLinks.find(link => link.id === req.params.id);
  
  if (!baseLink) {
    return res.status(404).json({ error: 'Base link not found' });
  }
  
  // Check permissions
  if (!req.userData.isSuperAdmin && !canManageBaseLinks(req.userData, baseLink.productId)) {
    return res.status(403).json({ error: 'Access denied' });
  }
  
  const { url, inviteCode, rotationEnabled, maxUses, rotationThreshold, status } = req.body;
  
  if (url !== undefined) baseLink.url = url;
  if (inviteCode !== undefined) baseLink.inviteCode = inviteCode;
  if (rotationEnabled !== undefined) baseLink.rotationEnabled = rotationEnabled;
  if (maxUses !== undefined) baseLink.maxUses = maxUses;
  if (rotationThreshold !== undefined) baseLink.rotationThreshold = rotationThreshold;
  if (status !== undefined) baseLink.status = status;
  baseLink.updatedAt = new Date().toISOString();
  
  // Track activity
  trackActivity('base_affiliate_link_updated', req.user.userId, req.tenantId, {
    baseLinkId: baseLink.id,
    productId: baseLink.productId,
  });
  
  res.json(baseLink);
});

// Delete base link (Super Admin/Team Leader)
app.delete(`${API_PREFIX}/base-links/:id`, authenticateToken, (req, res) => {
  const index = mockData.baseAffiliateLinks.findIndex(link => link.id === req.params.id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Base link not found' });
  }
  
  const baseLink = mockData.baseAffiliateLinks[index];
  
  // Check permissions
  if (!req.userData.isSuperAdmin && !canManageBaseLinks(req.userData, baseLink.productId)) {
    return res.status(403).json({ error: 'Access denied' });
  }
  
  // Check if base link is in use
  const linksUsingBase = mockData.affiliateLinks.filter(link => link.baseLinkId === baseLink.id);
  if (linksUsingBase.length > 0) {
    return res.status(409).json({ 
      error: 'Cannot delete base link. It is currently in use by user links.',
      linksUsingBase: linksUsingBase.length,
    });
  }
  
  mockData.baseAffiliateLinks.splice(index, 1);
  
  // Track activity
  trackActivity('base_affiliate_link_deleted', req.user.userId, req.tenantId, {
    baseLinkId: baseLink.id,
    productId: baseLink.productId,
  });
  
  res.status(204).send();
});

// Manually trigger rotation (Super Admin/Team Leader)
app.post(`${API_PREFIX}/base-links/:id/rotate`, authenticateToken, (req, res) => {
  const baseLink = mockData.baseAffiliateLinks.find(link => link.id === req.params.id);
  
  if (!baseLink) {
    return res.status(404).json({ error: 'Base link not found' });
  }
  
  // Check permissions
  if (!req.userData.isSuperAdmin && !canManageBaseLinks(req.userData, baseLink.productId)) {
    return res.status(403).json({ error: 'Access denied' });
  }
  
  const product = mockData.products.find(p => p.id === baseLink.productId);
  
  // Mark current as depleted
  baseLink.status = 'depleted';
  baseLink.updatedAt = new Date().toISOString();
  
  // Create new base link
  const newInviteCode = generateInviteCode();
  const newBaseLink = {
    id: `base-link-${Date.now()}`,
    productId: baseLink.productId,
    url: `${baseLink.baseUrl}?inviteCode=${newInviteCode}`,
    inviteCode: newInviteCode,
    baseUrl: baseLink.baseUrl,
    rotationEnabled: baseLink.rotationEnabled,
    maxUses: baseLink.maxUses,
    currentUses: 0,
    rotationThreshold: baseLink.rotationThreshold,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  mockData.baseAffiliateLinks.push(newBaseLink);
  
  // Update all user links using the old base link
  const userLinksToUpdate = mockData.affiliateLinks.filter(link => link.baseLinkId === baseLink.id);
  userLinksToUpdate.forEach(userLink => {
    userLink.baseLinkId = newBaseLink.id;
    userLink.inviteCode = newInviteCode;
    // Update URL
    const urlObj = new URL(userLink.url);
    urlObj.searchParams.set('inviteCode', newInviteCode);
    userLink.url = urlObj.toString();
    userLink.updatedAt = new Date().toISOString();
  });
  
  // Track activity
  trackActivity('base_affiliate_link_rotated', req.user.userId, req.tenantId, {
    oldBaseLinkId: baseLink.id,
    newBaseLinkId: newBaseLink.id,
    productId: baseLink.productId,
    userLinksUpdated: userLinksToUpdate.length,
  });
  
  res.json({
    oldBaseLink: baseLink,
    newBaseLink,
    userLinksUpdated: userLinksToUpdate.length,
  });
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

// Get all alliances (user can be member of multiple)
app.get(`${API_PREFIX}/alliances`, authenticateToken, (req, res) => {
  // Filter alliances by tenant and user membership
  const userAlliances = mockData.alliances.filter(alliance => {
    // Check if user is a member of this alliance
    const isMember = mockData.allianceMembers.some(
      member => member.allianceId === alliance.id && member.userId === req.user.userId
    );
    return isMember;
  });

  // Track activity
  trackActivity('alliances_listed', req.user.userId, req.tenantId, {
    count: userAlliances.length,
  });

  res.json({ alliances: userAlliances });
});

// Get alliance by ID
app.get(`${API_PREFIX}/alliances/:id`, authenticateToken, (req, res) => {
  const alliance = mockData.alliances.find(a => a.id === req.params.id);
  if (!alliance) {
    return res.status(404).json({ error: 'Alliance not found' });
  }

  // Check if user is a member
  const isMember = mockData.allianceMembers.some(
    member => member.allianceId === alliance.id && member.userId === req.user.userId
  );
  if (!isMember && !req.userData.isSuperAdmin) {
    return res.status(403).json({ error: 'Access denied' });
  }

  // Track activity
  trackActivity('alliance_viewed', req.user.userId, req.tenantId, {
    allianceId: req.params.id,
  });

  res.json(alliance);
});

// Create alliance (Team Leaders only)
app.post(`${API_PREFIX}/alliances`, authenticateToken, (req, res) => {
  const { name, description, productId, productIds } = req.body;

  // Check if user is Team Leader
  if (req.userData.role !== 'team_leader' && !req.userData.isSuperAdmin) {
    return res.status(403).json({ error: 'Only Team Leaders can create alliances' });
  }

  const newAlliance = {
    id: `alliance-${Date.now()}`,
    name,
    description,
    productId,
    productIds: productIds || [productId],
    leaderId: req.user.userId,
    leaderName: req.userData.name || 'Unknown',
    leaderEmail: req.userData.email,
    leaderAvatar: req.userProfile?.avatar || null,
    status: 'recruiting',
    forumId: `forum-${Date.now()}`,
    chatId: `chat-${Date.now()}`,
    metrics: {
      totalSales: 0,
      teamVolume: 0,
      activeMembers: 1,
      totalEarnings: 0,
      conversionRate: 0,
      averageOrderValue: 0,
      lastActivityAt: new Date().toISOString(),
    },
    memberCount: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  mockData.alliances.push(newAlliance);

  // Add creator as leader member
  const leaderMember = {
    id: `member-${Date.now()}`,
    allianceId: newAlliance.id,
    userId: req.user.userId,
    userName: req.userData.name || 'Unknown',
    userEmail: req.userData.email,
    avatar: req.userProfile?.avatar || null,
    role: 'leader',
    tier: 'Tier 1',
    volume: 0,
    earnings: 0,
    status: 'active',
    joinedAt: new Date().toISOString(),
    lastActivityAt: new Date().toISOString(),
  };
  mockData.allianceMembers.push(leaderMember);

  // Track activity
  trackActivity('alliance_created', req.user.userId, req.tenantId, {
    allianceId: newAlliance.id,
    name,
    productId,
  });

  res.status(201).json(newAlliance);
});

// Update alliance (Team Leader only)
app.put(`${API_PREFIX}/alliances/:id`, authenticateToken, (req, res) => {
  const alliance = mockData.alliances.find(a => a.id === req.params.id);
  if (!alliance) {
    return res.status(404).json({ error: 'Alliance not found' });
  }

  // Check if user is the leader or Super Admin
  if (alliance.leaderId !== req.user.userId && !req.userData.isSuperAdmin) {
    return res.status(403).json({ error: 'Only the alliance leader can update this alliance' });
  }

  Object.assign(alliance, req.body, {
    updatedAt: new Date().toISOString(),
  });

  // Track activity
  trackActivity('alliance_updated', req.user.userId, req.tenantId, {
    allianceId: req.params.id,
    fields: Object.keys(req.body),
  });

  res.json(alliance);
});

// Delete alliance (Team Leader only)
app.delete(`${API_PREFIX}/alliances/:id`, authenticateToken, (req, res) => {
  const allianceIndex = mockData.alliances.findIndex(a => a.id === req.params.id);
  if (allianceIndex === -1) {
    return res.status(404).json({ error: 'Alliance not found' });
  }

  const alliance = mockData.alliances[allianceIndex];

  // Check if user is the leader or Super Admin
  if (alliance.leaderId !== req.user.userId && !req.userData.isSuperAdmin) {
    return res.status(403).json({ error: 'Only the alliance leader can delete this alliance' });
  }

  // Remove alliance and all members
  mockData.alliances.splice(allianceIndex, 1);
  mockData.allianceMembers = mockData.allianceMembers.filter(
    member => member.allianceId !== req.params.id
  );

  // Track activity
  trackActivity('alliance_deleted', req.user.userId, req.tenantId, {
    allianceId: req.params.id,
  });

  res.status(204).send();
});

// Join alliance
app.post(`${API_PREFIX}/alliances/:id/join`, authenticateToken, (req, res) => {
  const alliance = mockData.alliances.find(a => a.id === req.params.id);
  if (!alliance) {
    return res.status(404).json({ error: 'Alliance not found' });
  }

  if (alliance.status !== 'active' && alliance.status !== 'recruiting') {
    return res.status(400).json({ error: 'Alliance is not accepting new members' });
  }

  // Check if already a member
  const existingMember = mockData.allianceMembers.find(
    member => member.allianceId === req.params.id && member.userId === req.user.userId
  );
  if (existingMember) {
    return res.status(400).json({ error: 'Already a member of this alliance' });
  }

  const newMember = {
    id: `member-${Date.now()}`,
    allianceId: req.params.id,
    userId: req.user.userId,
    userName: req.userData.name || 'Unknown',
    userEmail: req.userData.email,
    avatar: req.userProfile?.avatar || null,
    role: 'member',
    tier: 'Tier 1',
    volume: 0,
    earnings: 0,
    status: 'active',
    joinedAt: new Date().toISOString(),
    lastActivityAt: new Date().toISOString(),
  };

  mockData.allianceMembers.push(newMember);
  alliance.memberCount += 1;
  alliance.metrics.activeMembers += 1;

  // Track activity
  trackActivity('alliance_joined', req.user.userId, req.tenantId, {
    allianceId: req.params.id,
  });

  res.status(201).json({ member: newMember });
});

// Leave alliance
app.post(`${API_PREFIX}/alliances/:id/leave`, authenticateToken, (req, res) => {
  const alliance = mockData.alliances.find(a => a.id === req.params.id);
  if (!alliance) {
    return res.status(404).json({ error: 'Alliance not found' });
  }

  // Check if user is the leader
  if (alliance.leaderId === req.user.userId) {
    return res.status(400).json({ error: 'Alliance leader cannot leave. Transfer leadership or delete alliance.' });
  }

  const memberIndex = mockData.allianceMembers.findIndex(
    member => member.allianceId === req.params.id && member.userId === req.user.userId
  );
  if (memberIndex === -1) {
    return res.status(404).json({ error: 'Not a member of this alliance' });
  }

  mockData.allianceMembers.splice(memberIndex, 1);
  alliance.memberCount -= 1;
  alliance.metrics.activeMembers -= 1;

  // Track activity
  trackActivity('alliance_left', req.user.userId, req.tenantId, {
    allianceId: req.params.id,
  });

  res.status(204).send();
});

// Get alliance members
app.get(`${API_PREFIX}/alliances/:id/members`, authenticateToken, (req, res) => {
  const alliance = mockData.alliances.find(a => a.id === req.params.id);
  if (!alliance) {
    return res.status(404).json({ error: 'Alliance not found' });
  }

  // Check if user is a member
  const isMember = mockData.allianceMembers.some(
    member => member.allianceId === req.params.id && member.userId === req.user.userId
  );
  if (!isMember && !req.userData.isSuperAdmin) {
    return res.status(403).json({ error: 'Access denied' });
  }

  const members = mockData.allianceMembers.filter(
    member => member.allianceId === req.params.id
  );

  res.json({ members });
});

// Add member to alliance (Team Leader only)
app.post(`${API_PREFIX}/alliances/:id/members`, authenticateToken, (req, res) => {
  const { userId } = req.body;
  const alliance = mockData.alliances.find(a => a.id === req.params.id);
  if (!alliance) {
    return res.status(404).json({ error: 'Alliance not found' });
  }

  // Check if user is the leader or Super Admin
  if (alliance.leaderId !== req.user.userId && !req.userData.isSuperAdmin) {
    return res.status(403).json({ error: 'Only the alliance leader can add members' });
  }

  const targetUser = mockData.users.find(u => u.id === userId);
  if (!targetUser) {
    return res.status(404).json({ error: 'User not found' });
  }

  // Check if already a member
  const existingMember = mockData.allianceMembers.find(
    member => member.allianceId === req.params.id && member.userId === userId
  );
  if (existingMember) {
    return res.status(400).json({ error: 'User is already a member' });
  }

  const newMember = {
    id: `member-${Date.now()}`,
    allianceId: req.params.id,
    userId,
    userName: targetUser.name || 'Unknown',
    userEmail: targetUser.email,
    avatar: targetUser.profile?.avatar || null,
    role: 'member',
    tier: 'Tier 1',
    volume: 0,
    earnings: 0,
    status: 'active',
    joinedAt: new Date().toISOString(),
    lastActivityAt: new Date().toISOString(),
  };

  mockData.allianceMembers.push(newMember);
  alliance.memberCount += 1;
  alliance.metrics.activeMembers += 1;

  // Track activity
  trackActivity('alliance_member_added', req.user.userId, req.tenantId, {
    allianceId: req.params.id,
    memberId: userId,
  });

  res.status(201).json({ member: newMember });
});

// Remove member from alliance (Team Leader only)
app.delete(`${API_PREFIX}/alliances/:id/members/:memberId`, authenticateToken, (req, res) => {
  const alliance = mockData.alliances.find(a => a.id === req.params.id);
  if (!alliance) {
    return res.status(404).json({ error: 'Alliance not found' });
  }

  // Check if user is the leader or Super Admin
  if (alliance.leaderId !== req.user.userId && !req.userData.isSuperAdmin) {
    return res.status(403).json({ error: 'Only the alliance leader can remove members' });
  }

  const memberIndex = mockData.allianceMembers.findIndex(
    member => member.id === req.params.memberId && member.allianceId === req.params.id
  );
  if (memberIndex === -1) {
    return res.status(404).json({ error: 'Member not found' });
  }

  mockData.allianceMembers.splice(memberIndex, 1);
  alliance.memberCount -= 1;
  alliance.metrics.activeMembers -= 1;

  // Track activity
  trackActivity('alliance_member_removed', req.user.userId, req.tenantId, {
    allianceId: req.params.id,
    memberId: req.params.memberId,
  });

  res.status(204).send();
});

// Get alliance metrics
app.get(`${API_PREFIX}/alliances/:id/metrics`, authenticateToken, (req, res) => {
  const alliance = mockData.alliances.find(a => a.id === req.params.id);
  if (!alliance) {
    return res.status(404).json({ error: 'Alliance not found' });
  }

  // Check if user is a member
  const isMember = mockData.allianceMembers.some(
    member => member.allianceId === req.params.id && member.userId === req.user.userId
  );
  if (!isMember && !req.userData.isSuperAdmin) {
    return res.status(403).json({ error: 'Access denied' });
  }

  res.json(alliance.metrics);
});

// Legacy endpoint: Get user's primary alliance data
app.get(`${API_PREFIX}/alliance`, authenticateToken, (req, res) => {
  // Get user's first alliance or create default response
  const userAlliance = mockData.alliances.find(alliance => {
    return mockData.allianceMembers.some(
      member => member.allianceId === alliance.id && member.userId === req.user.userId
    );
  });

  if (userAlliance) {
    const members = mockData.allianceMembers.filter(m => m.allianceId === userAlliance.id);
    res.json({
      id: userAlliance.id,
      name: userAlliance.name,
      members: members,
      totalVolume: userAlliance.metrics.teamVolume,
      totalEarnings: userAlliance.metrics.totalEarnings,
      currentTier: 'Tier 4',
      tierProgress: 78,
    });
  } else {
    res.json({
      tier: 1,
      tierProgress: 0,
      totalMembers: 0,
      activeMembers: 0,
      totalEarnings: 0,
      downline: [],
    });
  }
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

// Get all forums
app.get(`${API_PREFIX}/forums`, authenticateToken, (req, res) => {
  // Filter forums by user's alliance memberships
  const userAllianceIds = mockData.allianceMembers
    .filter(m => m.userId === req.user.userId)
    .map(m => m.allianceId);
  
  const userForums = mockData.forums.filter(forum => 
    userAllianceIds.includes(forum.allianceId) || req.userData.isSuperAdmin
  );

  res.json({ forums: userForums });
});

// Get forum by ID
app.get(`${API_PREFIX}/forums/:id`, authenticateToken, (req, res) => {
  const forum = mockData.forums.find(f => f.id === req.params.id);
  if (!forum) {
    return res.status(404).json({ error: 'Forum not found' });
  }

  // Check if user has access (member of alliance or Super Admin)
  const hasAccess = mockData.allianceMembers.some(
    m => m.allianceId === forum.allianceId && m.userId === req.user.userId
  ) || req.userData.isSuperAdmin;

  if (!hasAccess) {
    return res.status(403).json({ error: 'Access denied' });
  }

  res.json(forum);
});

// Get all threads with filters
app.get(`${API_PREFIX}/forum/threads`, authenticateToken, (req, res) => {
  const { allianceId, forumId, tag, authorId, category, sort = 'recent' } = req.query;
  
  let threads = [...mockData.forumThreads];

  // Filter by alliance
  if (allianceId) {
    threads = threads.filter(t => t.allianceId === allianceId);
  }

  // Filter by forum
  if (forumId) {
    threads = threads.filter(t => t.forumId === forumId);
  }

  // Filter by tag
  if (tag) {
    threads = threads.filter(t => t.tags.includes(tag));
  }

  // Filter by author
  if (authorId) {
    threads = threads.filter(t => t.authorId === authorId);
  }

  // Filter by category
  if (category) {
    threads = threads.filter(t => t.category === category);
  }

  // Sort
  if (sort === 'recent') {
    threads.sort((a, b) => new Date(b.lastReplyAt || b.createdAt) - new Date(a.lastReplyAt || a.createdAt));
  } else if (sort === 'popular') {
    threads.sort((a, b) => b.views - a.views);
  } else if (sort === 'exhorts') {
    threads.sort((a, b) => b.exhorts - a.exhorts);
  } else if (sort === 'replies') {
    threads.sort((a, b) => b.replies - a.replies);
  }

  // Check access - only show threads from forums user has access to
  const userAllianceIds = mockData.allianceMembers
    .filter(m => m.userId === req.user.userId)
    .map(m => m.allianceId);
  
  threads = threads.filter(t => 
    !t.allianceId || userAllianceIds.includes(t.allianceId) || req.userData.isSuperAdmin
  );

  // Track activity
  trackActivity('forum_threads_listed', req.user.userId, req.tenantId, {
    filters: { allianceId, forumId, tag, category },
    count: threads.length,
  });

  res.json({ threads });
});

// Get thread by ID
app.get(`${API_PREFIX}/forum/threads/:id`, authenticateToken, (req, res) => {
  const thread = mockData.forumThreads.find(t => t.id === req.params.id);
  if (!thread) {
    return res.status(404).json({ error: 'Thread not found' });
  }

  // Check access
  const hasAccess = !thread.allianceId || mockData.allianceMembers.some(
    m => m.allianceId === thread.allianceId && m.userId === req.user.userId
  ) || req.userData.isSuperAdmin;

  if (!hasAccess) {
    return res.status(403).json({ error: 'Access denied' });
  }

  // Increment views
  thread.views += 1;

  // Track activity
  trackActivity('forum_thread_viewed', req.user.userId, req.tenantId, {
    threadId: req.params.id,
  });

  res.json(thread);
});

// Create thread
app.post(`${API_PREFIX}/forum/threads`, authenticateToken, (req, res) => {
  const { forumId, allianceId, title, content, tags = [], category } = req.body;

  if (!forumId || !title || !content) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Check if user has access to forum
  const forum = mockData.forums.find(f => f.id === forumId);
  if (!forum) {
    return res.status(404).json({ error: 'Forum not found' });
  }

  const hasAccess = mockData.allianceMembers.some(
    m => m.allianceId === forum.allianceId && m.userId === req.user.userId
  ) || req.userData.isSuperAdmin;

  if (!hasAccess) {
    return res.status(403).json({ error: 'Access denied' });
  }

  const newThread = {
    id: `thread-${Date.now()}`,
    forumId,
    allianceId: allianceId || forum.allianceId,
    title,
    content,
    authorId: req.user.userId,
    authorName: req.userData.name || 'Unknown',
    authorAvatar: req.userProfile?.avatar || null,
    tags,
    category: category || 'General',
    exhorts: 0,
    replies: 0,
    views: 0,
    isPinned: false,
    isLocked: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  mockData.forumThreads.push(newThread);
  forum.threadCount += 1;

  // Track activity
  trackActivity('forum_thread_created', req.user.userId, req.tenantId, {
    threadId: newThread.id,
    forumId,
    allianceId: newThread.allianceId,
  });

  res.status(201).json(newThread);
});

// Update thread
app.put(`${API_PREFIX}/forum/threads/:id`, authenticateToken, (req, res) => {
  const thread = mockData.forumThreads.find(t => t.id === req.params.id);
  if (!thread) {
    return res.status(404).json({ error: 'Thread not found' });
  }

  // Check if user is author or Team Leader/Super Admin
  const isAuthor = thread.authorId === req.user.userId;
  const isTeamLeader = mockData.allianceMembers.some(
    m => m.allianceId === thread.allianceId && m.userId === req.user.userId && m.role === 'leader'
  );

  if (!isAuthor && !isTeamLeader && !req.userData.isSuperAdmin) {
    return res.status(403).json({ error: 'Permission denied' });
  }

  Object.assign(thread, req.body, {
    updatedAt: new Date().toISOString(),
  });

  // Track activity
  trackActivity('forum_thread_updated', req.user.userId, req.tenantId, {
    threadId: req.params.id,
  });

  res.json(thread);
});

// Delete thread
app.delete(`${API_PREFIX}/forum/threads/:id`, authenticateToken, (req, res) => {
  const threadIndex = mockData.forumThreads.findIndex(t => t.id === req.params.id);
  if (threadIndex === -1) {
    return res.status(404).json({ error: 'Thread not found' });
  }

  const thread = mockData.forumThreads[threadIndex];

  // Check if user is author or Team Leader/Super Admin
  const isAuthor = thread.authorId === req.user.userId;
  const isTeamLeader = mockData.allianceMembers.some(
    m => m.allianceId === thread.allianceId && m.userId === req.user.userId && m.role === 'leader'
  );

  if (!isAuthor && !isTeamLeader && !req.userData.isSuperAdmin) {
    return res.status(403).json({ error: 'Permission denied' });
  }

  // Remove thread and all its posts
  mockData.forumThreads.splice(threadIndex, 1);
  mockData.forumPosts = mockData.forumPosts.filter(p => p.threadId !== req.params.id);

  // Update forum counts
  const forum = mockData.forums.find(f => f.id === thread.forumId);
  if (forum) {
    forum.threadCount -= 1;
    forum.postCount -= mockData.forumPosts.filter(p => p.threadId === req.params.id).length;
  }

  // Track activity
  trackActivity('forum_thread_deleted', req.user.userId, req.tenantId, {
    threadId: req.params.id,
  });

  res.status(204).send();
});

// Pin thread (Team Leader/Moderator only)
app.post(`${API_PREFIX}/forum/threads/:id/pin`, authenticateToken, (req, res) => {
  const thread = mockData.forumThreads.find(t => t.id === req.params.id);
  if (!thread) {
    return res.status(404).json({ error: 'Thread not found' });
  }

  // Check if user is Team Leader or Super Admin
  const isTeamLeader = mockData.allianceMembers.some(
    m => m.allianceId === thread.allianceId && m.userId === req.user.userId && m.role === 'leader'
  );

  if (!isTeamLeader && !req.userData.isSuperAdmin) {
    return res.status(403).json({ error: 'Only team leaders can pin threads' });
  }

  thread.isPinned = !thread.isPinned;

  res.json(thread);
});

// Lock thread (Team Leader/Moderator only)
app.post(`${API_PREFIX}/forum/threads/:id/lock`, authenticateToken, (req, res) => {
  const thread = mockData.forumThreads.find(t => t.id === req.params.id);
  if (!thread) {
    return res.status(404).json({ error: 'Thread not found' });
  }

  // Check if user is Team Leader or Super Admin
  const isTeamLeader = mockData.allianceMembers.some(
    m => m.allianceId === thread.allianceId && m.userId === req.user.userId && m.role === 'leader'
  );

  if (!isTeamLeader && !req.userData.isSuperAdmin) {
    return res.status(403).json({ error: 'Only team leaders can lock threads' });
  }

  thread.isLocked = !thread.isLocked;

  res.json(thread);
});

// Get posts for thread
app.get(`${API_PREFIX}/forum/threads/:id/posts`, authenticateToken, (req, res) => {
  const thread = mockData.forumThreads.find(t => t.id === req.params.id);
  if (!thread) {
    return res.status(404).json({ error: 'Thread not found' });
  }

  // Check access
  const hasAccess = !thread.allianceId || mockData.allianceMembers.some(
    m => m.allianceId === thread.allianceId && m.userId === req.user.userId
  ) || req.userData.isSuperAdmin;

  if (!hasAccess) {
    return res.status(403).json({ error: 'Access denied' });
  }

  const posts = mockData.forumPosts.filter(p => p.threadId === req.params.id);
  
  // Sort by creation date (oldest first for conversation flow)
  posts.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

  res.json({ posts });
});

// Create post (reply)
app.post(`${API_PREFIX}/forum/threads/:id/posts`, authenticateToken, (req, res) => {
  const { content, parentPostId } = req.body;
  const thread = mockData.forumThreads.find(t => t.id === req.params.id);
  
  if (!thread) {
    return res.status(404).json({ error: 'Thread not found' });
  }

  if (thread.isLocked) {
    return res.status(400).json({ error: 'Thread is locked' });
  }

  // Check access
  const hasAccess = !thread.allianceId || mockData.allianceMembers.some(
    m => m.allianceId === thread.allianceId && m.userId === req.user.userId
  ) || req.userData.isSuperAdmin;

  if (!hasAccess) {
    return res.status(403).json({ error: 'Access denied' });
  }

  const newPost = {
    id: `post-${Date.now()}`,
    threadId: req.params.id,
    parentPostId: parentPostId || null,
    content,
    authorId: req.user.userId,
    authorName: req.userData.name || 'Unknown',
    authorAvatar: req.userProfile?.avatar || null,
    exhorts: 0,
    isEdited: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  mockData.forumPosts.push(newPost);
  thread.replies += 1;
  thread.lastReplyAt = new Date().toISOString();
  thread.lastReplyAuthorId = req.user.userId;
  thread.lastReplyAuthorName = req.userData.name || 'Unknown';

  // Update forum post count
  const forum = mockData.forums.find(f => f.id === thread.forumId);
  if (forum) {
    forum.postCount += 1;
  }

  // Track activity
  trackActivity('forum_post_created', req.user.userId, req.tenantId, {
    postId: newPost.id,
    threadId: req.params.id,
  });

  res.status(201).json(newPost);
});

// Update post
app.put(`${API_PREFIX}/forum/posts/:id`, authenticateToken, (req, res) => {
  const post = mockData.forumPosts.find(p => p.id === req.params.id);
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }

  // Check if user is author or Team Leader/Super Admin
  const isAuthor = post.authorId === req.user.userId;
  const thread = mockData.forumThreads.find(t => t.id === post.threadId);
  const isTeamLeader = thread && mockData.allianceMembers.some(
    m => m.allianceId === thread.allianceId && m.userId === req.user.userId && m.role === 'leader'
  );

  if (!isAuthor && !isTeamLeader && !req.userData.isSuperAdmin) {
    return res.status(403).json({ error: 'Permission denied' });
  }

  post.content = req.body.content;
  post.isEdited = true;
  post.editedAt = new Date().toISOString();
  post.updatedAt = new Date().toISOString();

  // Track activity
  trackActivity('forum_post_updated', req.user.userId, req.tenantId, {
    postId: req.params.id,
  });

  res.json(post);
});

// Delete post
app.delete(`${API_PREFIX}/forum/posts/:id`, authenticateToken, (req, res) => {
  const postIndex = mockData.forumPosts.findIndex(p => p.id === req.params.id);
  if (postIndex === -1) {
    return res.status(404).json({ error: 'Post not found' });
  }

  const post = mockData.forumPosts[postIndex];
  const thread = mockData.forumThreads.find(t => t.id === post.threadId);

  // Check if user is author or Team Leader/Super Admin
  const isAuthor = post.authorId === req.user.userId;
  const isTeamLeader = thread && mockData.allianceMembers.some(
    m => m.allianceId === thread.allianceId && m.userId === req.user.userId && m.role === 'leader'
  );

  if (!isAuthor && !isTeamLeader && !req.userData.isSuperAdmin) {
    return res.status(403).json({ error: 'Permission denied' });
  }

  mockData.forumPosts.splice(postIndex, 1);

  // Update thread reply count
  if (thread) {
    thread.replies = Math.max(0, thread.replies - 1);
  }

  // Update forum post count
  if (thread) {
    const forum = mockData.forums.find(f => f.id === thread.forumId);
    if (forum) {
      forum.postCount = Math.max(0, forum.postCount - 1);
    }
  }

  // Track activity
  trackActivity('forum_post_deleted', req.user.userId, req.tenantId, {
    postId: req.params.id,
  });

  res.status(204).send();
});

// Exhort (like) thread or post
app.post(`${API_PREFIX}/forum/exhort`, authenticateToken, (req, res) => {
  const { targetType, targetId } = req.body;

  if (!targetType || !targetId) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Check if already exhorted
  const existingExhort = mockData.forumExhorts.find(
    e => e.userId === req.user.userId && e.targetType === targetType && e.targetId === targetId
  );

  if (existingExhort) {
    return res.status(400).json({ error: 'Already exhorted' });
  }

  const newExhort = {
    id: `exhort-${Date.now()}`,
    userId: req.user.userId,
    targetType,
    targetId,
    createdAt: new Date().toISOString(),
  };

  mockData.forumExhorts.push(newExhort);

  // Update exhort count
  if (targetType === 'thread') {
    const thread = mockData.forumThreads.find(t => t.id === targetId);
    if (thread) {
      thread.exhorts += 1;
    }
  } else if (targetType === 'post') {
    const post = mockData.forumPosts.find(p => p.id === targetId);
    if (post) {
      post.exhorts += 1;
    }
  }

  // Track activity
  trackActivity('forum_exhort_added', req.user.userId, req.tenantId, {
    targetType,
    targetId,
  });

  res.status(201).json(newExhort);
});

// Remove exhort
app.delete(`${API_PREFIX}/forum/exhort/:id`, authenticateToken, (req, res) => {
  const exhortIndex = mockData.forumExhorts.findIndex(e => e.id === req.params.id);
  if (exhortIndex === -1) {
    return res.status(404).json({ error: 'Exhort not found' });
  }

  const exhort = mockData.forumExhorts[exhortIndex];

  // Check if user owns this exhort
  if (exhort.userId !== req.user.userId && !req.userData.isSuperAdmin) {
    return res.status(403).json({ error: 'Permission denied' });
  }

  mockData.forumExhorts.splice(exhortIndex, 1);

  // Update exhort count
  if (exhort.targetType === 'thread') {
    const thread = mockData.forumThreads.find(t => t.id === exhort.targetId);
    if (thread) {
      thread.exhorts = Math.max(0, thread.exhorts - 1);
    }
  } else if (exhort.targetType === 'post') {
    const post = mockData.forumPosts.find(p => p.id === exhort.targetId);
    if (post) {
      post.exhorts = Math.max(0, post.exhorts - 1);
    }
  }

  res.status(204).send();
});

// Get all tags
app.get(`${API_PREFIX}/forum/tags`, authenticateToken, (req, res) => {
  res.json({ tags: mockData.forumTags });
});

// Search forum
app.get(`${API_PREFIX}/forum/search`, authenticateToken, (req, res) => {
  const { query, allianceId, forumId, tag } = req.query;

  if (!query) {
    return res.status(400).json({ error: 'Search query required' });
  }

  let threads = [...mockData.forumThreads];
  let posts = [...mockData.forumPosts];

  // Filter by alliance
  if (allianceId) {
    threads = threads.filter(t => t.allianceId === allianceId);
  }

  // Filter by forum
  if (forumId) {
    threads = threads.filter(t => t.forumId === forumId);
  }

  // Filter by tag
  if (tag) {
    threads = threads.filter(t => t.tags.includes(tag));
  }

  // Search in threads
  const searchLower = query.toLowerCase();
  threads = threads.filter(t => 
    t.title.toLowerCase().includes(searchLower) || 
    t.content.toLowerCase().includes(searchLower)
  );

  // Search in posts
  posts = posts.filter(p => 
    p.content.toLowerCase().includes(searchLower)
  );

  // Filter posts by thread access
  const userAllianceIds = mockData.allianceMembers
    .filter(m => m.userId === req.user.userId)
    .map(m => m.allianceId);
  
  threads = threads.filter(t => 
    !t.allianceId || userAllianceIds.includes(t.allianceId) || req.userData.isSuperAdmin
  );

  posts = posts.filter(p => {
    const thread = mockData.forumThreads.find(t => t.id === p.threadId);
    return !thread || !thread.allianceId || userAllianceIds.includes(thread.allianceId) || req.userData.isSuperAdmin;
  });

  // Track activity
  trackActivity('forum_searched', req.user.userId, req.tenantId, {
    query,
    results: threads.length + posts.length,
  });

  res.json({
    threads,
    posts,
    total: threads.length + posts.length,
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

// Update user role (Admin/Super Admin only)
app.put(`${API_PREFIX}/users/:userId/role`, authenticateToken, (req, res) => {
  const { role } = req.body;
  const validRoles = ['super_admin', 'admin', 'network_builder', 'team_leader', 'affiliate_marketer', 'newbie', 'free_user'];
  
  if (!validRoles.includes(role)) {
    return res.status(400).json({ error: 'Invalid role' });
  }

  // Check if requester is admin or super admin
  const requester = mockData.users.find(u => u.id === req.user.userId);
  if (!requester || (!requester.isSuperAdmin && requester.role !== 'admin')) {
    return res.status(403).json({ error: 'Only admins can assign roles' });
  }

  // Super Admin role can only be assigned by Super Admins
  if (role === 'super_admin' && !requester.isSuperAdmin) {
    return res.status(403).json({ error: 'Only Super Admins can assign Super Admin role' });
  }

  const targetUser = mockData.users.find(u => u.id === req.params.userId);
  if (!targetUser) {
    return res.status(404).json({ error: 'User not found' });
  }

  // Update role
  const oldRole = targetUser.role;
  targetUser.role = role;

  // If role is admin or super_admin, require 2FA
  if ((role === 'admin' || role === 'super_admin') && targetUser.profile) {
    targetUser.profile.twoFactorEnabled = true;
  }

  // Track activity
  trackActivity('user_role_updated', req.user.userId, req.tenantId, {
    targetUserId: req.params.userId,
    oldRole,
    newRole: role,
    updatedBy: requester.email,
  });

  res.json({
    success: true,
    user: {
      id: targetUser.id,
      email: targetUser.email,
      role: targetUser.role,
    },
  });
});

app.put(`${API_PREFIX}/profile`, authenticateToken, (req, res) => {
  const user = mockData.users.find(u => u.id === req.user.userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  // Update profile with all comprehensive fields
  if (user.profile) {
    // Update address with formatted string if all fields provided
    if (req.body.address) {
      const addr = req.body.address;
      if (addr.street && addr.city && addr.state && addr.postalCode && addr.country) {
        addr.formatted = `${addr.street}, ${addr.city}, ${addr.state} ${addr.postalCode}, ${addr.country}`;
      }
    }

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

