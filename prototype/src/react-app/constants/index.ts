// Constants for BitNexus Prototype

// API Endpoints
export const API_ENDPOINTS = {
  // Authentication
  AUTH_LOGIN: '/api/v1/auth/login',
  AUTH_LOGOUT: '/api/v1/auth/logout',
  AUTH_CALLBACK: '/api/v1/auth/callback',
  AUTH_REFRESH: '/api/v1/auth/refresh',
  AUTH_ME: '/api/v1/auth/me',
  AUTH_REGISTER: '/api/v1/auth/register',
  AUTH_PASSWORD_RESET_REQUEST: '/api/v1/auth/password/reset-request',
  AUTH_PASSWORD_RESET_VERIFY: '/api/v1/auth/password/reset-verify',
  AUTH_PASSWORD_RESET: '/api/v1/auth/password/reset',
  AUTH_EMAIL_VERIFY_REQUEST: '/api/v1/auth/email/verify-request',
  AUTH_EMAIL_VERIFY: '/api/v1/auth/email/verify',
  AUTH_2FA_ENABLE: '/api/v1/auth/2fa/enable',
  AUTH_2FA_DISABLE: '/api/v1/auth/2fa/disable',
  AUTH_2FA_VERIFY: '/api/v1/auth/2fa/verify',
  AUTH_2FA_SETUP: '/api/v1/auth/2fa/setup',
  AUTH_SESSIONS: '/api/v1/auth/sessions',
  AUTH_SESSION_REVOKE: '/api/v1/auth/sessions/:id',

  // Products
  PRODUCTS_LIST: '/api/v1/products',
  PRODUCT_DETAIL: '/api/v1/products/:id',
  PRODUCT_AFFILIATE_LINK: '/api/v1/products/:id/affiliate-link',
  PRODUCT_SCRAPE: '/api/v1/products/scrape',
  PRODUCT_SCRAPE_JOB: '/api/v1/products/scrape/:jobId',
  PRODUCT_GRADE: '/api/v1/products/:id/grade',
  PRODUCT_GRADE_UPDATE: '/api/v1/products/:id/grade',

  // Affiliate Links
  AFFILIATE_LINKS: '/api/v1/affiliate/links',
  AFFILIATE_LINK_DETAIL: '/api/v1/affiliate/links/:id',
  AFFILIATE_LINK_STATS: '/api/v1/affiliate/links/:id/stats',
  AFFILIATE_LINK_QRCODE: '/api/v1/affiliate/links/:id/qrcode',
  AFFILIATE_LINK_QRCODE_DOWNLOAD: '/api/v1/affiliate/links/:id/qrcode/download',
  AFFILIATE_LINK_QRCODE_SCAN: '/api/v1/affiliate/links/:id/qrcode/scan',
  AFFILIATE_LINK_PAUSE: '/api/v1/affiliate/links/:id/pause',
  AFFILIATE_LINK_RESUME: '/api/v1/affiliate/links/:id/resume',
  AFFILIATE_LINK_ARCHIVE: '/api/v1/affiliate/links/:id/archive',
  AFFILIATE_LINK_CLICK: '/api/v1/affiliate/links/:id/click',
  AFFILIATE_LINK_CONVERSION: '/api/v1/affiliate/links/:id/conversion',
  AFFILIATE_LINK_EXPORT: '/api/v1/affiliate/links/:id/export',
  // Base Affiliate Links (Super Admin/Team Leader)
  BASE_AFFILIATE_LINKS: '/api/v1/products/:id/base-links',
  BASE_AFFILIATE_LINK_DETAIL: '/api/v1/base-links/:id',
  BASE_AFFILIATE_LINK_CREATE: '/api/v1/products/:id/base-links',
  BASE_AFFILIATE_LINK_UPDATE: '/api/v1/base-links/:id',
  BASE_AFFILIATE_LINK_DELETE: '/api/v1/base-links/:id',
  BASE_AFFILIATE_LINK_ROTATE: '/api/v1/base-links/:id/rotate',

  // Dashboard
  DASHBOARD_DATA: '/api/v1/dashboard',

  // Alliance
  ALLIANCE_LIST: '/api/v1/alliances',
  ALLIANCE_DETAIL: '/api/v1/alliances/:id',
  ALLIANCE_CREATE: '/api/v1/alliances',
  ALLIANCE_UPDATE: '/api/v1/alliances/:id',
  ALLIANCE_DELETE: '/api/v1/alliances/:id',
  ALLIANCE_JOIN: '/api/v1/alliances/:id/join',
  ALLIANCE_LEAVE: '/api/v1/alliances/:id/leave',
  ALLIANCE_MEMBERS: '/api/v1/alliances/:id/members',
  ALLIANCE_MEMBER_ADD: '/api/v1/alliances/:id/members',
  ALLIANCE_MEMBER_REMOVE: '/api/v1/alliances/:id/members/:memberId',
  ALLIANCE_METRICS: '/api/v1/alliances/:id/metrics',
  ALLIANCE_DATA: '/api/v1/alliance', // Legacy endpoint (user's primary alliance)

  // Arena
  ARENA_DATA: '/api/v1/arena',
  ARENA_LEADERBOARD: '/api/v1/arena/leaderboard',

  // Creator
  CREATOR_GENERATE: '/api/v1/creator/generate',
  CREATOR_HISTORY: '/api/v1/creator/history',

  // Academy
  ACADEMY_COURSES: '/api/v1/academy/courses',
  ACADEMY_COURSE_DETAIL: '/api/v1/academy/courses/:id',
  ACADEMY_EVENTS: '/api/v1/academy/events',
  ACADEMY_EVENT_DETAIL: '/api/v1/academy/events/:id',
  ACADEMY_PROGRESS: '/api/v1/academy/progress',

  // Forum
  FORUM_LIST: '/api/v1/forums',
  FORUM_DETAIL: '/api/v1/forums/:id',
  FORUM_THREADS: '/api/v1/forum/threads',
  FORUM_THREAD_CREATE: '/api/v1/forum/threads',
  FORUM_THREAD_DETAIL: '/api/v1/forum/threads/:id',
  FORUM_THREAD_UPDATE: '/api/v1/forum/threads/:id',
  FORUM_THREAD_DELETE: '/api/v1/forum/threads/:id',
  FORUM_THREAD_PIN: '/api/v1/forum/threads/:id/pin',
  FORUM_THREAD_LOCK: '/api/v1/forum/threads/:id/lock',
  FORUM_POSTS: '/api/v1/forum/threads/:id/posts',
  FORUM_POST_CREATE: '/api/v1/forum/threads/:id/posts',
  FORUM_POST_UPDATE: '/api/v1/forum/posts/:id',
  FORUM_POST_DELETE: '/api/v1/forum/posts/:id',
  FORUM_EXHORT: '/api/v1/forum/exhort',
  FORUM_EXHORT_REMOVE: '/api/v1/forum/exhort/:id',
  FORUM_TAGS: '/api/v1/forum/tags',
  FORUM_SEARCH: '/api/v1/forum/search',

  // Messages
  MESSAGES_CONVERSATIONS: '/api/v1/messages/conversations',
  MESSAGES_CONVERSATION: '/api/v1/messages/conversations/:id',
  MESSAGES_SEND: '/api/v1/messages/send',

  // Profile
  PROFILE_UPDATE: '/api/v1/profile',
  PROFILE_SOCIALS: '/api/v1/profile/socials',
  PROFILE_ACTIVITY: '/api/v1/profile/activity',
  // User Management (Admin only)
  USER_ROLE_UPDATE: '/api/v1/users/:userId/role',

  // Tenant
  TENANT_CURRENT: '/api/v1/tenant/current',
  TENANT_SWITCH: '/api/v1/tenant/switch',
  TENANT_LIST: '/api/v1/tenant/list',
  TENANT_DETAIL: '/api/v1/tenant/:id',
  TENANT_CREATE: '/api/v1/tenant',
  TENANT_UPDATE: '/api/v1/tenant/:id',
  TENANT_DELETE: '/api/v1/tenant/:id',
  TENANT_SETTINGS: '/api/v1/tenant/:id/settings',
  
  // OAuth
  OAUTH_BASE: '/api/v1/auth/oauth',
} as const;

