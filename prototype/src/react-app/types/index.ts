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
  features: string[];
  limits: {
    users?: number;
    products?: number;
    links?: number;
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
  customParams: LinkCustomization;
  stats: LinkStats;
  qrCode?: string;
  notes?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
  status: 'active' | 'paused' | 'archived';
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
export interface AllianceMember {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  avatar?: string;
  tier: string;
  volume: number;
  earnings: number;
  status: 'active' | 'inactive';
  joinedAt: string;
}

export interface AllianceData {
  id: string;
  name: string;
  members: AllianceMember[];
  totalVolume: number;
  totalEarnings: number;
  currentTier: string;
  tierProgress: number;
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
export interface ForumThread {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  tags: string[];
  exhorts: number;
  replies: number;
  lastReplyAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ForumPost {
  id: string;
  threadId: string;
  content: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  exhorts: number;
  createdAt: string;
  updatedAt: string;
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

