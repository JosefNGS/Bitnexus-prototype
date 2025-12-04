// Core Types for BitNexus Prototype

// User Types
export type UserRole = 'super_admin' | 'admin' | 'network_builder' | 'team_leader' | 'affiliate_marketer' | 'newbie';

export interface User {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  role: UserRole;
  tenantId: string; // Required for multi-tenant
  isSuperAdmin?: boolean; // Only for developers/system owners
  profile?: UserProfile;
  emailVerified?: boolean; // Email verification status
  createdAt?: string;
  updatedAt?: string;
}

export interface UserProfile {
  id: string;
  userId: string;
  tenantId: string;
  username: string;
  avatar?: string | null;
  bio?: string | null;
  // Contact Information
  phoneNumber?: string | null;
  email?: string | null; // Can be different from user.email
  // Address Information
  address?: Address | null;
  // Social & Professional
  socialLinks?: Record<string, string>;
  website?: string | null;
  company?: string | null;
  jobTitle?: string | null;
  // Financial
  walletAddress?: string | null;
  paymentMethods?: PaymentMethod[];
  // Security & Preferences
  twoFactorEnabled: boolean;
  notificationsEnabled: boolean;
  emailNotifications?: boolean;
  smsNotifications?: boolean;
  // Additional Metadata
  timezone?: string | null;
  locale?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street?: string | null;
  city?: string | null;
  state?: string | null;
  postalCode?: string | null;
  country?: string | null;
  formatted?: string | null; // Full formatted address
}

export interface PaymentMethod {
  id: string;
  type: 'bank_account' | 'paypal' | 'crypto_wallet' | 'stripe' | 'other';
  provider?: string | null;
  accountName?: string | null;
  accountNumber?: string | null; // Last 4 digits for display
  isDefault: boolean;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  tenantId: string;
  action: string;
  details: Record<string, unknown>;
  timestamp: string;
  ipAddress?: string | null;
  userAgent?: string | null;
}

// Tenant Types
export interface Tenant {
  id: string;
  name: string;
  slug: string;
  domain?: string;
  settings: TenantSettings;
  createdAt: string;
  updatedAt: string;
}

export interface TenantSettings {
  theme?: string;
  features: string[]; // Feature flags enabled for this tenant
  limits: {
    users?: number;
    products?: number;
    links?: number;
    alliances?: number;
    storage?: number; // Storage limit in MB
  };
  // Feature flags configuration
  featureFlags?: {
    [key: string]: boolean | {
      enabled: boolean;
      config?: Record<string, unknown>;
    };
  };
  // Additional tenant-specific settings
  branding?: {
    logo?: string;
    primaryColor?: string;
    secondaryColor?: string;
  };
  integrations?: {
    [key: string]: {
      enabled: boolean;
      config?: Record<string, unknown>;
    };
  };
  notifications?: {
    email?: boolean;
    sms?: boolean;
    push?: boolean;
  };
}

// Product Types
export interface Product {
  id: string;
  name: string;
  description: string;
  grade: ProductGrade;
  commissionRate: number;
  roi: number;
  category: string;
  imageUrl?: string;
  status: 'active' | 'inactive' | 'pending';
  // Base Affiliate Link Configuration
  baseAffiliateLinks?: BaseAffiliateLink[]; // System-level base affiliate links for the product
  affiliateLinkType?: 'standard' | 'invite_code'; // Type of affiliate link system
  baseUrl?: string; // Base URL for affiliate links (e.g., https://www.xmev.io/ai)
  inviteCodePrefix?: string; // Prefix for invite codes (if applicable)
  supportsRotation?: boolean; // Whether product supports link rotation
  defaultMaxUses?: number; // Default max uses for rotation (if rotation enabled)
  // Scraped Data & Grading
  scrapedData?: {
    name?: string;
    description?: string;
    price?: number;
    currency?: string;
    category?: string;
    imageUrl?: string;
    averageRating?: number;
    reviewCount?: number;
    conversionRate?: number;
    averageCommission?: number;
    totalSales?: number;
    activeAffiliates?: number;
    clickThroughRate?: number;
    marketPosition?: 'leader' | 'strong' | 'moderate' | 'weak' | 'new';
    competitorCount?: number;
    marketShare?: number;
    trustScore?: number;
    hasSSL?: boolean;
    hasPrivacyPolicy?: boolean;
    hasTermsOfService?: boolean;
    domainAge?: number;
    websiteSpeed?: number;
    mobileFriendly?: boolean;
    seoScore?: number;
    scrapedFrom?: string;
    scrapedAt?: string;
    dataQuality?: 'high' | 'medium' | 'low';
    confidence?: number;
  };
  gradeCalculatedAt?: string; // When grade was last calculated
  gradeConfidence?: number; // Confidence in grade calculation (0-100)
  gradeFactors?: {
    conversionRate: number;
    averageCommission: number;
    clickThroughRate: number;
    totalSales: number;
    averageRating: number;
    reviewCount: number;
    trustScore: number;
    marketPosition: number;
    marketShare: number;
    websiteSpeed: number;
    mobileFriendly: number;
    seoScore: number;
    overallScore: number;
  };
  createdAt: string;
  updatedAt: string;
}