// Routes
export const ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  AUTH_CALLBACK: '/auth/callback',
  PASSWORD_RESET: '/password-reset',
  PASSWORD_RESET_VERIFY: '/password-reset/verify',
  EMAIL_VERIFY: '/email-verify',
  HOME: '/',
  DASHBOARD: '/dashboard',
  CREATOR: '/creator',
  MARKETPLACE: '/marketplace',
  ALLIANCE: '/alliance',
  AFFILIATE: '/affiliate',
  ACADEMY: '/academy',
  FORUM: '/forum',
  FRIENDS: '/friends',
  COMMS: '/comms',
  PROFILE: '/profile',
  USER_PROFILE: '/profile/:userId',
} as const;

// Product Grades
export const PRODUCT_GRADES = ['S', 'A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'F'] as const;

// Link Status
export const LINK_STATUS = ['active', 'paused', 'archived'] as const;

// Content Types
export const CONTENT_TYPES = ['text', 'image', 'video'] as const;

// Social Channels
export const SOCIAL_CHANNELS = [
  'TikTok',
  'Instagram',
  'YouTube',
  'X (Twitter)',
  'Facebook',
  'LinkedIn',
  'Email',
  'Blog',
] as const;

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You are not authorized. Please log in.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  UNKNOWN_ERROR: 'An unknown error occurred.',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  LINK_COPIED: 'Link copied to clipboard!',
  LINK_CREATED: 'Affiliate link created successfully!',
  LINK_UPDATED: 'Link updated successfully!',
  CONTENT_GENERATED: 'Content generated successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  USER: 'bitnexus_user',
  TOKEN: 'bitnexus_token',
  REFRESH_TOKEN: 'bitnexus_refresh_token',
  TENANT_ID: 'current_tenant_id',
  THEME: 'bitnexus_theme',
} as const;

// WebSocket Channels
export const WS_CHANNELS = {
  ARENA: 'arena:global',
  ALLIANCE: 'alliance:updates',
  MESSAGES: 'messages:user',
  NOTIFICATIONS: 'notifications:user',
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_PER_PAGE: 20,
  MAX_PER_PAGE: 100,
} as const;

// Date Formats
export const DATE_FORMATS = {
  DISPLAY: 'MMM DD, YYYY',
  DISPLAY_WITH_TIME: 'MMM DD, YYYY HH:mm',
  ISO: 'YYYY-MM-DDTHH:mm:ss.SSSZ',
} as const;