// Base Affiliate Link (System-level, product-owned)
export interface BaseAffiliateLink {
  id: string;
  productId: string;
  url: string; // Full affiliate URL (e.g., https://www.xmev.io/ai?inviteCode=GJFRTAJE)
  inviteCode?: string; // Invite code for products that use invite codes
  baseUrl: string; // Base URL (e.g., https://www.xmev.io/ai)
  rotationEnabled: boolean; // Whether this base link should rotate
  maxUses?: number; // Maximum uses before rotation (null = unlimited)
  currentUses: number; // Current number of uses
  rotationThreshold?: number; // Percentage threshold to trigger new link creation (e.g., 80%)
  status: 'active' | 'depleted' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export type ProductGrade = 'S' | 'A+' | 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D' | 'F';

// Affiliate Link Types
export interface AffiliateLink {
  id: string;
  url: string;
  shortUrl?: string;
  productId: string;
  productName: string;
  userId: string;
  baseLinkId?: string; // ID of the base affiliate link this user link is derived from
  customParams: LinkCustomization;
  stats: LinkStats;
  qrCode?: string;
  notes?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
  status: 'active' | 'paused' | 'archived' | 'depleted';
  // Link Rotation & Invite Code Support
  inviteCode?: string; // For products like XMEV that use invite codes
  baseUrl?: string; // Base URL for products (e.g., https://www.xmev.io/ai)
  rotationEnabled: boolean; // Whether this link should rotate when limit reached
  maxUses?: number; // Maximum number of uses before rotation (null = unlimited)
  currentUses: number; // Current number of uses (clicks or conversions)
  rotationThreshold?: number; // Percentage threshold to trigger new link creation (e.g., 80%)
  nextRotationLinkId?: string; // ID of the next link in rotation (if pre-created)
  rotationGroupId?: string; // Group ID for links in the same rotation pool
  autoRotate: boolean; // Whether to automatically create new link when limit reached
}

export interface LinkCustomization {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  vanitySuffix?: string;
}

export interface LinkStats {
  clicks: number;
  conversions: number;
  commission: number;
  conversionRate: number;
  epc: number; // Earnings per click
  lastClickAt?: string;
  lastConversionAt?: string;
}

export interface ClickEvent {
  id: string;
  linkId: string;
  timestamp: string;
  ipAddress?: string;
  userAgent?: string;
  referrer?: string;
  country?: string;
  device?: 'mobile' | 'desktop' | 'tablet';
  converted: boolean;
  conversionId?: string;
}

// Dashboard Types
export interface DashboardData {
  nxcBalance: number;
  dailyROI: number;
  weeklyROI: number;
  totalEarnings: number;
  activeOffers: number;
  totalClicks: number;
  totalConversions: number;
  bestPerformingOffers: Product[];
  allianceSnapshot: AllianceSnapshot;
  arenaRank: number;
}

export interface AllianceSnapshot {
  teamVolume: number;
  currentTier: string;
  tierProgress: number;
  activeMembers: number;
}

// Alliance Types
export interface Alliance {
  id: string;
  name: string;
  description: string;
  productId: string; // Primary product this alliance focuses on
  productIds?: string[]; // Additional products (optional)
  leaderId: string; // Team Leader user ID
  leaderName: string;
  leaderEmail: string;
  leaderAvatar?: string;
  status: 'active' | 'recruiting' | 'disbanded';
  forumId?: string; // Dedicated forum for this alliance
  chatId?: string; // Dedicated chat group for this alliance
  metrics: AllianceMetrics;
  memberCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface AllianceMetrics {
  totalSales: number;
  teamVolume: number;
  activeMembers: number;
  totalEarnings: number;
  conversionRate: number;
  averageOrderValue: number;
  lastActivityAt?: string;
}

export interface AllianceMember {
  id: string;
  allianceId: string;
  userId: string;
  userName: string;
  userEmail: string;
  avatar?: string;
  role: 'leader' | 'member';
  tier: string;
  volume: number;
  earnings: number;
  status: 'active' | 'inactive' | 'pending';
  joinedAt: string;
  lastActivityAt?: string;
}

export interface AllianceData {
  id: string;
  name: string;
  description: string;
  productId: string;
  productName: string;
  productImage?: string;
  leaderId: string;
  leaderName: string;
  leaderEmail: string;
  leaderAvatar?: string;
  members: AllianceMember[];
  totalVolume: number;
  totalEarnings: number;
  currentTier: string;
  tierProgress: number;
  metrics: AllianceMetrics;
  forumId?: string;
  chatId?: string;
  status: 'active' | 'recruiting' | 'disbanded';
  createdAt: string;
  updatedAt: string;
}

// Arena Types
export interface LeaderboardEntry {
  rank: number;
  userId: string;
  userName: string;
  avatar?: string;
  metric: number;
  change?: number; // Rank change
}

export interface MarketPulse {
  volatility: number;
  trend: 'up' | 'down' | 'neutral';
  activeUsers: number;
  totalVolume: number;
}

export interface ArenaData {
  leaderboards: {
    earnings: LeaderboardEntry[];
    volume: LeaderboardEntry[];
    growth: LeaderboardEntry[];
  };
  marketPulse: MarketPulse;
  liveEvents: ArenaEvent[];
}

export interface ArenaEvent {
  id: string;
  type: 'rank_up' | 'conversion' | 'milestone';
  userId: string;
  userName: string;
  description: string;
  timestamp: string;
}

// Creator Command Types
export interface GeneratedContent {
  id: string;
  productId: string;
  contentType: 'text' | 'image' | 'video';
  content: string;
  channel: string;
  nxcCost: number;
  createdAt: string;
}

// Academy Types
export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  modules: Module[];
  progress?: number;
  completed?: boolean;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
  completed?: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'text' | 'interactive';
  content: string;
  duration?: number;
  completed?: boolean;
}

export interface ZoomEvent {
  id: string;
  title: string;
  description: string;
  topic: string;
  host: {
    id: string;
    name: string;
    avatar?: string;
  };
  scheduledAt: string;
  duration: number;
  zoomRoomId: string;
  joinUrl: string;
  recordingUrl?: string;
  status: 'upcoming' | 'live' | 'completed' | 'cancelled';
  attendees?: number;
  maxAttendees?: number;
}

// Forum Types
export interface Forum {
  id: string;
  allianceId: string; // Forum belongs to a specific alliance
  name: string;
  description: string;
  threadCount: number;
  postCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ForumThread {
  id: string;
  forumId: string; // Forum this thread belongs to
  allianceId?: string; // Optional: specific alliance (if forum is alliance-specific)
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  tags: string[]; // Multiple tags for categorization
  category?: string; // Optional category (General, Strategy, Support, etc.)
  exhorts: number; // Custom like/reaction count (🔥)
  replies: number;
  views: number;
  isPinned: boolean; // Sticky thread
  isLocked: boolean; // Locked thread (no new replies)
  lastReplyAt?: string;
  lastReplyAuthorId?: string;
  lastReplyAuthorName?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ForumPost {
  id: string;
  threadId: string;
  parentPostId?: string; // For nested replies (reply to a reply)
  content: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  exhorts: number; // Custom like/reaction count (🔥)
  isEdited: boolean;
  editedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ForumTag {
  id: string;
  name: string;
  description?: string;
  color?: string; // Tag color for display
  threadCount: number;
  createdAt: string;
}

export interface ForumExhort {
  id: string;
  userId: string;
  targetType: 'thread' | 'post';
  targetId: string; // Thread ID or Post ID
  createdAt: string;
}

// Message Types
export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  content: string;
  type: 'text' | 'image' | 'file';
  read: boolean;
  createdAt: string;
}

export interface Conversation {
  id: string;
  participants: string[];
  lastMessage?: Message;
  unreadCount: number;
  updatedAt: string;
}

// Transaction Types
export interface Transaction {
  id: string;
  userId: string;
  type: 'earned' | 'spent' | 'withdrawn' | 'deposited';
  amount: number;
  description: string;
  relatedId?: string; // Link to product, link, etc.
  createdAt: string;
}

// Authentication Types
export interface LoginResponse {
  user: User;
  token: string;
  refreshToken?: string;
  expiresIn?: number;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name?: string;
  tenantId?: string;
}

export interface PasswordResetRequest {
  email: string;
  tenantId?: string;
}

export interface PasswordResetVerifyRequest {
  token: string;
  email: string;
}

export interface PasswordResetSubmitRequest {
  token: string;
  email: string;
  password: string;
}

export interface EmailVerifyRequest {
  token: string;
}

export interface TwoFactorSetup {
  secret: string;
  qrCode: string;
  backupCodes: string[];
}

export interface TwoFactorVerifyRequest {
  code: string;
  token?: string; // For login flow
}

export interface Session {
  id: string;
  deviceName: string;
  deviceType: 'desktop' | 'mobile' | 'tablet';
  ipAddress: string;
  location?: string;
  lastActiveAt: string;
  current: boolean;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}

// API Integration Layer Types
export interface ApiRequestConfig extends RequestInit {
  skipAuth?: boolean;
  skipTenant?: boolean;
  skipCache?: boolean;
  skipRetry?: boolean;
  cacheKey?: string;
  cacheTTL?: number; // Time to live in milliseconds
  retryAttempts?: number;
  retryDelay?: number;
  timeout?: number; // Request timeout in milliseconds
  [key: string]: unknown;
}

export interface ApiInterceptorConfig {
  onRequest?: (config: ApiRequestConfig) => ApiRequestConfig | Promise<ApiRequestConfig>;
  onResponse?: <T>(response: Response, data: T) => T | Promise<T>;
  onError?: (error: Error, config: ApiRequestConfig) => Error | Promise<Error>;
}

export interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
  key: string;
}

export interface RetryConfig {
  maxAttempts: number;
  delay: number; // Initial delay in milliseconds
  backoffMultiplier: number;
  retryableStatuses: number[];
  retryableErrors: string[];
}

